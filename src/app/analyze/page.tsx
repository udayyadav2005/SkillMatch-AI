"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import { UploadCloud, ArrowLeft, Loader2, CheckCircle2, FileText, AlertCircle } from "lucide-react";

export default function AnalyzePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError("");
    }
  }, []);

  const onDropRejected = useCallback((fileRejections: any[]) => {
    if (fileRejections.length > 0) {
      const { errors } = fileRejections[0];
      if (errors[0]?.code === "file-too-large") {
        setError("File is larger than 5MB");
      } else {
        setError("Invalid file format. Only PDF, DOCX, and TXT are supported.");
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt']
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    maxFiles: 1
  });

  const handleAnalyze = async () => {
    if (!file || !jobDesc) {
      setError("Please provide both a resume file and a job description.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("job_title", jobTitle);
      formData.append("job_description", jobDesc);

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Analysis failed. Please try again.");
      }

      const data = await res.json();
      router.push(`/report/${data.reportId}`);
    } catch (err: any) {
      setError(err.message || "An error occurred");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col relative">
      <div className="fixed inset-0 z-[-1] bg-[url('/noise.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      <header className="px-6 py-4 border-b border-white/5 bg-black/20 backdrop-blur-xl sticky top-0 z-40">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors group bg-white/5 px-4 py-2 rounded-full border border-white/5 hover:bg-white/10 w-max">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
        </Link>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-6 md:p-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-12">
          <h1 className="text-4xl font-extrabold mb-3 tracking-tight text-white/90">New Analysis</h1>
          <p className="text-gray-400 text-lg max-w-2xl">Upload your resume and paste the target job description to get enterprise-grade AI insights.</p>
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0, y: -10 }} 
              animate={{ opacity: 1, height: 'auto', y: 0 }} 
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Step 1: Resume Upload */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-3 text-white/90">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-sm font-bold shadow-[0_0_10px_rgba(99,102,241,0.2)]">1</span>
              Upload Resume
            </h2>
            
            <div 
              {...getRootProps()} 
              className={`relative overflow-hidden border-2 border-dashed rounded-3xl p-10 text-center transition-all duration-300 cursor-pointer flex flex-col items-center justify-center min-h-[320px] shadow-2xl backdrop-blur-md group
                ${isDragActive ? 'border-indigo-500 bg-indigo-500/10 scale-105' : 'border-white/10 hover:border-indigo-500/50 bg-white/[0.02] hover:bg-white/[0.04]'}
                ${file ? 'border-green-500/50 bg-green-500/5' : ''}
              `}
            >
              <input {...getInputProps()} />
              
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {file ? (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-4 relative z-10">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 border border-green-500/30 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-lg text-white/90">{file.name}</p>
                    <p className="text-sm text-gray-400 font-medium">{(file.size / 1024 / 1024).toFixed(2)} MB • Click to replace</p>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center gap-5 relative z-10">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-gray-400 border border-white/10 group-hover:scale-110 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all duration-500">
                    <UploadCloud className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-bold text-lg text-white/90">Drag & drop your resume</p>
                    <p className="text-sm text-gray-500 font-medium">Supports PDF, DOCX, TXT (Max 5MB)</p>
                  </div>
                  <div className="mt-4 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-semibold text-gray-300 group-hover:bg-indigo-500/20 group-hover:text-indigo-300 transition-colors">
                    Browse Files
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Step 2: Job Description */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-3 text-white/90">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 text-sm font-bold shadow-[0_0_10px_rgba(168,85,247,0.2)]">2</span>
              Job Details
            </h2>
            
            <div className="space-y-6 p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-md shadow-2xl relative overflow-hidden group hover:border-white/10 transition-colors duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <label className="block text-sm font-semibold mb-2 text-gray-300" htmlFor="title">Target Role (Optional)</label>
                <div className="relative">
                  <BriefcaseIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    id="title"
                    type="text"
                    placeholder="e.g. Senior Frontend Developer"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all text-sm font-medium placeholder:text-gray-600"
                  />
                </div>
              </div>
              
              <div className="relative z-10">
                <label className="block text-sm font-semibold mb-2 text-gray-300" htmlFor="desc">Job Description <span className="text-red-400">*</span></label>
                <textarea
                  id="desc"
                  placeholder="Paste the full job description here..."
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  rows={9}
                  className="w-full px-5 py-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all text-sm font-medium placeholder:text-gray-600 resize-none scrollbar-hide"
                ></textarea>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="mt-14 flex justify-end border-t border-white/10 pt-8">
          <button
            onClick={handleAnalyze}
            disabled={loading || !file || !jobDesc}
            className="group relative flex items-center gap-3 px-10 py-4 bg-white hover:bg-gray-200 disabled:bg-white/20 disabled:text-gray-500 text-black font-bold rounded-full transition-all overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] disabled:shadow-none hover:scale-105 active:scale-95 disabled:hover:scale-100 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="relative z-10">Running AI Analysis...</span>
              </>
            ) : (
              <>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-black/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] group-disabled:hidden" />
                <span className="relative z-10">Analyze Resume</span>
                <ArrowRightIcon className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </motion.div>
      </main>
    </div>
  );
}

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
