
import React from 'react';
import { Search, Bell, Mail, Menu, User, CheckCircle2, FlaskConical } from 'lucide-react';

interface HeaderProps {
  user: {
    name: string;
    avatar: string;
    type: 'ORGANIZATION' | 'STUDENT';
    location?: string;
    industry?: string;
    headline?: string;
  };
  onSwitchRole: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onSwitchRole }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left: Branding */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="bg-slate-900 p-2 rounded-lg">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tighter">CRAFT LAB</span>
          </div>
          
          <div className="h-8 w-px bg-slate-200" />

          <div className="flex items-center space-x-3">
            <img src={user.avatar} alt="Logo" className="w-10 h-10 rounded-lg object-cover border border-slate-100 shadow-sm" />
            <div className="hidden md:block">
              <div className="flex items-center space-x-1">
                <h1 className="font-bold text-slate-900 leading-none">{user.name}</h1>
                {user.type === 'ORGANIZATION' && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
              </div>
              <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">
                {user.type === 'ORGANIZATION' ? `${user.industry}` : user.headline}
              </p>
            </div>
          </div>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-xl px-8 hidden sm:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder={`Search ${user.type === 'ORGANIZATION' ? 'talent, posts, opportunities...' : 'posts, orgs, opportunities...'}`}
              className="w-full bg-slate-100 border border-transparent focus:border-blue-500 focus:bg-white rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <div className="flex items-center border-r border-slate-200 pr-4 space-x-1">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full relative transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Mail className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={onSwitchRole}
              className="hidden lg:block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors"
            >
              Switch Role
            </button>
            <button className="flex items-center space-x-2 p-1 hover:bg-slate-50 rounded-lg transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                <User className="w-5 h-5 text-slate-500" />
              </div>
              <Menu className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
