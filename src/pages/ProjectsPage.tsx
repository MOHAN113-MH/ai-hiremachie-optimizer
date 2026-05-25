import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  MapPin,
  Search,
  Filter,
  MoreVertical,
  Calendar,
  Zap,
  ArrowUpRight
} from 'lucide-react';

export default function ProjectsPage() {
  const navigate = useNavigate();

  const projects = [
    {
      id: '1',
      name: 'Westside Heights',
      address: '452 Oak Dr, San Jose',
      status: 'In Design',
      capacity: '6.4 kWp',
      updatedAt: '2h ago',
      thumbnail: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400'
    },
    {
      id: '2',
      name: 'Rivera Industrial',
      address: '1200 Commercial Way',
      status: 'Pending Review',
      capacity: '142.5 kWp',
      updatedAt: 'Yesterday',
      thumbnail: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400'
    },
    {
      id: '3',
      name: 'Greenwood Estate',
      address: '88 Maple St, Portland',
      status: 'Approved',
      capacity: '12.2 kWp',
      updatedAt: '3 days ago',
      thumbnail: 'https://images.unsplash.com/photo-1559302391-745d7a46c3b6?w=400'
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
            <p className="text-gray-500 mt-1">Manage and track all your solar installations</p>
          </div>
          <button
            onClick={() => navigate('/designer')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-blue-500/25"
          >
            <Plus className="w-5 h-5" />
            Create Project
          </button>
        </header>

        <div className="flex items-center gap-4 mb-8">
           <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search projects by name or address..."
                className="w-full bg-zinc-900 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
           </div>
           <button className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-colors">
              <Filter className="w-4 h-4 text-gray-400" />
              Filter
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden group hover:border-white/20 transition-all">
              <div className="aspect-video relative overflow-hidden">
                 <img src={project.thumbnail} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold uppercase border border-white/10">
                    {project.status}
                 </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="text-lg font-bold group-hover:text-blue-400 transition-colors">{project.name}</h3>
                   <button className="text-gray-500 hover:text-white"><MoreVertical className="w-5 h-5" /></button>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-6">
                   <MapPin className="w-3.5 h-3.5" />
                   {project.address}
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-blue-500/10 rounded"><Zap className="w-4 h-4 text-blue-500" /></div>
                      <span className="text-sm font-bold">{project.capacity}</span>
                   </div>
                   <div className="flex items-center gap-1.5 text-gray-600 text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.updatedAt}
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
