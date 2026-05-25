import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Zap, Sun, Shield, BarChart3, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter">SOLARDESIGNER</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <Link to="#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Features</Link>
            <Link to="#showcase" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Showcase</Link>
            <Link to="#pricing" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</Link>
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-gray-200 transition-all active:scale-95"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full -z-10" />

        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest animate-fade-in">
             <Sun className="w-4 h-4" />
             The Future of Solar Engineering
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            Design Solar with <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent italic">AI Precision</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
            Professional 3D rooftop simulation, AI-powered layouts, and instant ROI analysis for modern solar installers.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => navigate('/signup')}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 group"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full md:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white px-10 py-5 rounded-2xl text-lg font-bold transition-all backdrop-blur-lg">
              Book a Demo
            </button>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-24 max-w-6xl mx-auto bg-zinc-900 rounded-3xl border border-white/10 shadow-2xl overflow-hidden relative group">
           <div className="aspect-video bg-black relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                    <Zap className="w-10 h-10 text-white" />
                 </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=2070"
                alt="Solar Panel 3D Preview"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
           </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 px-6 bg-zinc-950">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <FeatureCard
                icon={<Globe className="w-8 h-8 text-blue-400" />}
                title="Satellite Integration"
                description="Import rooftops directly from high-resolution satellite imagery with sub-meter accuracy."
               />
               <FeatureCard
                icon={<Zap className="w-8 h-8 text-yellow-400" />}
                title="AI Auto Layout"
                description="Our neural network automatically optimizes panel placement, avoiding obstacles and shading."
               />
               <FeatureCard
                icon={<Shield className="w-8 h-8 text-green-400" />}
                title="Shadow Analysis"
                description="Simulate real-time sun paths and seasonal shading to guarantee production estimates."
               />
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-40 px-6 relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Ready to transform your <br /> solar workflow?</h2>
          <p className="text-gray-400 text-lg">Join 500+ solar installers using our AI to close more deals.</p>
          <button
            onClick={() => navigate('/signup')}
            className="bg-white text-black px-12 py-5 rounded-2xl text-xl font-black hover:bg-gray-200 transition-all active:scale-95"
          >
            Create Your First Project
          </button>
        </div>
      </section>

      <footer className="py-20 border-t border-white/5 text-center text-gray-600 text-sm">
        <p>&copy; 2024 SolarDesigner 3D. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-3xl bg-black border border-white/5 hover:border-blue-500/30 transition-all group">
       <div className="mb-6 group-hover:scale-110 transition-transform">{icon}</div>
       <h3 className="text-2xl font-bold mb-4">{title}</h3>
       <p className="text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}
