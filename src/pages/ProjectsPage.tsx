import { Plus, GitBranch, Link as LinkIcon, Clock, Hash, ChevronRight } from 'lucide-react';

const ProjectsPage: React.FC = () => {
  const projects = [
    {
      id: '1',
      title: 'AI Chatbot Prototype',
      description: 'A real-time AI assistant using OpenAI and Socket.io for collaborative learning.',
      team: [
        { name: 'Sarah', avatar: 'Sarah', role: 'Fullstack' },
        { name: 'Alex', avatar: 'Alex', role: 'Frontend' },
        { name: 'Michael', avatar: 'Michael', role: 'Backend' }
      ],
      tech: ['React', 'Node.js', 'OpenAI', 'Socket.io'],
      status: 'In Progress',
      progress: 65,
      lastUpdate: '2 hours ago'
    },
    {
      id: '2',
      title: 'TechSphere UI Kit',
      description: 'Open source component library focused on accessibility and modern developer aesthetics.',
      team: [
        { name: 'Elena', avatar: 'Elena', role: 'Designer' },
        { name: 'Alex', avatar: 'Alex', role: 'Frontend' }
      ],
      tech: ['Tailwind', 'TypeScript', 'Storybook'],
      status: 'Maintenance',
      progress: 100,
      lastUpdate: '1 day ago'
    },
    {
      id: '3',
      title: 'Cloud Dashboard',
      description: 'Unified interface for monitoring multi-cloud infrastructure and spending metrics.',
      team: [
        { name: 'David', avatar: 'David', role: 'DevOps' },
        { name: 'Sarah', avatar: 'Sarah', role: 'Fullstack' }
      ],
      tech: ['Next.js', 'AWS', 'Terraform', 'Chart.js'],
      status: 'Planning',
      progress: 15,
      lastUpdate: '3 days ago'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-primary text-white p-8 rounded-3xl overflow-hidden relative shadow-2xl">
        <div className="relative z-10">
          <h1 className="text-3xl font-black m-0 mb-2">Project Collaboration</h1>
          <p className="text-slate-400 max-w-md">Find teammates, build projects, and showcase your work to the community.</p>
        </div>
        <div className="flex gap-3 relative z-10">
          <button className="btn bg-white text-primary hover:bg-slate-100 flex items-center gap-2">
            <Plus size={18} />
            <span>New Project</span>
          </button>
        </div>
        {/* Abstract background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent-violet/10 rounded-full mr-20 -mb-20 blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project.id} className="card flex flex-col hover:border-accent-cyan/50 transition-all group cursor-pointer shadow-sm hover:shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-50 rounded-xl">
                <Hash className="text-accent-cyan" size={24} />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg ${
                project.status === 'In Progress' ? 'bg-cyan-50 text-cyan-600' :
                project.status === 'Maintenance' ? 'bg-green-50 text-green-600' :
                'bg-slate-100 text-slate-500'
              }`}>
                {project.status}
              </span>
            </div>

            <div className="flex-1 space-y-3">
              <h3 className="text-lg font-black text-primary group-hover:text-accent-cyan transition-colors truncate">
                {project.title}
              </h3>
              <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] font-bold px-2 py-0.5 bg-slate-50 rounded text-slate-500 border border-slate-100">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {project.team.map((m, i) => (
                    <img 
                      key={i} 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${m.avatar}`} 
                      alt={m.name} 
                      className="w-7 h-7 rounded-full border-2 border-white bg-slate-100"
                      title={`${m.name} (${m.role})`}
                    />
                  ))}
                  <button className="w-7 h-7 rounded-full border-2 border-white bg-slate-50 flex items-center justify-center text-slate-400 hover:text-accent-cyan transition-colors">
                    <Plus size={12} />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-slate-400">
                  <GitBranch size={16} className="hover:text-primary transition-colors" />
                  <LinkIcon size={16} className="hover:text-primary transition-colors" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <span>Development</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      project.status === 'In Progress' ? 'bg-accent-cyan' :
                      project.status === 'Maintenance' ? 'bg-green-500' :
                      'bg-slate-300'
                    }`}
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 italic">
                <div className="flex items-center gap-1">
                  <Clock size={10} />
                  <span>Updated {project.lastUpdate}</span>
                </div>
                <div className="flex items-center gap-0.5 text-accent-cyan font-bold not-italic group-hover:gap-1.5 transition-all">
                  <span>Dashboard</span>
                  <ChevronRight size={12} />
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Create Card Placeholder */}
        <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-4 hover:border-accent-cyan hover:bg-cyan-50/30 transition-all cursor-pointer group">
          <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-white group-hover:shadow-lg transition-all">
            <Plus className="text-slate-400 group-hover:text-accent-cyan transition-all" size={32} />
          </div>
          <div>
            <div className="font-bold text-primary">Start New Project</div>
            <p className="text-xs text-text-secondary mt-1">Get inspired and build something amazing.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
