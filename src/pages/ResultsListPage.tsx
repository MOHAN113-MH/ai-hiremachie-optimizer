import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { AnalysisResult } from '../types';
import Layout from '../components/Layout';
import { BarChart3, Search, Trash2, ArrowRight, Clock, Zap, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const ResultsListPage: React.FC = () => {
  const { user } = useAuth();
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchResults = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, 'analysis_results'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      setResults(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AnalysisResult)));
    } catch (error) {
      console.error("Error fetching analysis results:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this analysis result?')) return;
    try {
      await deleteDoc(doc(db, 'analysis_results', id));
      setResults(results.filter(r => r.id !== id));
    } catch (error) {
      console.error("Error deleting result:", error);
    }
  };

  const filteredResults = results.filter(result => 
    result.jobDescription.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout showSidebar>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Analysis History</h1>
            <p className="text-slate-500 mt-1 font-medium">Review all your previous resume analyses and ATS scores.</p>
          </div>
          <Link
            to="/analyze"
            className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center space-x-2 active:scale-95"
          >
            <Zap className="w-5 h-5" />
            <span>New Analysis</span>
          </Link>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by job description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700 shadow-sm"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : filteredResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResults.map((result) => (
              <div key={result.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 group hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm",
                    result.atsScore >= 80 ? "bg-green-50 text-green-600" :
                    result.atsScore >= 60 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                  )}>
                    {result.atsScore}%
                  </div>
                  <button 
                    onClick={() => handleDelete(result.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-2 truncate tracking-tight">
                  {result.jobDescription.substring(0, 50)}...
                </h3>
                
                <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{new Date(result.createdAt).toLocaleDateString()}</span>
                </div>

                <Link
                  to={`/results/${result.id}`}
                  className="w-full px-4 py-3 bg-slate-50 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all flex items-center justify-center space-x-2 border border-slate-100"
                >
                  <span>View Full Report</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-20 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 text-center">
            <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8">
              <BarChart3 className="w-12 h-12 text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">No analysis results</h3>
            <p className="text-slate-500 font-medium mb-8">Run an analysis to see your ATS score and optimization tips.</p>
            <Link
              to="/analyze"
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 inline-flex items-center space-x-2"
            >
              <Zap className="w-5 h-5" />
              <span>Analyze Your First Resume</span>
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ResultsListPage;
