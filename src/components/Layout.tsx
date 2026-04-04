import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showSidebar = false }) => {
  const { user } = useAuth();
  const displaySidebar = showSidebar && user;

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <div className="flex pt-16">
        {displaySidebar && <Sidebar />}
        <main className={cn(
          "flex-1 transition-all duration-300",
          displaySidebar ? "lg:ml-64" : ""
        )}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
