import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  LayoutGrid,
  Clock,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  MapPin,
  Zap,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { label: 'Active Projects', value: '12', icon: <LayoutGrid className="w-5 h-5" />, color: 'text-blue-500' },
    { label: 'Pending Proposals', value: '5', icon: <Clock className="w-5 h-5" />, color: 'text-yellow-500' },
    { label: 'Approved Installs', value: '28', icon: <CheckCircle className="w-5 h-5" />, color: 'text-green-500' },
    { label: 'Total Capacity', value: '154 kW', icon: <Zap className="w-5 h-5" />, color: 'text-purple-500' },
  ];

  const recentProjects = [
    { id: '1', name: 'Westside Heights', address: '452 Oak Dr, San Jose', status: 'Draft', date: '2 hours ago' },
    { id: '2', name: 'Rivera Industrial', address: '1200 Commercial Way', status: 'Pending', date: 'Yesterday' },
    { id: '3', name: 'Greenwood Estate', address: '88 Maple St, Portland', status: 'Approved', date: 'Oct 12' },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, {user?.email?.split('@')[0]}</p>
          </div>
          <button
            onClick={() => navigate('/designer')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-blue-500/25"
          >
            <Plus className="w-5 h-5" />
            New Design
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-zinc-900/50 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <div className={`${stat.color} mb-4 p-2 bg-white/5 w-fit rounded-lg`}>
                {stat.icon}
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Projects */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Recent Projects</h2>
              <button className="text-blue-500 text-sm font-medium flex items-center gap-1 hover:underline">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="bg-zinc-900/50 border border-white/5 p-4 rounded-xl flex items-center justify-between hover:border-white/20 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <h3 className="font-bold group-hover:text-blue-400 transition-colors">{project.name}</h3>
                      <p className="text-xs text-gray-500">{project.address}</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-6">
                    <div>
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                        project.status === 'Approved' ? 'bg-green-500/20 text-green-500' :
                        project.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' :
                        'bg-blue-500/20 text-blue-500'
                      }`}>
                        {project.status}
                      </span>
                      <p className="text-[10px] text-gray-600 mt-1">{project.date}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Analytics */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Market Trends</h2>
            <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/20 p-6 rounded-2xl relative overflow-hidden">
               <div className="relative z-10">
                  <div className="flex items-center gap-2 text-blue-400 mb-2">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase">Industry Report</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">Solar growth is up 18% this quarter</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    Residential installations are reaching record highs due to new federal incentives.
                  </p>
                  <button className="bg-white text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors">
                    Read Analysis
                  </button>
               </div>
               <div className="absolute -right-4 -bottom-4 opacity-10">
                  <Zap className="w-32 h-32 text-blue-500" />
               </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 p-6 rounded-2xl">
               <h3 className="text-sm font-bold mb-4 uppercase tracking-widest text-gray-500">Quick Tips</h3>
               <ul className="space-y-3">
                  <li className="text-xs flex gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1 shrink-0" />
                    <span>Always check for local height restrictions before placing tall obstacles.</span>
                  </li>
                  <li className="text-xs flex gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1 shrink-0" />
                    <span>Sloped roofs perform best with a 30° tilt in northern latitudes.</span>
                  </li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
