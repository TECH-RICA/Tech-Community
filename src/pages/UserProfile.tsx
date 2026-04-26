import { MapPin, Calendar, Briefcase, Star, GitBranch, Globe, MessageCircle, UserPlus } from 'lucide-react';

const UserProfile: React.FC = () => {
  const user = {
    name: 'Alex Morgan',
    username: 'alex_dev',
    title: 'Senior Full Stack Developer',
    location: 'San Francisco, CA',
    website: 'alexmorgan.dev',
    joined: 'January 2024',
    bio: 'Building the future of the web with React, Node, and TypeScript. Open source enthusiast and community builder.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Tailwind CSS', 'Docker', 'GraphQL'],
    stats: {
      reputation: 2450,
      projects: 12,
      answers: 84,
      followers: 430
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Profile Header */}
      <div className="card p-0 overflow-hidden border-none shadow-xl">
        <div className="h-48 w-full bg-slate-800 relative">
          <img src={user.banner} alt="Banner" className="w-full h-full object-cover opacity-60" />
        </div>
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end -mt-12 mb-6">
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-32 h-32 rounded-3xl border-4 border-white bg-slate-100 shadow-lg"
              />
              <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
            </div>
            <div className="flex gap-3">
              <button className="btn btn-ghost border border-slate-200 flex items-center gap-2">
                <MessageCircle size={18} />
                <span>Message</span>
              </button>
              <button className="btn btn-cyan flex items-center gap-2 shadow-lg shadow-accent-cyan/20">
                <UserPlus size={18} />
                <span>Follow</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-black text-primary m-0">{user.name}</h1>
              <p className="text-text-secondary font-medium italic">@{user.username}</p>
            </div>

            <div className="flex flex-wrap gap-y-2 gap-x-6 text-sm text-text-secondary">
              <div className="flex items-center gap-1.5">
                <Briefcase size={16} className="text-slate-400" />
                <span>{user.title}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={16} className="text-slate-400" />
                <span>{user.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe size={16} className="text-slate-400" />
                <a href={`https://${user.website}`} className="text-accent-cyan hover:underline">{user.website}</a>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={16} className="text-slate-400" />
                <span>Joined {user.joined}</span>
              </div>
            </div>

            <p className="max-w-2xl text-text-primary leading-relaxed">
              {user.bio}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats Card */}
          <div className="card grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xl font-black text-primary">{user.stats.reputation}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reputation</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xl font-black text-primary">{user.stats.projects}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Projects</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xl font-black text-primary">{user.stats.answers}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Answers</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xl font-black text-primary">{user.stats.followers}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Followers</div>
            </div>
          </div>

          {/* Skills Card */}
          <div className="card space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Skills & Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill) => (
                <span key={skill} className="pill pill-slate text-[11px] font-bold">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="flex gap-8 border-b border-slate-200 px-2">
            {['Overview', 'Projects', 'Posts', 'Q&A'].map((tab, i) => (
              <button 
                key={tab}
                className={`pb-4 text-sm font-bold transition-all relative ${
                  i === 0 ? 'text-accent-cyan' : 'text-text-secondary hover:text-primary'
                }`}
              >
                {tab}
                {i === 0 && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan rounded-full"></div>}
              </button>
            ))}
          </div>

          {/* Pinned Projects */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-primary">Pinned Projects</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="card group hover:border-accent-cyan transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-primary group-hover:text-accent-cyan transition-colors">AI Content Generator</h4>
                  <div className="flex gap-2">
                    <GitBranch size={16} className="text-slate-400 hover:text-primary" />
                    <Star size={16} className="text-slate-400 hover:text-yellow-500" />
                  </div>
                </div>
                <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                  A full-stack application using OpenAI GPT-4 to generate SEO-friendly blog posts and social media content.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-600">React</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-600">OpenAI</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium">Updated 2 days ago</div>
                </div>
              </div>

              <div className="card group hover:border-accent-violet transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-primary group-hover:text-accent-violet transition-colors">TechSphere UI Kit</h4>
                  <div className="flex gap-2">
                    <GitBranch size={16} className="text-slate-400 hover:text-primary" />
                    <Star size={16} className="text-slate-400 hover:text-yellow-500" />
                  </div>
                </div>
                <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                  Modern component library designed for developer-focused community platforms. Built with Tailwind CSS.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-600">Tailwind</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-600">TypeScript</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium">Updated 1 week ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
