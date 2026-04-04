import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import * as pdfjsLib from 'pdfjs-dist';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { analyzeResume } from '../services/gemini';
import Layout from '../components/Layout';
import { Upload, FileText, Briefcase, Zap, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { DropzoneOptions } from 'react-dropzone';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

const AnalyzerPage: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [extractedText, setExtractedText] = useState('');

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (!selectedFile) return;
    
    setFile(selectedFile);
    setLoading(true);
    setError('');

    try {
      if (selectedFile.type === 'application/pdf') {
        const arrayBuffer = await selectedFile.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;
        let text = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
          try {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const pageText = content.items
              .map((item: any) => item.str)
              .join(' ');
            text += pageText + '\n';
          } catch (pageErr) {
            console.warn(`Failed to extract text from page ${i}:`, pageErr);
          }
        }
        
        if (!text.trim()) {
          throw new Error("No text could be extracted from this PDF. It might be scanned or image-based.");
        }
        
        setExtractedText(text);
      } else {
        const text = await selectedFile.text();
        if (!text.trim()) {
          throw new Error("The file appears to be empty.");
        }
        setExtractedText(text);
      }
      setStep(2);
    } catch (err: any) {
      console.error("Extraction error:", err);
      setError(err.message || "Failed to extract text from file. Please try a different PDF or copy-paste the text.");
    } finally {
      setLoading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt']
    },
    multiple: false
  } as any);

  const handleAnalyze = async () => {
    if (!user || !file || !jobDescription || !extractedText) return;

    // Check usage limits for free plan
    if (profile?.plan === 'free' && profile.usageCount >= 1) {
      setError("Free plan limit reached. Please upgrade to Pro for unlimited analysis.");
      return;
    }

    setLoading(true);
    setError('');

    try {
      // 1. Upload file to Storage with retry logic
      const storageRef = ref(storage, `resumes/${user.uid}/${Date.now()}_${file.name}`);
      console.log("Starting upload to:", storageRef.fullPath);
      
      const uploadWithRetry = async (retries = 3, delay = 2000) => {
        for (let i = 0; i < retries; i++) {
          try {
            await uploadBytes(storageRef, file);
            return;
          } catch (err: any) {
            console.warn(`Upload attempt ${i + 1} failed:`, err.message);
            if (i === retries - 1) throw err;
            await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
          }
        }
      };

      try {
        await uploadWithRetry();
        console.log("Upload successful");
      } catch (uploadErr: any) {
        console.error("Storage upload error details:", {
          code: uploadErr.code,
          message: uploadErr.message,
          serverResponse: uploadErr.serverResponse,
          name: uploadErr.name
        });
        
        if (uploadErr.code === 'storage/retry-limit-exceeded') {
          throw new Error("The upload took too long or the network is unstable. Please check your connection and try again.");
        }
        throw uploadErr;
      }
      const fileUrl = await getDownloadURL(storageRef);
      console.log("File URL obtained:", fileUrl);

      // 2. Save resume to Firestore
      let resumeDoc;
      try {
        resumeDoc = await addDoc(collection(db, 'resumes'), {
          userId: user.uid,
          fileName: file.name,
          fileUrl,
          extractedText,
          type: 'upload',
          createdAt: new Date().toISOString()
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'resumes');
        return; // Should not happen if handleFirestoreError throws
      }

      // 3. Analyze with Gemini
      const analysis = await analyzeResume(extractedText, jobDescription);

      // 4. Save analysis result
      let analysisDoc;
      try {
        analysisDoc = await addDoc(collection(db, 'analysis_results'), {
          userId: user.uid,
          resumeId: resumeDoc.id,
          jobDescription,
          ...analysis,
          createdAt: new Date().toISOString()
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'analysis_results');
        return;
      }

      // 5. Update user usage count
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          usageCount: increment(1)
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      }

      navigate(`/results/${analysisDoc.id}`);
    } catch (err: any) {
      setError("We hit a snag analyzing your resume. Please refresh and try again—we're here to help!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSampleData = () => {
    setExtractedText(`John Doe
Software Engineer
john.doe@email.com | 123-456-7890

Experience:
Software Engineer at Tech Corp (2020 - Present)
- Worked on the backend using Node.js and Express.
- Fixed bugs and improved performance.
- Collaborated with the frontend team.

Education:
BS in Computer Science, University of Technology (2016 - 2020)

Skills:
JavaScript, React, Node.js, SQL, AWS`);
    setJobDescription(`Senior Software Engineer
We are looking for a Senior Software Engineer with expertise in Node.js, React, and cloud infrastructure.
Key Responsibilities:
- Lead the development of scalable backend services.
- Optimize application performance and reduce latency.
- Mentor junior developers and drive technical excellence.
- Implement CI/CD pipelines and manage AWS resources.

Required Skills:
- 5+ years of experience in full-stack development.
- Strong proficiency in JavaScript/TypeScript and Node.js.
- Experience with React and modern frontend frameworks.
- Knowledge of AWS (EC2, S3, Lambda).
- Excellent communication and leadership skills.`);
    setFile(new File(["Sample Resume Content"], "sample_resume.txt", { type: "text/plain" }));
    setStep(2);
  };

  return (
    <Layout showSidebar>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Resume Analyzer</h1>
            <p className="text-slate-500 font-medium">Upload your resume and the job description to get started.</p>
          </div>
          <button
            onClick={handleSampleData}
            className="px-6 py-2.5 text-sm font-bold text-blue-600 border-2 border-blue-100 rounded-2xl hover:bg-blue-50 hover:border-blue-200 transition-all shadow-sm"
          >
            Try with Sample Data
          </button>
        </div>

        {/* Steps Indicator */}
        <div className="flex items-center justify-center space-x-6">
          <div className={cn(
            "flex items-center space-x-3 px-6 py-3 rounded-2xl transition-all shadow-sm",
            step >= 1 ? "bg-blue-600 text-white shadow-blue-200" : "bg-slate-100 text-slate-400"
          )}>
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm font-black">1</div>
            <span className="text-sm font-bold uppercase tracking-wider">Upload</span>
          </div>
          <div className="w-12 h-0.5 bg-slate-200 rounded-full" />
          <div className={cn(
            "flex items-center space-x-3 px-6 py-3 rounded-2xl transition-all shadow-sm",
            step >= 2 ? "bg-purple-600 text-white shadow-purple-200" : "bg-slate-100 text-slate-400"
          )}>
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm font-black">2</div>
            <span className="text-sm font-bold uppercase tracking-wider">Details</span>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center space-x-3 text-red-600 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === 1 && (
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
            <div
              {...getRootProps()}
              className={cn(
                "border-[3px] border-dashed rounded-[2.5rem] p-16 text-center transition-all cursor-pointer group",
                isDragActive ? "border-blue-600 bg-blue-50/50" : "border-slate-200 hover:border-blue-400 hover:bg-slate-50/50"
              )}
            >
              <input {...getInputProps()} />
              <div className="w-24 h-24 bg-blue-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                <Upload className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
                {loading ? 'Processing...' : 'Drop your resume here'}
              </h3>
              <p className="text-slate-500 font-medium mb-8">Supports PDF and TXT files (Max 5MB)</p>
              <button className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95">
                Select File
              </button>
            </div>
            
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-4 p-5 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-blue-500" />
                </div>
                <span className="text-sm font-bold text-slate-700 uppercase tracking-wider">ATS Optimization</span>
              </div>
              <div className="flex items-center space-x-4 p-5 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-blue-500" />
                </div>
                <span className="text-sm font-bold text-slate-700 uppercase tracking-wider">Keyword Analysis</span>
              </div>
              <div className="flex items-center space-x-4 p-5 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-blue-500" />
                </div>
                <span className="text-sm font-bold text-slate-700 uppercase tracking-wider">AI Rewriting</span>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-8">
              <div className="flex items-center space-x-4 pb-8 border-b border-slate-50">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shadow-sm">
                  <FileText className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <div className="font-black text-slate-900 text-lg tracking-tight">{file?.name}</div>
                  <div className="text-sm text-slate-500 font-medium">File uploaded successfully</div>
                </div>
                <button 
                  onClick={() => setStep(1)}
                  className="ml-auto px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                >
                  Change
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <FileText className="w-6 h-6 text-slate-400" />
                  <label className="text-xl font-black text-slate-900 tracking-tight">Extracted Resume Text</label>
                </div>
                <textarea
                  value={extractedText}
                  onChange={(e) => setExtractedText(e.target.value)}
                  className="w-full h-64 p-8 bg-slate-50 border border-slate-100 rounded-[2rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none font-medium text-slate-700"
                  placeholder="Review and fix the extracted resume text here..."
                  required
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Briefcase className="w-6 h-6 text-slate-400" />
                  <label className="text-xl font-black text-slate-900 tracking-tight">Job Description</label>
                </div>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full h-64 p-8 bg-slate-50 border border-slate-100 rounded-[2rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none font-medium text-slate-700"
                  placeholder="Paste the job description here..."
                  required
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={loading || !jobDescription}
                className="w-full py-6 bg-blue-600 text-white rounded-[1.5rem] font-black text-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center space-x-4 disabled:opacity-50 active:scale-95"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <span>Analyzing with AI...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-8 h-8" />
                    <span>Run AI Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AnalyzerPage;
