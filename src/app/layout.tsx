import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillMatch AI | Get Hired Faster",
  description: "AI-powered resume analysis, ATS scoring, and skill gap detection for modern job seekers.",
  openGraph: {
    title: "SkillMatch AI",
    description: "Analyze your resume and improve your career with AI.",
    url: "https://skillmatchai.vercel.app",
    siteName: "SkillMatch AI",
    images: [
      {
        url: "https://skillmatchai.vercel.app/og.png", // placeholder
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-[#030014] text-gray-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200`}>
        <div className="fixed inset-0 z-[-1] bg-[url('/noise.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        <div className="fixed inset-0 z-[-2] h-full w-full bg-[#030014] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
