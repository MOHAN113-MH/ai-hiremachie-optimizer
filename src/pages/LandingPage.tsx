import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Zap, BarChart3, FileText, ArrowRight, Star } from 'lucide-react';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: BarChart3,
      title: "ATS Score Analysis",
      description: "Get a real-time score of how well your resume matches the job description."
    },
    {
      icon: Zap,
      title: "Keyword Matching",
      description: "Identify missing keywords that are crucial for passing automated filters."
    },
    {
      icon: FileText,
      title: "AI Resume Builder",
      description: "Create professional resumes from scratch with AI-powered suggestions."
    }
  ];

  const plans = [
    {
      name: "Free",
      price: "$0",
      features: ["1 Resume Analysis", "Basic ATS Feedback", "Standard Templates"],
      cta: "Start Free",
      popular: false
    },
    {
      name: "Pro",
      price: "$19",
      features: ["Unlimited Analysis", "AI Bullet Suggestions", "Keyword Optimization"],
      cta: "Get Pro",
      popular: true
    },
    {
      name: "Premium",
      price: "$39",
      features: ["Everything in Pro", "Cover Letter Generator", "LinkedIn Optimization", "1-on-1 Review"],
      cta: "Go Premium",
      popular: false
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden">
        {/* AI Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="mesh-gradient absolute inset-0 opacity-40" />
          <div className="ai-glow absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />
          <div className="ai-glow absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[150px] animate-pulse delay-1000" />
        </div>

        <div className="text-center max-w-6xl mx-auto px-4 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-3 px-6 py-2.5 rounded-full bg-white/50 backdrop-blur-xl border border-blue-100 shadow-xl shadow-blue-500/5 mb-10">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping" />
              <span className="text-blue-700 text-sm font-black uppercase tracking-[0.2em]">The Future of Career Growth</span>
            </div>
            
            <h1 className="text-8xl md:text-9xl font-black text-slate-900 tracking-tighter leading-[0.85] mb-10">
              HireMachie <span className="text-blue-600">AI</span>
            </h1>
            
            <h2 className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight mb-10">
              Get Hired Faster with AI
            </h2>
            
            <p className="mt-8 text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              The ultimate AI-powered resume optimization platform. 
              Analyze, optimize, and land your dream job with <span className="text-slate-900 font-black">HireMachie AI</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-6"
          >
            <Link
              to="/signup"
              className="w-full sm:w-auto px-12 py-6 bg-blue-600 text-white rounded-[2rem] font-black text-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center space-x-4 group active:scale-95"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link
              to="/pricing"
              className="w-full sm:w-auto px-12 py-6 bg-white text-slate-900 border-2 border-slate-100 rounded-[2rem] font-black text-2xl hover:bg-slate-50 transition-all shadow-xl shadow-slate-200/50 active:scale-95"
            >
              View Pricing
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-slate-900 rounded-[4rem] mx-4 shadow-2xl relative overflow-hidden">
        <div className="mesh-gradient absolute inset-0 opacity-10" />
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black text-white tracking-tight mb-6">Everything you need to land your dream job</h2>
            <p className="text-xl text-slate-400 font-medium">Powerful AI tools designed for modern job seekers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, i) => (
              <div key={i} className="p-10 rounded-[3rem] bg-slate-800/50 backdrop-blur-xl border border-slate-700 hover:border-blue-500/50 transition-all group">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20 mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed text-lg font-medium">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32">
        <div className="text-center mb-24 px-4">
          <h2 className="text-5xl font-black text-slate-900 tracking-tight mb-6">Simple, Transparent Pricing</h2>
          <p className="text-xl text-slate-500 font-medium">Choose the plan that's right for your career stage.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-4">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={cn(
                "p-10 rounded-[3.5rem] border transition-all relative flex flex-col",
                plan.popular 
                  ? "bg-white border-blue-600 shadow-[0_32px_64px_-12px_rgba(37,99,235,0.2)] scale-105 z-10" 
                  : "bg-white/50 border-slate-100 hover:border-slate-200 shadow-xl shadow-slate-200/50"
              )}
            >
              {plan.popular && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-blue-600 text-white text-xs font-black rounded-full uppercase tracking-[0.2em] shadow-xl shadow-blue-200">
                  Most Popular
                </span>
              )}
              <div className="mb-10">
                <h3 className="text-2xl font-black text-slate-900">{plan.name}</h3>
                <div className="mt-6 flex items-baseline">
                  <span className="text-6xl font-black text-slate-900 tracking-tighter">{plan.price}</span>
                  <span className="ml-2 text-slate-500 font-bold">/month</span>
                </div>
              </div>
              <ul className="space-y-5 mb-12 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center space-x-4 text-slate-600 font-medium">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    </div>
                    <span className="text-base">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/signup"
                className={cn(
                  "block w-full py-5 rounded-[2rem] font-black text-lg text-center transition-all active:scale-95",
                  plan.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700 shadow-2xl shadow-blue-200"
                    : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                )}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default LandingPage;
