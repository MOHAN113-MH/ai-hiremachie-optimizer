import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Resume } from '../types';
import Layout from '../components/Layout';
import { FileText, Plus, Search, Trash2, ExternalLink, Clock, FileDown } from 'lucide-react';
import { cn } from '../lib/utils';

const ResumesPage: React.FC = () => {
  const { user } = useAuth();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchResumes = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, 'resumes'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      setResumes(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resume)));
    } catch (error) {
      console.error("Error fetching resumes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;
    try {
      await deleteDoc(doc(db, 'resumes', id));
      setResumes(resumes.filter(r => r.id !== id));
    } catch (error) {
      console.error("Error deleting resume:", error);
    }
  };

  const filteredResumes = resumes.filter(resume => 
    resume.fileName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout showSidebar>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">My Resumes</h1>
            <p className="text-slate-500 mt-1 font-medium">Manage and view all your uploaded and built resumes.</p>
          </div>
          <Link
            to="/builder"
            className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center space-x-2 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span>Build New Resume</span>
          </Link>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search resumes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700 shadow-sm"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : filteredResumes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResumes.map((resume) => (
              <div key={resume.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 group hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <FileText className="w-7 h-7 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <button 
                    onClick={() => handleDelete(resume.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-2 truncate tracking-tight">{resume.fileName}</h3>
                
                <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{new Date(resume.createdAt).toLocaleDateString()}</span>
                </div>

                <div className="flex items-center space-x-3">
                  {resume.fileUrl && (
                    <a
                      href={resume.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-3 bg-slate-50 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all flex items-center justify-center space-x-2"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Download</span>
                    </a>
                  )}
                  <Link
                    to={resume.type === 'builder' ? `/builder?id=${resume.id}` : `/analyze`}
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-blue-100"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{resume.type === 'builder' ? 'Edit' : 'Analyze'}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-20 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 text-center">
            <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8">
              <FileText className="w-12 h-12 text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">No resumes found</h3>
            <p className="text-slate-500 font-medium mb-8">Start by building a new resume or uploading one for analysis.</p>
            <Link
              to="/builder"
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 inline-flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Create Your First Resume</span>
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ResumesPage;
