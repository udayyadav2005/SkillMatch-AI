from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import spacy
import nltk
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pdfplumber
from docx import Document
import io
import re

# Download required nltk data (can be pre-downloaded in docker)
# nltk.download('punkt')
# nltk.download('stopwords')

app = FastAPI(title="SkillMatch AI Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load NLP model (make sure to install: python -m spacy download en_core_web_sm)
try:
    nlp = spacy.load("en_core_web_sm")
except:
    # Fallback or warning if not available, usually we'd require this to be installed
    pass

class AnalysisRequest(BaseModel):
    resume_text: str
    job_description: str

def extract_text_from_pdf(file_bytes):
    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        return " ".join([page.extract_text() or "" for page in pdf.pages])

def extract_text_from_docx(file_bytes):
    doc = Document(io.BytesIO(file_bytes))
    return " ".join([p.text for p in doc.paragraphs])

def extract_skills(text):
    # Simplified skill extraction (in reality, you'd use a large taxonomy or NER)
    # Here we just look for common tech keywords as a mockup
    common_skills = {
        "python", "javascript", "react", "next.js", "typescript", "java", "c++", 
        "aws", "docker", "kubernetes", "sql", "postgresql", "mongodb", "machine learning",
        "nlp", "spacy", "css", "html", "node.js", "express"
    }
    found_skills = set()
    text_lower = text.lower()
    # Simple token matching
    words = re.findall(r'\b\w+\b', text_lower)
    for word in words:
        if word in common_skills:
            found_skills.add(word)
    
    # Also check multi-word skills
    for skill in ["machine learning", "next.js", "node.js"]:
        if skill in text_lower:
            found_skills.add(skill)
            
    return list(found_skills)

@app.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):
    try:
        contents = await file.read()
        filename = file.filename.lower()
        
        resume_text = ""
        if filename.endswith(".pdf"):
            resume_text = extract_text_from_pdf(contents)
        elif filename.endswith(".docx"):
            resume_text = extract_text_from_docx(contents)
        elif filename.endswith(".txt"):
            resume_text = contents.decode("utf-8")
        else:
            raise HTTPException(status_code=400, detail="Unsupported file format")

        # 1. Extract Skills
        resume_skills = extract_skills(resume_text)
        job_skills = extract_skills(job_description)

        # 2. Match Score (Cosine Similarity)
        # Using TF-IDF
        vectorizer = TfidfVectorizer(stop_words='english')
        try:
            tfidf_matrix = vectorizer.fit_transform([resume_text, job_description])
            similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
            match_score = int(similarity * 100)
        except:
            match_score = 0

        # 3. Missing Skills
        missing_skills = list(set(job_skills) - set(resume_skills))

        # 4. ATS Score calculation (mock logic)
        # Base score on formatting (length), keyword match, and similarity
        ats_score = min(100, match_score + (len(resume_skills) * 2) + 20)
        
        recommendations = []
        if len(missing_skills) > 0:
            recommendations.append(f"Consider adding or learning these missing skills: {', '.join(missing_skills)}")
        if match_score < 50:
            recommendations.append("Your resume could use more keywords from the job description.")
        if ats_score < 70:
            recommendations.append("Improve formatting to be more ATS-friendly. Avoid complex tables or graphics.")

        return {
            "ats_score": ats_score,
            "match_score": match_score,
            "extracted_skills": resume_skills,
            "missing_skills": missing_skills,
            "recommendations": recommendations,
            "extracted_text": resume_text[:500] + "..." # Just returning snippet
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
