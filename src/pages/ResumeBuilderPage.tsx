import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { ResumeBuilderData, Experience, Education, Project } from '../types';
import { jsPDF } from 'jspdf';
import { suggestBullets, generateSectionContent, generateCoverLetter, extractResumeFromUrl } from '../services/gemini';
import Layout from '../components/Layout';
import ResumePreview from '../components/ResumePreview';
import { User, Briefcase, GraduationCap, Code, Plus, Trash2, Zap, Save, Loader2, FileText, ArrowRight, ArrowLeft, Eye, Download, ChevronDown, ChevronUp, Upload, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const ResumeBuilderPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [suggesting, setSuggesting] = useState<number | null>(null);
  const [generatingAI, setGeneratingAI] = useState<'experience' | 'education' | 'projects' | 'coverLetter' | null>(null);
  const [aiPrompts, setAiPrompts] = useState({ experience: '', education: '', projects: '', coverLetter: '' });
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [expandedExperience, setExpandedExperience] = useState<number[]>([0]);
  const [importUrl, setImportUrl] = useState('');
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const [formData, setFormData] = useState<ResumeBuilderData>({
    personalInfo: { fullName: '', email: '', phone: '', location: '', website: '' },
    experience: [{ company: '', position: '', startDate: '', endDate: '', description: '' }],
    education: [{ school: '', degree: '', startDate: '', endDate: '' }],
    skills: [''],
    projects: [{ name: '', description: '', link: '' }],
    coverLetter: {
      recipient: '',
      date: new Date().toLocaleDateString(),
      salutation: 'Dear Hiring Manager,',
      body: '',
      closing: 'Sincerely,',
      signature: ''
    }
  });

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      personalInfo: { ...formData.personalInfo, [e.target.name]: e.target.value }
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          personalInfo: { ...formData.personalInfo, logoUrl: reader.result as string }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleArrayChange = (index: number, field: string, value: any, section: 'experience' | 'education' | 'projects') => {
    const newArray = [...formData[section]];
    (newArray[index] as any)[field] = value;
    setFormData({ ...formData, [section]: newArray });
  };

  const addArrayItem = (section: 'experience' | 'education' | 'projects') => {
    const newItem = section === 'experience' 
      ? { company: '', position: '', startDate: '', endDate: '', description: '' }
      : section === 'education'
      ? { school: '', degree: '', startDate: '', endDate: '' }
      : { name: '', description: '', link: '' };
    
    const newItems = [...formData[section], newItem] as any;
    setFormData({ ...formData, [section]: newItems });
    
    if (section === 'experience') {
      setExpandedExperience(prev => [...prev, newItems.length - 1]);
    }
  };

  const removeArrayItem = (index: number, section: 'experience' | 'education' | 'projects') => {
    const newArray = formData[section].filter((_, i) => i !== index);
    setFormData({ ...formData, [section]: newArray as any });
    
    if (section === 'experience') {
      setExpandedExperience(prev => 
        prev
          .filter(item => item !== index)
          .map(item => item > index ? item - 1 : item)
      );
    }
  };

  const handleSkillChange = (index: number, value: string) => {
    const newSkills = [...formData.skills];
    newSkills[index] = value;
    setFormData({ ...formData, skills: newSkills });
  };

  const handleCoverLetterChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      coverLetter: { ...formData.coverLetter!, [field]: value }
    });
  };

  const addSkill = () => setFormData({ ...formData, skills: [...formData.skills, ''] });
  const removeSkill = (index: number) => setFormData({ ...formData, skills: formData.skills.filter((_, i) => i !== index) });

  const handleSuggestBullets = async (index: number) => {
    const exp = formData.experience[index];
    if (!exp.description) return;

    setSuggesting(index);
    try {
      const suggestions = await suggestBullets(exp.description);
      const newDescription = exp.description + '\n' + suggestions.join('\n');
      handleArrayChange(index, 'description', newDescription, 'experience');
    } catch (error) {
      console.error("Error suggesting bullets:", error);
    } finally {
      setSuggesting(null);
    }
  };

  const handleGenerateAIContent = async (section: 'experience' | 'education' | 'projects') => {
    const prompt = aiPrompts[section];
    if (!prompt) return;

    setGeneratingAI(section);
    try {
      const sectionType = section === 'projects' ? 'project' : section;
      const content = await generateSectionContent(sectionType as any, prompt);
      
      // Map content to the correct structure
      let newItem: any;
      if (section === 'experience') {
        newItem = {
          company: content.company || '',
          position: content.position || '',
          startDate: content.startDate || '',
          endDate: content.endDate || '',
          description: content.description || ''
        };
      } else if (section === 'education') {
        newItem = {
          school: content.school || '',
          degree: content.degree || '',
          startDate: content.startDate || '',
          endDate: content.endDate || ''
        };
      } else {
        newItem = {
          name: content.name || '',
          description: content.description || '',
          link: content.link || ''
        };
      }

      const newItems = [...formData[section], newItem] as any;
      setFormData({ ...formData, [section]: newItems });
      setAiPrompts({ ...aiPrompts, [section]: '' });

      if (section === 'experience') {
        setExpandedExperience(prev => [...prev, newItems.length - 1]);
      }
    } catch (error) {
      console.error(`Error generating ${section} content:`, error);
    } finally {
      setGeneratingAI(null);
    }
  };

  const handleGenerateCoverLetterAI = async () => {
    const prompt = aiPrompts.coverLetter;
    if (!prompt) return;

    setGeneratingAI('coverLetter');
    try {
      const content = await generateCoverLetter(formData, prompt);
      handleCoverLetterChange('body', content.body);
      setAiPrompts({ ...aiPrompts, coverLetter: '' });
    } catch (error) {
      console.error("Error generating cover letter:", error);
    } finally {
      setGeneratingAI(null);
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const { personalInfo, experience, education, skills, projects } = formData;
    const contactInfo = [personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.website].filter(Boolean).join(' | ');
    let y = 20;

    // Header
    if (personalInfo.logoUrl) {
      try {
        doc.addImage(personalInfo.logoUrl, 'PNG', 20, y, 25, 25);
        doc.setFontSize(22);
        doc.text(personalInfo.fullName || 'Your Name', 190, y + 12, { align: 'right' });
        doc.setFontSize(10);
        doc.text(contactInfo, 190, y + 20, { align: 'right' });
        y += 35;
      } catch (e) {
        doc.setFontSize(22);
        doc.text(personalInfo.fullName || 'Your Name', 105, y, { align: 'center' });
        y += 10;
        doc.setFontSize(10);
        doc.text(contactInfo, 105, y, { align: 'center' });
        y += 15;
      }
    } else {
      doc.setFontSize(22);
      doc.text(personalInfo.fullName || 'Your Name', 105, y, { align: 'center' });
      y += 10;
      doc.setFontSize(10);
      doc.text(contactInfo, 105, y, { align: 'center' });
      y += 15;
    }

    // Experience
    if (experience.some(exp => exp.company || exp.position)) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('PROFESSIONAL EXPERIENCE', 20, y);
      y += 2;
      doc.line(20, y, 190, y);
      y += 8;

      experience.forEach(exp => {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(exp.position || 'Position', 20, y);
        doc.setFont('helvetica', 'normal');
        doc.text(`${exp.startDate} - ${exp.endDate}`, 190, y, { align: 'right' });
        y += 5;
        doc.setFont('helvetica', 'italic');
        doc.text(exp.company || 'Company', 20, y);
        y += 7;

        if (exp.description) {
          doc.setFontSize(10);
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(exp.description, 160);
          doc.text(lines, 25, y);
          y += (lines.length * 5) + 5;
        }
      });
    }

    // Education
    if (education.some(edu => edu.school || edu.degree)) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('EDUCATION', 20, y);
      y += 2;
      doc.line(20, y, 190, y);
      y += 8;

      education.forEach(edu => {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(edu.school || 'School', 20, y);
        doc.setFont('helvetica', 'normal');
        doc.text(`${edu.startDate} - ${edu.endDate}`, 190, y, { align: 'right' });
        y += 5;
        doc.text(edu.degree || 'Degree', 20, y);
        y += 10;
      });
    }

    // Skills
    if (skills.some(skill => skill.trim())) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('SKILLS', 20, y);
      y += 2;
      doc.line(20, y, 190, y);
      y += 8;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(skills.filter(s => s.trim()).join(', '), 20, y);
      y += 15;
    }

    // Projects
    if (projects.some(p => p.name || p.description)) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('PROJECTS', 20, y);
      y += 2;
      doc.line(20, y, 190, y);
      y += 8;

      projects.forEach(project => {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(project.name || 'Project Name', 20, y);
        y += 5;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const lines = doc.splitTextToSize(project.description, 170);
        doc.text(lines, 20, y);
        y += (lines.length * 5) + 8;
      });
    }

    doc.save(`${personalInfo.fullName || 'Resume'}_Resume.pdf`);

    // Cover Letter PDF
    if (formData.coverLetter?.body) {
      const clDoc = new jsPDF();
      const cl = formData.coverLetter;
      let clY = 20;

      // Header (Same as Resume)
      if (personalInfo.logoUrl) {
        try {
          clDoc.addImage(personalInfo.logoUrl, 'PNG', 20, clY, 25, 25);
          clDoc.setFontSize(22);
          clDoc.text(personalInfo.fullName || 'Your Name', 190, clY + 12, { align: 'right' });
          clDoc.setFontSize(10);
          clDoc.text(contactInfo, 190, clY + 20, { align: 'right' });
          clY += 40;
        } catch (e) {
          clDoc.setFontSize(22);
          clDoc.text(personalInfo.fullName || 'Your Name', 105, clY, { align: 'center' });
          clY += 10;
          clDoc.setFontSize(10);
          clDoc.text(contactInfo, 105, clY, { align: 'center' });
          clY += 20;
        }
      } else {
        clDoc.setFontSize(22);
        clDoc.text(personalInfo.fullName || 'Your Name', 105, clY, { align: 'center' });
        clY += 10;
        clDoc.setFontSize(10);
        clDoc.text(contactInfo, 105, clY, { align: 'center' });
        clY += 20;
      }

      // Date & Recipient
      clDoc.setFontSize(11);
      clDoc.text(cl.date, 20, clY);
      clY += 15;
      if (cl.recipient) {
        const recipientLines = clDoc.splitTextToSize(cl.recipient, 160);
        clDoc.text(recipientLines, 20, clY);
        clY += (recipientLines.length * 5) + 10;
      }

      // Salutation
      clDoc.text(cl.salutation, 20, clY);
      clY += 10;

      // Body
      const bodyLines = clDoc.splitTextToSize(cl.body, 170);
      clDoc.text(bodyLines, 20, clY);
      clY += (bodyLines.length * 5) + 15;

      // Closing
      clDoc.text(cl.closing, 20, clY);
      clY += 10;
      clDoc.setFont('helvetica', 'bold');
      clDoc.text(cl.signature || personalInfo.fullName, 20, clY);

      clDoc.save(`${personalInfo.fullName || 'Resume'}_Cover_Letter.pdf`);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'resumes'), {
        userId: user.uid,
        fileName: `${formData.personalInfo.fullName}_Resume`,
        type: 'builder',
        builderData: formData,
        createdAt: new Date().toISOString()
      });
      navigate('/dashboard');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'resumes');
    } finally {
      setLoading(false);
    }
  };

  const handleImportFromUrl = async () => {
    if (!importUrl) return;
    setImporting(true);
    setImportError(null);
    try {
      const extractedData = await extractResumeFromUrl(importUrl);
      
      // Merge with existing structure to ensure all fields are present
      const mergedData: ResumeBuilderData = {
        ...formData,
        personalInfo: {
          ...formData.personalInfo,
          ...extractedData.personalInfo
        },
        experience: extractedData.experience.length > 0 ? extractedData.experience : formData.experience,
        education: extractedData.education.length > 0 ? extractedData.education : formData.education,
        skills: extractedData.skills.length > 0 ? extractedData.skills : formData.skills,
        projects: extractedData.projects.length > 0 ? extractedData.projects : formData.projects
      };
      
      setFormData(mergedData);
      setImportUrl('');
      // Expand the first experience if it was imported
      if (extractedData.experience.length > 0) {
        setExpandedExperience([0]);
      }
    } catch (error) {
      console.error("Error importing from URL:", error);
      setImportError("Failed to import resume content. Please check the URL and try again.");
    } finally {
      setImporting(false);
    }
  };

  return (
    <Layout showSidebar>
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side: Form */}
          <div className="flex-1 space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Resume Builder</h1>
                <p className="text-slate-500 font-medium">Create a professional resume with AI assistance.</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowMobilePreview(!showMobilePreview)}
                  className="lg:hidden p-3 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center space-x-2 shadow-sm"
                >
                  <Eye className="w-5 h-5" />
                </button>
                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="px-5 py-2.5 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center space-x-2 shadow-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>
                )}
                {step < 5 ? (
                  <button
                    onClick={() => setStep(step + 1)}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center space-x-2 active:scale-95"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleDownloadPDF}
                      className="px-5 py-2.5 bg-white text-blue-600 border-2 border-blue-100 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center space-x-2 shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Download PDF</span>
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="px-8 py-2.5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center space-x-2 disabled:opacity-50 active:scale-95"
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      <span>Save Resume</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Steps Indicator */}
            <div className="flex items-center justify-between px-6">
              {[
                { icon: User, label: 'Personal' },
                { icon: Briefcase, label: 'Experience' },
                { icon: GraduationCap, label: 'Education' },
                { icon: Code, label: 'Skills & Projects' },
                { icon: FileText, label: 'Cover Letter' }
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center space-y-3">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                    step === i + 1 ? "bg-blue-600 text-white shadow-xl shadow-blue-200 scale-110" :
                    step > i + 1 ? "bg-green-500 text-white shadow-lg shadow-green-100" : "bg-slate-100 text-slate-400"
                  )}>
                    <s.icon className="w-6 h-6" />
                  </div>
                  <span className={cn(
                    "text-[10px] sm:text-xs font-black uppercase tracking-[0.2em]",
                    step === i + 1 ? "text-blue-600" : "text-slate-400"
                  )}>{s.label}</span>
                </div>
              ))}
            </div>

            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div className="space-y-8">
                {/* URL Import Section */}
                <div className="bg-blue-50/50 p-8 rounded-[2.5rem] border border-blue-100 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                      <LinkIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900 tracking-tight">Import from URL</h3>
                      <p className="text-sm text-slate-500 font-medium">Enter a URL to a document or portfolio to auto-fill your resume.</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <input
                        type="url"
                        value={importUrl}
                        onChange={(e) => setImportUrl(e.target.value)}
                        placeholder="https://example.com/my-portfolio"
                        className="w-full px-6 py-4 bg-white border border-blue-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      />
                    </div>
                    <button
                      onClick={handleImportFromUrl}
                      disabled={importing || !importUrl}
                      className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center space-x-2 disabled:opacity-50 active:scale-95"
                    >
                      {importing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Importing...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-5 h-5" />
                          <span>Auto-Fill</span>
                        </>
                      )}
                    </button>
                  </div>
                  
                  {importError && (
                    <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-1">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p className="text-sm font-bold">{importError}</p>
                    </div>
                  )}
                </div>

                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.personalInfo.fullName}
                      onChange={handlePersonalInfoChange}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.personalInfo.email}
                      onChange={handlePersonalInfoChange}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.personalInfo.phone}
                      onChange={handlePersonalInfoChange}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.personalInfo.location}
                      onChange={handlePersonalInfoChange}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      placeholder="New York, NY"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Company Logo (Optional)</label>
                    <div className="flex items-center space-x-6 p-6 bg-slate-50 border border-slate-100 rounded-[2rem]">
                      <div className="w-24 h-24 bg-white rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden shadow-sm">
                        {formData.personalInfo.logoUrl ? (
                          <img src={formData.personalInfo.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                        ) : (
                          <Upload className="w-8 h-8 text-slate-300" />
                        )}
                      </div>
                      <div className="flex-1 space-y-2">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoUpload}
                          className="hidden"
                          id="logo-upload"
                        />
                        <label
                          htmlFor="logo-upload"
                          className="inline-flex items-center px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all cursor-pointer shadow-sm active:scale-95"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Logo
                        </label>
                        <p className="text-xs text-slate-400 font-medium">Recommended: Square PNG or SVG with transparent background.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

            {/* Step 2: Experience */}
            {step === 2 && (
              <div className="space-y-6">
                {formData.experience.map((exp, i) => (
                  <div key={i} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden transition-all duration-300">
                    <div 
                      onClick={() => {
                        setExpandedExperience(prev => 
                          prev.includes(i) ? prev.filter(item => item !== i) : [...prev, i]
                        );
                      }}
                      className={cn(
                        "p-6 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors",
                        expandedExperience.includes(i) && "border-b border-gray-100 bg-slate-50/50"
                      )}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                          expandedExperience.includes(i) ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                        )}>
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-black text-slate-900 tracking-tight">
                            {exp.position || "New Position"}
                          </h4>
                          <p className="text-sm text-slate-500 font-medium">
                            {exp.company || "Company Name"} • {exp.startDate || "Start"} - {exp.endDate || "End"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeArrayItem(i, 'experience');
                          }}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        {expandedExperience.includes(i) ? (
                          <ChevronUp className="w-5 h-5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {expandedExperience.includes(i) && (
                      <div className="p-8 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Company</label>
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) => handleArrayChange(i, 'company', e.target.value, 'experience')}
                              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                              placeholder="Google"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Position</label>
                            <input
                              type="text"
                              value={exp.position}
                              onChange={(e) => handleArrayChange(i, 'position', e.target.value, 'experience')}
                              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                              placeholder="Software Engineer"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Start Date</label>
                            <input
                              type="text"
                              value={exp.startDate}
                              onChange={(e) => handleArrayChange(i, 'startDate', e.target.value, 'experience')}
                              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                              placeholder="Jan 2020"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">End Date</label>
                            <input
                              type="text"
                              value={exp.endDate}
                              onChange={(e) => handleArrayChange(i, 'endDate', e.target.value, 'experience')}
                              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                              placeholder="Present"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <label className="text-sm font-bold text-gray-700 ml-1">Description</label>
                            <button
                              onClick={() => handleSuggestBullets(i)}
                              disabled={suggesting === i || !exp.description}
                              className="text-xs font-bold text-indigo-600 flex items-center space-x-1 hover:underline disabled:opacity-50"
                            >
                              {suggesting === i ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                              <span>AI Suggest Bullets</span>
                            </button>
                          </div>
                          <textarea
                            value={exp.description}
                            onChange={(e) => handleArrayChange(i, 'description', e.target.value, 'experience')}
                            className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                            placeholder="Describe your responsibilities and achievements..."
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => addArrayItem('experience')}
                    className="flex-1 py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 font-bold hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Add Experience</span>
                  </button>
                  <div className="flex-1 flex items-center space-x-2 p-2 bg-indigo-50/50 rounded-2xl border border-indigo-100 group focus-within:border-indigo-300 transition-all">
                    <div className="pl-2">
                      <Zap className="w-4 h-4 text-indigo-400 group-focus-within:text-indigo-600" />
                    </div>
                    <input
                      type="text"
                      value={aiPrompts.experience}
                      onChange={(e) => setAiPrompts({ ...aiPrompts, experience: e.target.value })}
                      placeholder="AI Prompt: e.g. SDE at Amazon"
                      className="flex-1 bg-transparent px-1 py-2 text-sm outline-none placeholder:text-indigo-300"
                    />
                    <button
                      onClick={() => handleGenerateAIContent('experience')}
                      disabled={generatingAI === 'experience' || !aiPrompts.experience}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-xs hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center space-x-1"
                    >
                      {generatingAI === 'experience' ? <Loader2 className="w-3 h-3 animate-spin" /> : <span>Generate</span>}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Education */}
            {step === 3 && (
              <div className="space-y-6">
                {formData.education.map((edu, i) => (
                  <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6 relative group">
                    <button
                      onClick={() => removeArrayItem(i, 'education')}
                      className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">School</label>
                        <input
                          type="text"
                          value={edu.school}
                          onChange={(e) => handleArrayChange(i, 'school', e.target.value, 'education')}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                          placeholder="Stanford University"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleArrayChange(i, 'degree', e.target.value, 'education')}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                          placeholder="B.S. Computer Science"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Start Date</label>
                        <input
                          type="text"
                          value={edu.startDate}
                          onChange={(e) => handleArrayChange(i, 'startDate', e.target.value, 'education')}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                          placeholder="Sep 2016"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">End Date</label>
                        <input
                          type="text"
                          value={edu.endDate}
                          onChange={(e) => handleArrayChange(i, 'endDate', e.target.value, 'education')}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                          placeholder="Jun 2020"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => addArrayItem('education')}
                    className="flex-1 py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 font-bold hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Add Education</span>
                  </button>
                  <div className="flex-1 flex items-center space-x-2 p-2 bg-indigo-50/50 rounded-2xl border border-indigo-100 group focus-within:border-indigo-300 transition-all">
                    <div className="pl-2">
                      <Zap className="w-4 h-4 text-indigo-400 group-focus-within:text-indigo-600" />
                    </div>
                    <input
                      type="text"
                      value={aiPrompts.education}
                      onChange={(e) => setAiPrompts({ ...aiPrompts, education: e.target.value })}
                      placeholder="AI Prompt: e.g. CS at MIT"
                      className="flex-1 bg-transparent px-1 py-2 text-sm outline-none placeholder:text-indigo-300"
                    />
                    <button
                      onClick={() => handleGenerateAIContent('education')}
                      disabled={generatingAI === 'education' || !aiPrompts.education}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-xs hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center space-x-1"
                    >
                      {generatingAI === 'education' ? <Loader2 className="w-3 h-3 animate-spin" /> : <span>Generate</span>}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Skills & Projects */}
            {step === 4 && (
              <div className="space-y-8">
                {/* Skills */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
                  <h3 className="text-xl font-bold text-gray-900">Skills</h3>
                  <div className="flex flex-wrap gap-3">
                    {formData.skills.map((skill, i) => (
                      <div key={i} className="flex items-center space-x-2 bg-gray-50 border border-gray-100 px-3 py-2 rounded-xl">
                        <input
                          type="text"
                          value={skill}
                          onChange={(e) => handleSkillChange(i, e.target.value)}
                          className="bg-transparent outline-none text-sm font-medium w-24"
                          placeholder="React"
                        />
                        <button onClick={() => removeSkill(i)} className="text-gray-400 hover:text-red-500">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={addSkill}
                      className="px-3 py-2 border border-dashed border-gray-200 rounded-xl text-gray-400 hover:border-indigo-400 hover:text-indigo-600 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Projects */}
                <div className="space-y-6">
                  {formData.projects.map((project, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6 relative group">
                      <button
                        onClick={() => removeArrayItem(i, 'projects')}
                        className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 ml-1">Project Name</label>
                          <input
                            type="text"
                            value={project.name}
                            onChange={(e) => handleArrayChange(i, 'name', e.target.value, 'projects')}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            placeholder="E-commerce Platform"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 ml-1">Project Link</label>
                          <input
                            type="text"
                            value={project.link}
                            onChange={(e) => handleArrayChange(i, 'link', e.target.value, 'projects')}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            placeholder="https://github.com/..."
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Description</label>
                        <textarea
                          value={project.description}
                          onChange={(e) => handleArrayChange(i, 'description', e.target.value, 'projects')}
                          className="w-full h-24 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                          placeholder="Describe the project and your role..."
                        />
                      </div>
                    </div>
                  ))}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => addArrayItem('projects')}
                      className="flex-1 py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 font-bold hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all flex items-center justify-center space-x-2"
                    >
                      <Plus className="w-5 h-5" />
                      <span>Add Project</span>
                    </button>
                    <div className="flex-1 flex items-center space-x-2 p-2 bg-indigo-50/50 rounded-2xl border border-indigo-100 group focus-within:border-indigo-300 transition-all">
                      <div className="pl-2">
                        <Zap className="w-4 h-4 text-indigo-400 group-focus-within:text-indigo-600" />
                      </div>
                      <input
                        type="text"
                        value={aiPrompts.projects}
                        onChange={(e) => setAiPrompts({ ...aiPrompts, projects: e.target.value })}
                        placeholder="AI Prompt: e.g. AI Chatbot with React"
                        className="flex-1 bg-transparent px-1 py-2 text-sm outline-none placeholder:text-indigo-300"
                      />
                      <button
                        onClick={() => handleGenerateAIContent('projects')}
                        disabled={generatingAI === 'projects' || !aiPrompts.projects}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-xs hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center space-x-1"
                      >
                        {generatingAI === 'projects' ? <Loader2 className="w-3 h-3 animate-spin" /> : <span>Generate</span>}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Cover Letter */}
            {step === 5 && (
              <div className="space-y-8">
                {/* AI Generation Section */}
                <div className="bg-blue-50/50 p-8 rounded-[3rem] border border-blue-100 space-y-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">AI Cover Letter Generator</h3>
                      <p className="text-sm text-slate-500 font-medium">Generate a tailored cover letter based on your resume and a job description.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Job Description</label>
                    <textarea
                      value={aiPrompts.coverLetter}
                      onChange={(e) => setAiPrompts({ ...aiPrompts, coverLetter: e.target.value })}
                      placeholder="Paste the job description here to generate a tailored cover letter..."
                      className="w-full h-32 px-6 py-4 bg-white border border-blue-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700 resize-none"
                    />
                  </div>
                  
                  <button
                    onClick={handleGenerateCoverLetterAI}
                    disabled={generatingAI === 'coverLetter' || !aiPrompts.coverLetter}
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center space-x-2 disabled:opacity-50 active:scale-95"
                  >
                    {generatingAI === 'coverLetter' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5" />
                        <span>Generate Tailored Cover Letter</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Manual Edit Section */}
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Recipient Info</label>
                      <textarea
                        value={formData.coverLetter?.recipient}
                        onChange={(e) => handleCoverLetterChange('recipient', e.target.value)}
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700 h-24 resize-none"
                        placeholder="Hiring Manager&#10;Google Inc.&#10;Mountain View, CA"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Date</label>
                      <input
                        type="text"
                        value={formData.coverLetter?.date}
                        onChange={(e) => handleCoverLetterChange('date', e.target.value)}
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Salutation</label>
                      <input
                        type="text"
                        value={formData.coverLetter?.salutation}
                        onChange={(e) => handleCoverLetterChange('salutation', e.target.value)}
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Closing</label>
                      <input
                        type="text"
                        value={formData.coverLetter?.closing}
                        onChange={(e) => handleCoverLetterChange('closing', e.target.value)}
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Letter Body</label>
                    <textarea
                      value={formData.coverLetter?.body}
                      onChange={(e) => handleCoverLetterChange('body', e.target.value)}
                      className="w-full h-64 px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700 resize-none"
                      placeholder="Write your cover letter here or use AI to generate it above..."
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-wider">Signature</label>
                    <input
                      type="text"
                      value={formData.coverLetter?.signature}
                      onChange={(e) => handleCoverLetterChange('signature', e.target.value)}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
                      placeholder="Your Name"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Preview */}
          <div className={cn(
            "lg:w-[500px] xl:w-[650px] transition-all duration-500",
            showMobilePreview 
              ? "fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-2xl p-4 sm:p-8 overflow-y-auto lg:relative lg:inset-auto lg:z-0 lg:p-0 lg:bg-transparent lg:backdrop-blur-none" 
              : "hidden lg:block"
          )}>
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shadow-sm">
                    <Eye className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tighter lg:text-slate-900 text-white">Live Preview</h2>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="hidden sm:flex items-center bg-slate-100 lg:bg-slate-100 bg-white/10 p-1.5 rounded-2xl shadow-inner">
                    {[
                      { id: 'mobile', icon: <div className="w-3 h-5 border-2 border-current rounded-[3px]" /> },
                      { id: 'tablet', icon: <div className="w-5 h-4 border-2 border-current rounded-[3px]" /> },
                      { id: 'desktop', icon: <div className="w-6 h-3.5 border-2 border-current rounded-[3px]" /> }
                    ].map((device) => (
                      <button
                        key={device.id}
                        onClick={() => setPreviewDevice(device.id as any)}
                        className={cn(
                          "p-2.5 rounded-xl transition-all duration-300",
                          previewDevice === device.id 
                            ? "bg-white text-blue-600 shadow-md scale-105" 
                            : "text-slate-400 hover:text-slate-600 lg:text-slate-400 text-slate-300 hover:text-white"
                        )}
                      >
                        {device.icon}
                      </button>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setShowMobilePreview(false)}
                    className="lg:hidden w-12 h-12 bg-white/10 text-white hover:bg-white/20 rounded-2xl transition-all flex items-center justify-center border border-white/10"
                  >
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className={cn(
                "mx-auto transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]",
                previewDevice === 'mobile' ? "max-w-[375px]" : 
                previewDevice === 'tablet' ? "max-w-[640px]" : "w-full"
              )}>
                <div className={cn(
                  "relative bg-slate-200 p-1.5 rounded-[3rem] shadow-2xl border-[12px] border-slate-800 [container-type:inline-size] transition-all duration-500",
                  previewDevice === 'mobile' ? "aspect-[9/19] rounded-[3.5rem]" : "aspect-auto"
                )}>
                  {/* Notch/Camera for mobile */}
                  {previewDevice === 'mobile' && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-3xl z-10" />
                  )}
                  
                  <div className="bg-white rounded-[2.2rem] overflow-hidden h-full shadow-inner">
                    <ResumePreview data={formData} showCoverLetter={step === 5} />
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-ping absolute inset-0" />
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full relative" />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 lg:text-slate-400 text-slate-300 uppercase tracking-[0.3em]">Real-time Sync</span>
                </div>
                <div className="h-5 w-px bg-slate-200 lg:bg-slate-200 bg-white/10" />
                <div className="flex items-center space-x-2">
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[10px] font-black text-slate-400 lg:text-slate-400 text-slate-300 uppercase tracking-[0.3em]">A4 Standard</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ResumeBuilderPage;
