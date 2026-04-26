import React, { useState } from 'react';
import { Search, Send, Image, Paperclip, MoreVertical, Phone, Video, Info, Hash } from 'lucide-react';

const MessagesPage: React.FC = () => {
  const conversations = [
    {
      id: '1',
      user: { name: 'Sarah Johnson', avatar: 'Sarah', status: 'online', role: 'Fullstack' },
      lastMessage: "The new API endpoints are ready for testing! Let me know if you run into any issues.",
      time: '2m ago',
      unread: 2
    },
    {
      id: '2',
      user: { name: 'Michael Chen', avatar: 'Michael', status: 'offline', role: 'Backend' },
      lastMessage: "I've optimized the database queries. Performance should be better now.",
      time: '1h ago',
      unread: 0
    },
    {
      id: '3',
      user: { name: 'Project: AI Chatbot', avatar: 'Chatbot', status: 'group', role: 'Team' },
      lastMessage: "Elena: @Alex can you review the latest UI mockups in Figma?",
      time: '3h ago',
      unread: 5
    }
  ];

  const messages = [
    { id: 1, sender: 'Sarah', content: "Hey Alex! How's the frontend progress going?", time: '10:30 AM', isMe: false },
    { id: 2, sender: 'Me', content: "Going well! Just finished the navigation system and the social feed components.", time: '10:32 AM', isMe: true },
    { id: 3, sender: 'Me', content: "I'm about to start on the messaging interface actually.", time: '10:32 AM', isMe: true },
    { id: 4, sender: 'Sarah', content: "Awesome! The new API endpoints are ready for testing! Let me know if you run into any issues.", time: '10:35 AM', isMe: false },
  ];

  const [activeTab, setActiveTab] = useState('direct');

  return (
    <div className="h-[calc(100vh-160px)] -m-8 flex overflow-hidden bg-white border-t border-slate-200">
      {/* Conversation List */}
      <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50/50">
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-black text-primary m-0">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-accent-cyan/20 transition-all"
            />
          </div>
          <div className="flex bg-slate-200/50 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('direct')}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === 'direct' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'
              }`}
            >
              Direct
            </button>
            <button 
              onClick={() => setActiveTab('groups')}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === 'groups' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'
              }`}
            >
              Groups
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <div 
              key={conv.id} 
              className={`px-6 py-4 flex gap-3 cursor-pointer transition-all hover:bg-white border-l-4 ${
                conv.id === '1' ? 'bg-white border-accent-cyan' : 'border-transparent'
              }`}
            >
              <div className="relative shrink-0">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conv.user.avatar}`} 
                  alt={conv.user.name} 
                  className="w-12 h-12 rounded-2xl bg-slate-100"
                />
                {conv.user.status === 'online' && (
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                )}
                {conv.user.status === 'group' && (
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-accent-violet border-2 border-white rounded-lg flex items-center justify-center">
                    <Hash size={8} className="text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="text-sm font-bold text-primary truncate">{conv.user.name}</h4>
                  <span className="text-[10px] text-slate-400 font-medium">{conv.time}</span>
                </div>
                <p className={`text-xs truncate ${conv.unread > 0 ? 'font-bold text-text-primary' : 'text-text-secondary'}`}>
                  {conv.lastMessage}
                </p>
              </div>
              {conv.unread > 0 && (
                <div className="shrink-0 flex items-center">
                  <div className="bg-accent-cyan text-primary text-[10px] font-black w-5 h-5 rounded-lg flex items-center justify-center">
                    {conv.unread}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="h-20 px-8 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" className="w-10 h-10 rounded-xl" alt="Sarah" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="text-sm font-black text-primary m-0">Sarah Johnson</h3>
              <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Online Now</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-all">
              <Phone size={18} />
            </button>
            <button className="p-2.5 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-all">
              <Video size={18} />
            </button>
            <div className="w-px h-6 bg-slate-100 mx-2"></div>
            <button className="p-2.5 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-all">
              <Info size={18} />
            </button>
            <button className="p-2.5 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-all">
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
          <div className="flex justify-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] bg-slate-100 px-4 py-1.5 rounded-full">Today</span>
          </div>

          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[70%] ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                {!msg.isMe && (
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.sender}`} 
                    className="w-8 h-8 rounded-lg shrink-0 self-end mb-1" 
                    alt={msg.sender} 
                  />
                )}
                <div className="space-y-1">
                  <div className={`px-5 py-3 rounded-2xl shadow-sm ${
                    msg.isMe 
                      ? 'bg-primary text-white rounded-br-none' 
                      : 'bg-white text-text-primary border border-slate-100 rounded-bl-none'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                  <div className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest ${msg.isMe ? 'text-right' : 'text-left'}`}>
                    {msg.time}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-6 border-t border-slate-100 bg-white">
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-2 pl-4 focus-within:ring-2 focus-within:ring-accent-cyan/20 focus-within:border-accent-cyan transition-all">
            <button className="text-slate-400 hover:text-accent-cyan transition-colors">
              <Paperclip size={18} />
            </button>
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="flex-1 bg-transparent border-none text-sm focus:ring-0 placeholder:text-slate-400"
            />
            <div className="flex items-center gap-1 pr-1">
              <button className="p-2 text-slate-400 hover:text-accent-violet transition-colors">
                <Image size={18} />
              </button>
              <button className="bg-accent-cyan text-primary p-2.5 rounded-xl hover:bg-cyan-400 transition-all shadow-lg shadow-accent-cyan/20 active:scale-95">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
