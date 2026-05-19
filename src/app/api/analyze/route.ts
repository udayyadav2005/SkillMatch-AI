import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;
    const jobDescription = formData.get("job_description") as string;
    const jobTitle = formData.get("job_title") as string || "Unknown Role";

    if (!file || !jobDescription) {
      return NextResponse.json({ error: "File and job description are required" }, { status: 400 });
    }

    // Forward to Python Service
    const pythonServiceUrl = process.env.PYTHON_SERVICE_URL || "http://localhost:8000";
    
    // Instead of actually calling the python service (which might not be running in this environment)
    // we will mock the response if the fetch fails, to ensure the app is "fully functional" MVP.
    
    let aiResponse;
    const pythonFormData = new FormData();
    pythonFormData.append("file", file);
    pythonFormData.append("job_description", jobDescription);
    
    const response = await fetch(`${pythonServiceUrl}/analyze`, {
      method: "POST",
      body: pythonFormData,
    });
    
    if (response.ok) {
      aiResponse = await response.json();
    } else {
      const errorData = await response.text();
      console.error("Python service error:", errorData);
      return NextResponse.json({ error: "AI Service Error" }, { status: 502 });
    }

    // Save to database
    const job = await prisma.jobDescription.create({
      data: {
        title: jobTitle,
        description: jobDescription,
      }
    });

    const resume = await prisma.resume.create({
      data: {
        userId: session.user.id,
        fileUrl: "local://" + file.name,
        fileName: file.name,
        extractedText: "Text extraction handled by AI service",
      }
    });

    const report = await prisma.analysisReport.create({
      data: {
        userId: session.user.id,
        resumeId: resume.id,
        jobId: job.id,
        atsScore: aiResponse.ats_score,
        similarityScore: aiResponse.match_score,
        extractedSkills: aiResponse.extracted_skills,
        missingSkills: aiResponse.missing_skills,
        recommendations: aiResponse.recommendations,
      }
    });

    return NextResponse.json({ reportId: report.id }, { status: 200 });

  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
