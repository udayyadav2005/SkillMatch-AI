"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Download, CheckCircle, XCircle, Lightbulb, TrendingUp, AlertTriangle, Briefcase, FileText } from "lucide-react";

export default function ReportPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, [params.id]);

  const fetchReport = async () => {
    try {
      const res = await fetch(`/api/reports/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setReport(data);
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030014] flex flex-col relative">
        <div className="fixed inset-0 z-[-1] bg-[url('/noise.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        <header className="px-6 py-4 border-b border-white/5 bg-black/20 backdrop-blur-xl flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 animate-pulse"></div>
            <div className="space-y-2">
              <div className="w-32 h-4 bg-white/5 rounded animate-pulse"></div>
              <div className="w-24 h-3 bg-white/5 rounded animate-pulse"></div>
            </div>
          </div>
        </header>
        <main className="flex-1 max-w-5xl w-full mx-auto p-6 md:p-12 space-y-8 animate-pulse">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="h-48 rounded-3xl bg-white/5"></div>
            <div className="h-48 rounded-3xl bg-white/5"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="h-64 rounded-3xl bg-white/5"></div>
              <div className="h-48 rounded-3xl bg-white/5"></div>
            </div>
            <div className="h-full rounded-3xl bg-white/5"></div>
          </div>
        </main>
      </div>
    );
  }

  if (!report) return null;

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col relative">
      <div className="fixed inset-0 z-[-1] bg-[url('/noise.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      <header className="px-6 py-4 border-b border-white/5 bg-black/20 backdrop-blur-xl flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="p-2.5 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-all hover:scale-105 active:scale-95 group">
            <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
          </Link>
          <div>
            <h1 className="font-bold text-lg text-white/90">Analysis Report</h1>
            <p className="text-sm text-gray-500 font-medium tracking-wide">ID: <span className="text-gray-400">{report.id.substring(0,8).toUpperCase()}</span> &bull; {new Date(report.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:scale-105 active:scale-95">
          <Download className="w-4 h-4" /> Export PDF
        </button>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-12 space-y-8">
        
        {/* Scores Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-8"
        >
          <ScoreCard 
            title="ATS Compatibility Score" 
            score={report.atsScore} 
            description="How easily automated screening software can parse your resume formatting." 
            color="indigo" 
          />
          <ScoreCard 
            title="Job Match Percentage" 
            score={report.similarityScore} 
            description="Cosine similarity calculation measuring how closely your skills align with the description." 
            color="purple" 
          />
        </motion.section>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column: Skills */}
          <div className="lg:col-span-2 space-y-8">
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-md shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white/90">Extracted Skills</h2>
                  <p className="text-sm text-gray-400">Technical skills and keywords successfully parsed from your resume.</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                {report.extractedSkills && report.extractedSkills.length > 0 ? (
                  report.extractedSkills.map((skill: string, i: number) => (
                    <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))
                ) : (
                  <div className="w-full p-6 border border-dashed border-white/10 rounded-xl text-center flex flex-col items-center">
                    <AlertTriangle className="w-8 h-8 text-yellow-500/50 mb-2" />
                    <p className="text-sm text-gray-400">No specific technical skills were detected. Ensure you are using standard industry terminology.</p>
                  </div>
                )}
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="p-8 rounded-3xl border border-red-500/10 bg-red-500/[0.02] backdrop-blur-md shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <XCircle className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white/90">Skill Gaps Detected</h2>
                  <p className="text-sm text-gray-400">Critical keywords found in the job description but missing from your resume.</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                {report.missingSkills && report.missingSkills.length > 0 ? (
                  report.missingSkills.map((skill: string, i: number) => (
                    <span key={i} className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-300 rounded-lg text-sm font-semibold shadow-[0_0_10px_rgba(239,68,68,0.1)]">
                      {skill}
                    </span>
                  ))
                ) : (
                  <div className="w-full p-6 border border-dashed border-green-500/20 bg-green-500/5 rounded-xl text-center flex flex-col items-center">
                    <CheckCircle className="w-8 h-8 text-green-500/50 mb-2" />
                    <p className="text-sm font-medium text-green-400">Perfect Match! No major missing skills detected.</p>
                  </div>
                )}
              </div>
            </motion.section>
          </div>

          {/* Right Column: Recommendations */}
          <div className="space-y-8 h-full">
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
              className="p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-indigo-500/[0.05] to-transparent backdrop-blur-md shadow-2xl h-full flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-full h-32 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
              
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
                  <Lightbulb className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white/90">AI Suggestions</h2>
                  <p className="text-sm text-gray-400">Actionable advice to improve your profile.</p>
                </div>
              </div>

              <ul className="space-y-4 flex-1 relative z-10">
                {report.recommendations && report.recommendations.map((rec: string, i: number) => (
                  <li key={i} className="group flex gap-4 text-sm text-gray-300 bg-white/[0.03] hover:bg-white/[0.06] p-5 rounded-2xl border border-white/[0.05] transition-all">
                    <TrendingUp className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="leading-relaxed">{rec}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          </div>
        </div>
      </main>
    </div>
  );
}

function ScoreCard({ title, score, description, color }: { title: string, score: number, description: string, color: 'indigo' | 'purple' }) {
  const circleCircumference = 2 * Math.PI * 45;
  const strokeDashoffset = circleCircumference - (score / 100) * circleCircumference;
  const strokeColor = color === 'indigo' ? '#6366f1' : '#a855f7';

  return (
    <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center gap-8 relative overflow-hidden group">
      <div className={`absolute -right-12 -top-12 w-48 h-48 bg-${color}-600/20 rounded-full blur-[60px] pointer-events-none transition-all group-hover:bg-${color}-500/30`} />
      
      <div className="relative w-36 h-36 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="45"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="8"
            fill="transparent"
          />
          <motion.circle
            initial={{ strokeDashoffset: circleCircumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            cx="50" cy="50" r="45"
            stroke={strokeColor}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circleCircumference}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-white">{score}</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">Score</span>
        </div>
      </div>

      <div className="text-center sm:text-left">
        <h3 className="text-2xl font-bold mb-3 tracking-tight text-white/90">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>
        <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg border ${
          score >= 80 ? 'bg-green-500/10 border-green-500/20 text-green-400' : 
          score >= 60 ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 
          score >= 40 ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' : 
          'bg-red-500/10 border-red-500/20 text-red-400'
        }`}>
          {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Average' : 'Needs Work'}
        </div>
      </div>
    </div>
  );
}
