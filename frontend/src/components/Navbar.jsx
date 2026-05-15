import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Briefcase, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-950/50 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-600">
              <Zap className="text-white" size={24} fill="currentColor" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">SmartApply</span>
          </Link>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                {user?.full_name?.charAt(0)}
              </div>
              <span className="text-sm font-medium text-slate-300">{user?.full_name}</span>
            </div>

            <button 
              onClick={logout}
              className="p-2.5 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all flex items-center gap-2"
              title="Logout"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
