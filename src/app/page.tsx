"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, FileText, BarChart3, Briefcase, CheckCircle2, Star, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <header className="flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md fixed w-full top-0 z-50 border-b border-white/5 bg-background/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="font-bold text-white text-lg">S</span>
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">SkillMatch AI</span>
        </div>
        <nav className="hidden md:flex gap-8 items-center">
          <Link href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</Link>
          <Link href="#how-it-works" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">How it Works</Link>
          <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Sign In</Link>
          <Link href="/register" className="px-5 py-2.5 text-sm font-semibold bg-white text-black rounded-full hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex-1 mt-24">
        {/* Hero Section */}
        <section className="relative px-6 py-20 md:py-32 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-indigo-300 mb-8 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            SkillMatch AI 2.0 is now live
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 leading-[1.1]"
          >
            Optimize Your Resume. <br className="hidden md:block"/> Dominate the ATS.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed"
          >
            Stop guessing what recruiters want. Our enterprise-grade AI analyzes your resume, matches it against job descriptions, and reveals exactly what's missing.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link href="/register" className="group relative flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold bg-white text-black rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              Start Free Analysis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="#demo" className="flex items-center justify-center px-8 py-4 text-base font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full transition-all hover:scale-105 active:scale-95 backdrop-blur-md">
              View Sample Report
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="mt-20 w-full max-w-5xl relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30"></div>
            <div className="relative rounded-2xl bg-black/80 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl aspect-video flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />
              {/* Mock Dashboard UI */}
              <div className="w-full h-full flex flex-col p-6">
                <div className="flex gap-4 mb-8">
                  <div className="w-1/3 h-24 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center px-6">
                    <div className="w-8 h-2 bg-indigo-500/50 rounded-full mb-2" />
                    <div className="w-16 h-4 bg-white/20 rounded-full" />
                  </div>
                  <div className="w-1/3 h-24 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center px-6">
                    <div className="w-8 h-2 bg-purple-500/50 rounded-full mb-2" />
                    <div className="w-16 h-4 bg-white/20 rounded-full" />
                  </div>
                  <div className="w-1/3 h-24 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center px-6">
                    <div className="w-8 h-2 bg-green-500/50 rounded-full mb-2" />
                    <div className="w-16 h-4 bg-white/20 rounded-full" />
                  </div>
                </div>
                <div className="flex-1 flex gap-4">
                  <div className="flex-1 rounded-xl bg-white/5 border border-white/5" />
                  <div className="w-1/3 rounded-xl bg-white/5 border border-white/5" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex flex-col items-center"
          >
            <p className="text-sm font-medium text-gray-500 mb-6 uppercase tracking-widest">Trusted by candidates hired at</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
              {['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix'].map(company => (
                <span key={company} className="text-xl md:text-2xl font-bold font-sans tracking-tighter">{company}</span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 md:py-32 bg-black/40 border-y border-white/5 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">The ultimate edge for your career.</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">Our NLP models parse your resume exactly like modern enterprise ATS systems, ensuring you never miss an opportunity due to poor formatting or missing keywords.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <FeatureCard 
                icon={<BarChart3 className="w-6 h-6 text-indigo-400" />}
                title="ATS Scoring Engine"
                description="Get an instant compatibility score before you hit apply. Learn exactly how easily your resume is parsed by recruitment software."
                delay={0}
              />
              <FeatureCard 
                icon={<Briefcase className="w-6 h-6 text-purple-400" />}
                title="Smart Job Matching"
                description="Paste a job description and our AI calculates a precise cosine-similarity match percentage, highlighting where you align."
                delay={0.1}
              />
              <FeatureCard 
                icon={<FileText className="w-6 h-6 text-blue-400" />}
                title="Skill Gap Analysis"
                description="Instantly identify technical keywords, tools, and soft skills mentioned in the job posting that are missing from your resume."
                delay={0.2}
              />
            </div>
          </div>
        </section>

      </main>

      <footer className="py-12 border-t border-white/5 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center flex-col md:flex-row gap-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="font-bold text-white text-sm">S</span>
            </div>
            <span className="font-semibold text-white tracking-tight">SkillMatch AI</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <p className="text-sm text-gray-600">© 2026 SkillMatch AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="group p-8 rounded-3xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-500 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="mb-8 bg-white/5 w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 tracking-tight text-white/90">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}
