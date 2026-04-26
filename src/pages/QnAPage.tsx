import React, { useState } from 'react';
import { Search, Plus, Filter, Star } from 'lucide-react';
import QuestionCard from '../components/Q&A/QuestionCard';
import QuestionDetail from '../components/Q&A/QuestionDetail';
import './styles/Q&APage.css';

const QnAPage: React.FC = () => {
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Newest');

  const questions = [
    {
      id: '1',
      title: 'How to optimize React re-renders with useMemo?',
      snippet: 'I am building a large dashboard and noticing performance lag when the parent state updates...',
      content: 'I am building a large dashboard and noticing performance lag when the parent state updates constantly. What are the best practices for using useMemo and useCallback? Can you provide a comprehensive example with explanation?',
      author: { name: 'Sarah J.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', reputation: '12.5k reputation' },
      votes: 15,
      answers: 8,
      views: 245,
      tags: ['react', 'performance', 'frontend'],
      isAnswered: true,
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      title: 'Best practices for TypeScript in large projects?',
      snippet: 'We are migrating a large JS codebase to TS. What are the recommended patterns for global types?',
      content: 'We are migrating a large JavaScript codebase to TypeScript. What are the recommended patterns for managing global types, avoiding circular dependencies, and organizing declaration files?',
      author: { name: 'Michael C.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael', reputation: '8.7k reputation' },
      votes: 12,
      answers: 5,
      views: 189,
      tags: ['typescript', 'architecture', 'scaling'],
      isAnswered: false,
      timestamp: '5 hours ago'
    },
    {
      id: '3',
      title: 'PostgreSQL vs MongoDB for real-time chat app?',
      snippet: 'Starting a project that needs real-time messaging. Should I stick with a relational DB or go with NoSQL?',
      content: 'Starting a project that needs real-time messaging with frequent reads/writes and scalability requirements. Should I stick with PostgreSQL or go with MongoDB for better performance?',
      author: { name: 'David K.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', reputation: '5.2k reputation' },
      votes: 8,
      answers: 12,
      views: 412,
      tags: ['database', 'backend', 'real-time'],
      isAnswered: true,
      timestamp: '1 day ago'
    }
  ];

  const trendingTags = [
    { name: 'javascript', count: '1.2k' },
    { name: 'react', count: '850' },
    { name: 'nodejs', count: '640' },
    { name: 'python', count: '520' },
    { name: 'aws', count: '410' }
  ];

  const topContributors = [
    { name: 'Sarah J.', points: '2.5k', avatar: 'Sarah' },
    { name: 'Michael C.', points: '2.1k', avatar: 'Michael' },
    { name: 'Elena R.', points: '1.8k', avatar: 'Elena' }
  ];

  if (selectedQuestion) {
    return (
      <QuestionDetail 
        question={selectedQuestion} 
        onBack={() => setSelectedQuestion(null)} 
      />
    );
  }

  const filteredQuestions = questions.filter(q => 
    q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="qna-page">
      <div className="qna-header">
        <div className="header-content">
          <div>
            <h1 className="page-title">Community Q&A</h1>
            <p className="page-subtitle">Get help from the community or share your knowledge.</p>
          </div>
          <button className="ask-button">
            <Plus size={18} />
            <span>Ask a Question</span>
          </button>
        </div>
      </div>

      <div className="search-filters">
        <div className="search-container">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search questions by title or tags..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <button className="filter-button">
            <Filter size={14} />
            <span>Filter</span>
          </button>
          
          <div className="tab-group">
            {['Newest', 'Popular', 'Unsolved'].map((tab) => (
              <button 
                key={tab} 
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="qna-grid">
        <div className="questions-list">
          {filteredQuestions.map((q) => (
            <QuestionCard 
              key={q.id} 
              question={q} 
              onClick={() => setSelectedQuestion(q)}
            />
          ))}
        </div>

        <div className="sidebar">
          <div className="widget widget-tags">
            <h3 className="widget-title">Trending Tags</h3>
            <div className="tags-list">
              {trendingTags.map(tag => (
                <div key={tag.name} className="tag-item">
                  <span className="tag-name">#{tag.name}</span>
                  <span className="tag-count">{tag.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="widget widget-contributors">
            <div className="widget-header">
              <Star size={18} className="widget-icon" />
              <h3 className="widget-title">Top Contributors</h3>
            </div>
            <div className="contributors-list">
              {topContributors.map(user => (
                <div key={user.name} className="contributor-item">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`} 
                    alt={user.name} 
                    className="contributor-avatar" 
                  />
                  <div className="contributor-info">
                    <div className="contributor-name">{user.name}</div>
                    <div className="contributor-points">{user.points} points</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QnAPage;