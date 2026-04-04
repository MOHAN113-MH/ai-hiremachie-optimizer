import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { AnalysisResult } from '../types';
import Layout from '../components/Layout';
import { BarChart3, CheckCircle2, AlertCircle, Download, ArrowLeft, Zap, FileText, Copy, Check } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;

    const fetchResult = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'analysis_results', id));
        if (docSnap.exists()) {
          setResult({ id: docSnap.id, ...docSnap.data() } as AnalysisResult);
        } else {
          navigate('/dashboard');
        }
      } catch (error) {
        console.error("Error fetching analysis result:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [id, navigate]);

  const handleDownload = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Optimized Resume", 20, 20);
    doc.setFontSize(12);
    const splitText = doc.splitTextToSize(result.optimizedResume, 170);
    doc.text(splitText, 20, 30);
    doc.save(`optimized_resume_${id}.pdf`);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.optimizedResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const [shared, setShared] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  if (loading) {
    return (
      <Layout showSidebar>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </Layout>
    );
  }

  if (!result) return null;

  return (
    <Layout showSidebar>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center space-x-2 text-slate-500 hover:text-blue-600 font-bold transition-colors group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Dashboard</span>
          </Link>
          <div className="flex space-x-3">
            <button
              onClick={handleShare}
              className="px-5 py-2.5 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center space-x-2 shadow-sm"
            >
              {shared ? <Check className="w-4 h-4 text-green-500" /> : <Zap className="w-4 h-4 text-blue-500" />}
              <span>{shared ? 'Link Copied!' : 'Share Results'}</span>
            </button>
            <button
              onClick={handleCopy}
              className="px-5 py-2.5 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center space-x-2 shadow-sm"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-blue-500" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center space-x-2 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Stats & Feedback */}
          <div className="lg:col-span-1 space-y-6">
            {/* ATS Score Card */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-700" />
              <div className="relative inline-flex items-center justify-center mb-8">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="72"
                    stroke="currentColor"
                    strokeWidth="14"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="72"
                    stroke="currentColor"
                    strokeWidth="14"
                    fill="transparent"
                    strokeDasharray={452.4}
                    strokeDashoffset={452.4 - (452.4 * result.atsScore) / 100}
                    className={cn(
                      "transition-all duration-1000 ease-out",
                      result.atsScore >= 80 ? "text-blue-600" :
                      result.atsScore >= 60 ? "text-purple-500" : "text-red-500"
                    )}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-slate-900 tracking-tighter">{result.atsScore}%</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">ATS Score</span>
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
                {result.atsScore >= 80 ? 'Excellent Match!' :
                 result.atsScore >= 60 ? 'Good Potential' : 'Needs Improvement'}
              </h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">Your resume has been analyzed against the job description with high precision.</p>
            </div>

            {/* Missing Keywords */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center shadow-sm">
                  <Zap className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Missing Keywords</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {result.missingKeywords.map((keyword, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-purple-50 text-purple-700 text-[10px] font-black rounded-xl border border-purple-100 uppercase tracking-widest cursor-default transition-colors hover:bg-purple-100/50"
                  >
                    {keyword}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Weak Areas */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center shadow-sm">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Weak Areas</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {result.weakAreas.map((area, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="px-5 py-3 bg-red-50/50 text-red-700 text-xs font-bold rounded-2xl border border-red-100 flex items-center space-x-2 cursor-default transition-colors hover:bg-red-50"
                  >
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full shadow-sm shadow-red-200" />
                    <span>{area}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Improvements & Optimized Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Suggestions */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">AI Suggestions</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {result.improvements.map((improvement, i) => (
                  <div key={i} className="p-6 bg-blue-50/30 border border-blue-100 rounded-3xl text-sm text-slate-700 font-medium leading-relaxed">
                    {improvement}
                  </div>
                ))}
              </div>
            </div>

            {/* Rewritten Bullets */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center shadow-sm">
                  <Zap className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Optimized Bullet Points</h3>
              </div>
              <div className="space-y-4">
                {result.rewrittenBullets.map((bullet, i) => (
                  <div key={i} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl text-sm text-slate-700 leading-relaxed font-medium">
                    {bullet}
                  </div>
                ))}
              </div>
            </div>

            {/* Full Optimized Resume */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shadow-sm">
                    <FileText className="w-6 h-6 text-slate-400" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Full Optimized Resume</h3>
                </div>
              </div>
              <div className="bg-slate-900 p-10 rounded-[2rem] border border-slate-800 font-mono text-sm text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[700px] overflow-y-auto selection:bg-blue-500 selection:text-white">
                {result.optimizedResume}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ResultsPage;
