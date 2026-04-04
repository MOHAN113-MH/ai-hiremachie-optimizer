import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, BarChart3, Settings, CreditCard, PlusCircle, PenTool, BookOpen, Layout } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: PlusCircle, label: 'Analyze Resume', path: '/analyze' },
    { icon: PenTool, label: 'Resume Builder', path: '/builder' },
    { icon: Layout, label: 'Resume Templates', path: '/templates' },
    { icon: BookOpen, label: 'Resume Guide', path: '/guide' },
    { icon: FileText, label: 'My Resumes', path: '/resumes' },
    { icon: BarChart3, label: 'Analysis Results', path: '/results' },
    { icon: CreditCard, label: 'Subscription', path: '/pricing' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-100 h-[calc(100vh-64px)] fixed left-0 top-16 overflow-y-auto hidden lg:block">
      <div className="p-6 flex flex-col h-full">
        <div className="space-y-2 flex-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative",
                  isActive 
                    ? "bg-blue-600 text-white font-black shadow-xl shadow-blue-200 scale-[1.02]" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-colors duration-300",
                  isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900"
                )} />
                <span className="text-sm tracking-tight">{item.label}</span>
                {isActive && (
                  <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
