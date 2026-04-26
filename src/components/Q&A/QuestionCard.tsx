import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import '../styles/Q&A.css';

interface QuestionCardProps {
  question: {
    id: string;
    title: string;
    snippet: string;
    author: { name: string; avatar: string };
    votes: number;
    answers: number;
    views: number;
    tags: string[];
    isAnswered: boolean;
    timestamp: string;
  };
  onClick: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onClick }) => {
  return (
    <div className="question-card" onClick={onClick}>
      <div className="question-card-inner">
        {/* Stats Block */}
        <div className="question-stats">
          <div className="stat-item">
            <div className="stat-value">{question.votes}</div>
            <div className="stat-label">Votes</div>
          </div>
          
          <div className={`stat-answers ${question.isAnswered ? 'answered' : ''}`}>
            <div className="stat-value">{question.answers}</div>
            <div className="stat-label">Answers</div>
          </div>
          
          <div className="stat-views">
            <div className="stat-label">{question.views} views</div>
          </div>
        </div>

        {/* Content Block */}
        <div className="question-content">
          <div className="question-header">
            <h3 className="question-title">{question.title}</h3>
            {question.isAnswered && <CheckCircle2 size={18} className="answered-icon" />}
          </div>
          
          <p className="question-snippet">{question.snippet}</p>
          
          <div className="question-tags">
            {question.tags.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
          
          <div className="question-meta">
            <img 
              src={question.author.avatar} 
              alt={question.author.name} 
              className="author-avatar" 
            />
            <span className="author-name">{question.author.name}</span>
            <span className="timestamp">• asked {question.timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;