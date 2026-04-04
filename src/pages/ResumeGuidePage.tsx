import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  CheckCircle2, 
  Briefcase, 
  Building2, 
  Stethoscope, 
  Code2, 
  Palette, 
  TrendingUp, 
  Star,
  ArrowRight,
  Info,
  PenTool,
  Users,
  GraduationCap,
  Megaphone,
  Layers
} from 'lucide-react';
import Layout from '../components/Layout';

const ResumeGuidePage: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  const generalTemplates = [
    {
      title: "The Modern Professional",
      description: "A clean, two-column layout that balances white space with content density. Uses subtle color accents to guide the eye.",
      reason: "Highly readable for both humans and ATS. It projects a contemporary yet serious image.",
      icon: <Briefcase className="w-6 h-6 text-blue-600" />
    },
    {
      title: "The Classic Executive",
      description: "Traditional single-column format with clear headings and a focus on chronological career progression.",
      reason: "The gold standard for conservative industries like law or high-level management. It emphasizes stability and experience.",
      icon: <TrendingUp className="w-6 h-6 text-indigo-600" />
    },
    {
      title: "The Creative Showcase",
      description: "Bold typography, unique color palettes, and space for a portfolio link or personal branding elements.",
      reason: "Perfect for design, marketing, or media roles where visual communication is part of the job description.",
      icon: <Palette className="w-6 h-6 text-purple-600" />
    },
    {
      title: "The Minimalist",
      description: "Ultra-clean, single-font family, and zero fluff. Focuses purely on the impact of your achievements.",
      reason: "Ideal for tech roles where clarity and efficiency are valued. It shows you can communicate complex ideas simply.",
      icon: <Star className="w-6 h-6 text-slate-600" />
    },
    {
      title: "The Functional Hybrid",
      description: "Combines a skills-based summary at the top with a condensed chronological history below.",
      reason: "Great for career changers or those with employment gaps. It highlights what you can do over where you've been.",
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />
    }
  ];

  const industries = [
    {
      name: "Technology",
      icon: <Code2 className="w-5 h-5" />,
      color: "bg-blue-50 text-blue-700",
      tips: [
        "Use a clean, sans-serif font like Inter or Roboto.",
        "Include a 'Skills' section with categorized technologies (e.g., Languages, Frameworks, Tools).",
        "Link to your GitHub or personal portfolio prominently.",
        "Focus on quantifiable impact (e.g., 'Reduced latency by 40%')."
      ]
    },
    {
      name: "Finance & Banking",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "bg-emerald-50 text-emerald-700",
      tips: [
        "Stick to a traditional, single-column black and white layout.",
        "Use serif fonts like Times New Roman or Garamond for a prestigious feel.",
        "Highlight certifications like CFA, CPA, or Series 7 early.",
        "Emphasize ROI, deal sizes, and risk management successes."
      ]
    },
    {
      name: "Healthcare",
      icon: <Stethoscope className="w-5 h-5" />,
      color: "bg-red-50 text-red-700",
      tips: [
        "Prioritize licenses and certifications at the very top.",
        "Use a clean, clinical layout with clear section headers.",
        "Include specific clinical skills or patient volume metrics.",
        "Ensure your contact information is highly visible for urgent recruitment."
      ]
    },
    {
      name: "Creative & Design",
      icon: <Palette className="w-5 h-5" />,
      color: "bg-purple-50 text-purple-700",
      tips: [
        "Showcase your visual brand with a unique but readable layout.",
        "Include a direct link to your online portfolio (Behance, Dribbble, etc.).",
        "Use high-quality typography and subtle color theory.",
        "Focus on the 'problem-solution-result' of your design projects."
      ]
    },
    {
      name: "Sales & Marketing",
      icon: <Megaphone className="w-5 h-5" />,
      color: "bg-amber-50 text-amber-700",
      tips: [
        "Lead with a strong value proposition or 'Professional Summary'.",
        "Quantify everything: conversion rates, revenue growth, lead gen.",
        "Highlight experience with CRM tools (Salesforce, HubSpot).",
        "Showcase your ability to communicate and persuade through your writing."
      ]
    },
    {
      name: "Education & Non-Profit",
      icon: <GraduationCap className="w-5 h-5" />,
      color: "bg-indigo-50 text-indigo-700",
      tips: [
        "Emphasize mission-alignment and community impact.",
        "Highlight specialized training, workshops, or volunteer work.",
        "Use a warm, accessible tone that still maintains professionalism.",
        "Focus on grant writing, program management, or student outcomes."
      ]
    }
  ];

  const companies = [
    {
      name: "Google",
      culture: "Data-driven, innovative, and collaborative.",
      recommendation: "Use a clean, minimalist template. Focus on 'Googleyness'—show how you solve problems and work in teams. Use the X-Y-Z formula: 'Accomplished [X] as measured by [Y], by doing [Z]'.",
      branding: "Primary colors, clean lines, playful but professional."
    },
    {
      name: "Goldman Sachs",
      culture: "Excellence, meritocracy, and tradition.",
      recommendation: "Strictly traditional. No photos, no icons, no creative charts. Use a standard 1-page PDF. Focus on academic prestige and high-stakes responsibility.",
      branding: "Navy blue, gold accents, formal typography."
    },
    {
      name: "Apple",
      culture: "Design-centric, secretive, and perfectionist.",
      recommendation: "A masterclass in typography. Use a beautiful, custom font. Every pixel must be intentional. Focus on the 'why' behind your work, not just the 'what'.",
      branding: "Monochrome, high contrast, elegant simplicity."
    },
    {
      name: "Amazon",
      culture: "Customer-obsessed, frugal, and high-velocity.",
      recommendation: "Focus on the 16 Leadership Principles. Use data to back up every claim. Keep it strictly professional and results-oriented. No fluff, just impact.",
      branding: "Functional, efficient, and scale-oriented."
    },
    {
      name: "Meta",
      culture: "Move fast, build social value, and be open.",
      recommendation: "Highlight your ability to build and scale products. Emphasize impact on users. Use a modern, clean template that shows you're tech-savvy and forward-thinking.",
      branding: "Vibrant, connected, and iterative."
    },
    {
      name: "McKinsey & Co.",
      culture: "Problem-solving, structured, and elite.",
      recommendation: "Use a highly structured, traditional layout. Focus on academic excellence and leadership. Every bullet point should follow a logical 'Situation-Action-Result' structure.",
      branding: "Deep blue, authoritative, and precise."
    }
  ];

  return (
    <Layout showSidebar={true}>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto"
      >
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center space-x-2 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-100 mb-6"
          >
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Expert Guide</span>
          </motion.div>
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6"
          >
            The Ultimate Resume <span className="text-blue-600">Template Guide</span>
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Your resume template is the first impression you make. Choosing the right one can be the difference between an interview and the "thank you for applying" email.
          </motion.p>
        </header>

        {/* Introduction Section */}
        <motion.section variants={itemVariants} className="mb-16 bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-100 border border-slate-100">
          <div className="flex items-start space-x-6">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-200">
              <Info className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-4">Why the Template Matters</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Recruiters spend an average of <strong>6 seconds</strong> scanning a resume before making an initial decision. A well-chosen template acts as a visual hierarchy, guiding the recruiter's eyes to your most important achievements instantly.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "ATS Compatibility: Ensures your data is parsed correctly.",
                  "Professionalism: Sets the tone for your candidacy.",
                  "Readability: Reduces cognitive load for recruiters.",
                  "Branding: Aligns your visual style with the company culture."
                ].map((point, i) => (
                  <li key={i} className="flex items-center space-x-2 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Top 5 General Templates */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Top 5 General Templates</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {generalTemplates.map((template, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-lg shadow-slate-50 flex flex-col h-full"
              >
                <div className="mb-6 p-3 bg-slate-50 rounded-2xl inline-block w-fit">
                  {template.icon}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">{template.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{template.description}</p>
                <div className="pt-6 border-t border-slate-50">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Why it works</p>
                  <p className="text-slate-700 text-sm font-medium italic">"{template.reason}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Industry Specific */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Industry-Specific Tailoring</h2>
          </div>
          <div className="space-y-6">
            {industries.map((industry, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl shadow-slate-50 flex flex-col md:flex-row"
              >
                <div className={`md:w-64 p-8 flex flex-col items-center justify-center text-center ${industry.color}`}>
                  <div className="mb-4 p-4 bg-white/50 rounded-2xl">
                    {industry.icon}
                  </div>
                  <h3 className="text-xl font-black tracking-tight">{industry.name}</h3>
                </div>
                <div className="flex-1 p-8">
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Expert Recommendations</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {industry.tips.map((tip, i) => (
                      <li key={i} className="flex items-start space-x-3 text-slate-600 text-sm font-medium">
                        <div className="mt-1 w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Company Specific */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Top Company Insights</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {companies.map((company, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Building2 className="w-24 h-24" />
                </div>
                <h3 className="text-2xl font-black mb-2 tracking-tighter">{company.name}</h3>
                <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-white/10">
                  Culture: {company.culture}
                </div>
                <div className="space-y-6 relative z-10">
                  <div>
                    <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest mb-2">The Strategy</p>
                    <p className="text-slate-300 text-sm leading-relaxed font-medium">{company.recommendation}</p>
                  </div>
                  <div>
                    <p className="text-purple-400 text-[10px] font-black uppercase tracking-widest mb-2">Visual Vibe</p>
                    <p className="text-slate-300 text-sm leading-relaxed font-medium">{company.branding}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Customization Tips */}
        <section className="mb-20 bg-gradient-to-br from-blue-600 to-purple-700 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl shadow-blue-200">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-8 italic">"A template is just a starting point. Your story is the destination."</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                  <PenTool className="w-5 h-5" />
                  <span>How to Customize</span>
                </h3>
                <ul className="space-y-4">
                  {[
                    "Mirror the job description's language.",
                    "Adjust column widths to fit your content.",
                    "Use bolding strategically for key metrics.",
                    "Ensure consistent spacing throughout."
                  ].map((tip, i) => (
                    <li key={i} className="flex items-center space-x-3 text-blue-100 font-medium">
                      <ArrowRight className="w-4 h-4 text-blue-300" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                <h3 className="text-lg font-bold mb-4">Pro Tip</h3>
                <p className="text-blue-50 text-sm leading-relaxed font-medium">
                  Always save your final resume as a <strong>PDF</strong>. Word documents can lose their formatting on different devices, but a PDF ensures your carefully chosen template looks exactly as intended for every recruiter.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <motion.div 
          variants={itemVariants}
          className="text-center pb-20"
        >
          <h2 className="text-2xl font-black text-slate-900 mb-6">Ready to build your perfect resume?</h2>
          <button 
            onClick={() => window.location.href = '/builder'}
            className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 active:scale-95 inline-flex items-center space-x-3"
          >
            <span>Start Building Now</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

// Removed mock PenTool as it is now imported from lucide-react

export default ResumeGuidePage;
