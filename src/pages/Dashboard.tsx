import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Resume, AnalysisResult } from '../types';
import Layout from '../components/Layout';
import { FileText, BarChart3, Plus, ArrowRight, Clock, Zap, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const [searchParams] = useSearchParams();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [recentResults, setRecentResults] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    if (sessionId) {
      const verifyStripe = async () => {
        try {
          const res = await fetch('/api/stripe/verify-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId }),
          });
          const data = await res.json();
          if (data.status === 'success') {
            setShowSuccess(true);
          }
        } catch (error) {
          console.error("Stripe verification failed:", error);
        }
      };
      verifyStripe();
    } else if (searchParams.get('payment') === 'success') {
      setShowSuccess(true);
    }

    if (searchParams.get('payment') === 'success' || sessionId) {
      // Remove the query param from URL without reloading
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
      
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => setShowSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        // Fetch resumes
        const resumesQuery = query(
          collection(db, 'resumes'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(5)
        );
        const resumesSnap = await getDocs(resumesQuery);
        setResumes(resumesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resume)));

        // Fetch recent analysis results
        const resultsQuery = query(
          collection(db, 'analysis_results'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(5)
        );
        const resultsSnap = await getDocs(resultsQuery);
        setRecentResults(resultsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as AnalysisResult)));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <Layout showSidebar>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showSidebar>
      <div className="space-y-8">
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-green-50 border border-green-100 p-4 rounded-2xl flex items-center space-x-3 text-green-700">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <p className="font-bold">Payment successful! Your plan has been upgraded. Welcome to the {profile?.plan} plan!</p>
                <button 
                  onClick={() => setShowSuccess(false)}
                  className="ml-auto text-green-400 hover:text-green-600 transition-colors"
                >
                  <Plus className="w-5 h-5 rotate-45" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Welcome back, {profile?.displayName || 'User'}!</h1>
            <p className="text-slate-500 mt-1 font-medium">Here's what's happening with your job search.</p>
          </div>
          <div className="flex space-x-3">
            <Link
              to="/builder"
              className="px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Build New</span>
            </Link>
            <Link
              to="/analyze"
              className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center space-x-2"
            >
              <Zap className="w-4 h-4" />
              <span>Analyze Resume</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Resumes</span>
            </div>
            <div className="text-3xl font-black text-slate-900">{resumes.length}</div>
            <div className="mt-2 text-sm text-slate-500 flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span>Last updated 2 days ago</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Analyses Run</span>
            </div>
            <div className="text-3xl font-black text-slate-900">{profile?.usageCount || 0}</div>
            <div className="mt-2 text-sm text-slate-500 font-medium">
              {profile?.plan === 'free' ? (
                <span className="text-blue-600 font-bold">Upgrade for unlimited</span>
              ) : (
                <span className="text-green-600 font-bold">Unlimited access</span>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg. ATS Score</span>
            </div>
            <div className="text-3xl font-black text-slate-900">
              {recentResults.length > 0 
                ? Math.round(recentResults.reduce((acc, curr) => acc + curr.atsScore, 0) / recentResults.length) 
                : 0}%
            </div>
            <div className="mt-2 text-sm text-slate-500 font-medium">Based on last {recentResults.length} scans</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Resumes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Recent Resumes</h2>
              <Link to="/resumes" className="text-sm font-black text-blue-600 hover:text-blue-700 transition-colors flex items-center group">
                <span>View All</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
              {resumes.length > 0 ? (
                <div className="divide-y divide-slate-50">
                  {resumes.map((resume) => (
                    <div key={resume.id} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                          <FileText className="w-6 h-6 text-slate-500" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{resume.fileName || 'Untitled Resume'}</div>
                          <div className="text-xs font-medium text-slate-400">{new Date(resume.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <Link to={`/resumes/${resume.id}`} className="p-3 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-16 text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-10 h-10 text-slate-300" />
                  </div>
                  <p className="text-slate-500 font-medium">No resumes uploaded yet.</p>
                  <Link to="/analyze" className="mt-4 inline-block text-blue-600 font-black hover:underline">Upload your first resume</Link>
                </div>
              )}
            </div>
          </div>

          {/* Recent Analysis */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Recent Analysis</h2>
              <Link to="/results" className="text-sm font-black text-blue-600 hover:text-blue-700 transition-colors flex items-center group">
                <span>View All</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
              {recentResults.length > 0 ? (
                <div className="divide-y divide-slate-50">
                  {recentResults.map((result) => (
                    <div key={result.id} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm",
                          result.atsScore >= 80 ? "bg-green-50 text-green-600" :
                          result.atsScore >= 60 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                        )}>
                          {result.atsScore}%
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 truncate max-w-[200px]">
                            {result.jobDescription.substring(0, 30)}...
                          </div>
                          <div className="text-xs font-medium text-slate-400">{new Date(result.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <Link to={`/results/${result.id}`} className="p-3 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-16 text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                    <BarChart3 className="w-10 h-10 text-slate-300" />
                  </div>
                  <p className="text-slate-500 font-medium">No analysis results yet.</p>
                  <Link to="/analyze" className="mt-4 inline-block text-blue-600 font-black hover:underline">Run your first analysis</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
