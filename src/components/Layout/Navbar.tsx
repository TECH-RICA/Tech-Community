import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, MessageSquare, Search, ChevronDown, Code } from 'lucide-react';

const Navbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState('all');

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-primary text-white z-50 px-6">
      <div className="h-full max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-accent-cyan p-1.5 rounded-lg">
            <Code size={24} className="text-primary" strokeWidth={3} />
          </div>
          <span className="text-xl font-black tracking-tight hidden md:block">TechSphere</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl hidden md:block">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-accent-cyan transition-colors">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search users, projects, questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 border-none rounded-xl py-2 pl-10 pr-32 text-sm focus:ring-2 focus:ring-accent-cyan/50 transition-all placeholder:text-slate-500"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-1">
              <select 
                className="bg-slate-700 text-[10px] font-bold uppercase tracking-wider rounded-lg px-2 py-1 outline-none border-none cursor-pointer hover:bg-slate-600 transition-colors"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="users">Users</option>
                <option value="projects">Projects</option>
                <option value="questions">Questions</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <button className="relative p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-primary">3</span>
          </button>
          <Link to="/messages" className="relative p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all">
            <MessageSquare size={20} />
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-accent-cyan text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-primary text-primary">5</span>
          </Link>
          <div className="flex items-center gap-3 pl-2 border-l border-slate-800 cursor-pointer group">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" 
              alt="User avatar" 
              className="w-8 h-8 rounded-full bg-slate-700 ring-2 ring-transparent group-hover:ring-accent-cyan transition-all"
            />
            <div className="hidden lg:block">
              <div className="text-xs font-bold leading-none">Alex Morgan</div>
              <div className="text-[10px] text-slate-400 mt-1">@alex_dev</div>
            </div>
            <ChevronDown size={14} className="text-slate-500" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;