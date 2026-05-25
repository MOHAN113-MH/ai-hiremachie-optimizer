import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Bell,
  Shield,
  LogOut,
  ChevronRight,
  CreditCard,
  Building
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const sections = [
    {
      title: 'Profile',
      items: [
        { label: 'Name', value: user?.displayName || 'Solar Installer', icon: <User className="w-4 h-4" /> },
        { label: 'Email', value: user?.email, icon: <Mail className="w-4 h-4" /> },
        { label: 'Company', value: 'EcoPower Solutions', icon: <Building className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Subscription',
      items: [
        { label: 'Current Plan', value: 'Pro Enterprise', icon: <CreditCard className="w-4 h-4" /> },
        { label: 'Next Billing', value: 'Nov 12, 2023', icon: <Clock className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Security',
      items: [
        { label: 'Password', value: '••••••••', icon: <Lock className="w-4 h-4" /> },
        { label: 'Two-Factor Auth', value: 'Disabled', icon: <Shield className="w-4 h-4" /> },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-gray-500 mt-1">Manage your account and preferences</p>
        </header>

        <div className="space-y-12">
          {sections.map((section, i) => (
            <div key={i} className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">{section.title}</h2>
              <div className="bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/5">
                {section.items.map((item, j) => (
                  <div key={j} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="text-gray-400 group-hover:text-blue-500 transition-colors">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                        <p className="text-sm font-medium">{item.value}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-700" />
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="pt-8 border-t border-white/10 flex justify-between items-center">
             <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-500 hover:text-red-400 font-semibold transition-colors"
             >
                <LogOut className="w-5 h-5" />
                Sign Out
             </button>
             <button className="bg-white text-black px-6 py-2 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                Save Changes
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Clock({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
