"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { LogOut, Plus, FileText, Activity, CheckCircle, ChevronRight, Zap } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchReports();
    }
  }, [status, router]);

  const fetchReports = async () => {
    try {
      const res = await fetch("/api/reports");
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#030014]">
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <Skeleton className="w-9 h-9 rounded-xl bg-white/5" />
            <Skeleton className="w-24 h-6 bg-white/5" />
          </div>
        </header>
        <main className="flex-1 p-6 md:p-12 max-w-7xl w-full mx-auto space-y-8">
          <Skeleton className="w-64 h-10 bg-white/5 rounded-lg mb-8" />
          <div className="grid md:grid-cols-3 gap-6">
            <Skeleton className="h-32 rounded-3xl bg-white/5" />
            <Skeleton className="h-32 rounded-3xl bg-white/5" />
            <Skeleton className="h-32 rounded-3xl bg-white/5" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Skeleton className="md:col-span-2 h-[400px] rounded-3xl bg-white/5" />
            <Skeleton className="h-[400px] rounded-3xl bg-white/5" />
          </div>
        </main>
      </div>
    );
  }

  const chartData = reports.length > 0 
    ? reports.slice().reverse().map((r, i) => ({ name: `Analysis ${i+1}`, ats: r.atsScore, match: r.similarityScore }))
    : [];

  const avgAts = reports.length > 0 ? Math.round(reports.reduce((acc, r) => acc + r.atsScore, 0) / reports.length) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#030014] relative">
      <div className="fixed inset-0 z-[-1] bg-[url('/noise.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/20 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="font-bold text-white text-sm">S</span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-white/90">Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400 hidden sm:inline-block">Welcome, <span className="text-white font-medium">{session?.user?.name || session?.user?.email}</span></span>
          <Link href="/analyze" className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-200 text-black text-sm font-semibold rounded-full transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:scale-105 active:scale-95">
            <Plus className="w-4 h-4" /> New Analysis
          </Link>
          <button onClick={() => signOut({ callbackUrl: '/' })} className="p-2.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors border border-transparent hover:border-white/10">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-12 max-w-7xl w-full mx-auto space-y-10">
        
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Overview</h1>
          <p className="text-gray-400">Track your resume performance and ATS compatibility.</p>
        </motion.div>

        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <StatCard title="Total Analyses" value={reports.length.toString()} icon={<FileText className="w-6 h-6 text-indigo-400" />} />
          <StatCard title="Average ATS Score" value={`${avgAts}`} suffix="/ 100" icon={<Activity className="w-6 h-6 text-purple-400" />} />
          <StatCard title="Profile Strength" value={avgAts >= 70 ? "Strong" : avgAts >= 40 ? "Average" : reports.length === 0 ? "N/A" : "Weak"} icon={<Zap className="w-6 h-6 text-yellow-400" />} />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Chart Area */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-md shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <h3 className="text-lg font-semibold mb-8 text-white/90">Performance Trend</h3>
            
            <div className="h-[300px] w-full">
              {reports.length < 2 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4">
                  <Activity className="w-12 h-12 opacity-20" />
                  <p className="text-sm">Not enough data to display trend. Run more analyses.</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAts" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorMatch" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(9, 9, 11, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(8px)', padding: '12px' }}
                      itemStyle={{ color: '#fff', fontSize: '14px' }}
                    />
                    <Area type="monotone" dataKey="ats" name="ATS Score" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorAts)" activeDot={{ r: 6, fill: "#fff", stroke: "#6366f1", strokeWidth: 2 }} />
                    <Area type="monotone" dataKey="match" name="Match %" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#colorMatch)" activeDot={{ r: 6, fill: "#fff", stroke: "#a855f7", strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </motion.div>

          {/* Recent Reports List */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-md shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white/90">Recent Reports</h3>
              <span className="text-xs font-medium px-2.5 py-1 bg-white/5 rounded-full text-gray-400">{reports.length} Total</span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
              {reports.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                    <FileText className="w-8 h-8 opacity-50" />
                  </div>
                  <p className="text-sm max-w-[200px]">You haven't run any resume analyses yet.</p>
                  <Link href="/analyze" className="text-indigo-400 text-sm font-medium hover:text-indigo-300">Start Analysis &rarr;</Link>
                </div>
              ) : (
                reports.slice(0, 5).map((report) => (
                  <Link href={`/report/${report.id}`} key={report.id} className="group flex items-center justify-between p-4 rounded-2xl border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all">
                    <div>
                      <div className="font-medium text-sm text-gray-200 group-hover:text-white transition-colors">Analysis #{report.id.substring(0,6)}</div>
                      <div className="text-xs text-gray-500 mt-1">{new Date(report.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${
                        report.atsScore >= 70 ? 'bg-green-500/10 border-green-500/20 text-green-400' : 
                        report.atsScore >= 40 ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' : 
                        'bg-red-500/10 border-red-500/20 text-red-400'
                      }`}>
                        {report.atsScore}
                      </span>
                      <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                    </div>
                  </Link>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, suffix, icon }: { title: string, value: string, suffix?: string, icon: React.ReactNode }) {
  return (
    <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors backdrop-blur-md shadow-2xl flex items-center gap-6 relative overflow-hidden group">
      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400 font-medium tracking-wide mb-1">{title}</p>
        <p className="text-3xl font-bold tracking-tight text-white/90">
          {value}
          {suffix && <span className="text-lg text-gray-500 ml-1 font-medium">{suffix}</span>}
        </p>
      </div>
    </div>
  );
}
