import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, FolderGit2, MessageSquare, User, Trophy, Hash } from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { path: '/', label: 'Home Feed', icon: Home },
    { path: '/qna', label: 'Q&A Explore', icon: Compass },
    { path: '/projects', label: 'Collaboration', icon: FolderGit2 },
    { path: '/messages', label: 'Messages', icon: MessageSquare },
    { path: '/profile', label: 'My Portfolio', icon: User },
  ];

  const myProjects = [
    { id: 1, name: 'AI Chatbot Prototype' },
    { id: 2, name: 'Cloud Dashboard' },
    { id: 3, name: 'Web3 Wallet' },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col p-6 overflow-y-auto">
      <nav className="space-y-1 mb-8">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">Main Menu</div>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-accent-cyan/10 text-accent-cyan font-bold' 
                  : 'text-text-secondary hover:bg-slate-50 hover:text-primary'
              }`
            }
          >
            <item.icon size={20} className="shrink-0 transition-transform group-hover:scale-110" />
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))}
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group text-text-secondary hover:bg-slate-50 hover:text-primary w-full text-left">
          <Trophy size={20} className="shrink-0 transition-transform group-hover:scale-110" />
          <span className="text-sm">Hackathons</span>
        </button>
      </nav>

      <div className="space-y-1 mb-8">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">My Projects</div>
        <div className="space-y-1">
          {myProjects.map((project) => (
            <button key={project.id} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-primary hover:bg-slate-50 transition-all w-full text-left truncate">
              <Hash size={14} className="text-slate-300" />
              <span className="truncate">{project.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" className="w-10 h-10 rounded-full" alt="Alex" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <div className="text-xs font-bold">Available for Hire</div>
              <div className="text-[10px] text-green-600 font-medium italic">Remote • Full-time</div>
            </div>
          </div>
          <button className="w-full py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:border-accent-cyan hover:text-accent-cyan transition-all">
            Update Status
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;