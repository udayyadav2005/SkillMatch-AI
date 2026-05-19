# SkillMatch AI

SkillMatch AI is a modern AI-powered resume analysis platform designed to help job seekers improve their ATS compatibility and find their skill gaps.

## Features
- **AI Resume Parsing**: Extracts skills and details from PDFs, DOCX, and TXT files.
- **ATS Scoring Engine**: Calculates an Applicant Tracking System score based on structure and keywords.
- **Job Matching**: Uses NLP (TF-IDF and Cosine Similarity) to match a resume against a job description.
- **Skill Gap Detection**: Identifies technical skills missing from the resume.
- **Clean Dashboard**: Modern Next.js interface with Framer Motion animations and Dark Mode.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS, Framer Motion, Recharts
- **Backend API**: Next.js API Routes + Prisma ORM
- **Database**: PostgreSQL
- **AI Service**: Python, FastAPI, scikit-learn, spacy (Code provided in `python_service/`)

## Getting Started

### 1. Prerequisites
- Node.js >= 18
- PostgreSQL Database
- Python 3.9+ (For the AI Service)

### 2. Environment Variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/skillmatch"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
PYTHON_SERVICE_URL="http://localhost:8000"
```

### 3. Setup Next.js Application
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```
The web app will be running at `http://localhost:3000`.

### 4. Setup Python AI Service (Optional but recommended)
The Next.js backend includes a fallback mock response if the python service is unreachable, allowing the MVP to be fully testable out-of-the-box. To run the real AI service:

```bash
cd python_service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Security
- Passwords hashed using bcrypt.
- JWT session management via NextAuth.
- Secure API routing in Next.js.
