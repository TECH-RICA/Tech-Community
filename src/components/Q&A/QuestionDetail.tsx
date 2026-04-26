import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle, ThumbsUp, Bookmark, Share2 } from 'lucide-react';
import AnswerSection from './AnswerSection';
import '../styles/QuestionDetails.css';

interface QuestionDetailProps {
  question: {
    id: string;
    title: string;
    content: string;
    author: { name: string; avatar: string; reputation: string };
    votes: number;
    answers: number;
    views: number;
    tags: string[];
    isAnswered: boolean;
    timestamp: string;
  };
  onBack: () => void;
}

const QuestionDetail: React.FC<QuestionDetailProps> = ({ question, onBack }) => {
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [votesCount, setVotesCount] = useState(question.votes);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleUpvote = () => {
    if (isUpvoted) {
      setVotesCount(votesCount - 1);
    } else {
      setVotesCount(votesCount + 1);
    }
    setIsUpvoted(!isUpvoted);
  };

  return (
    <div className="question-detail">
      {/* Back Button */}
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        <span>Back to Questions</span>
      </button>

      {/* Question Header */}
      <div className="detail-header">
        <div className="detail-title-section">
          <h1 className="detail-title">{question.title}</h1>
          {question.isAnswered && (
            <div className="answered-badge">
              <CheckCircle2 size={16} />
              <span>Answered</span>
            </div>
          )}
        </div>
        
        <div className="detail-meta">
          <div className="meta-item">
            <MessageCircle size={16} />
            <span>{question.answers} answers</span>
          </div>
          <div className="meta-item">
            <span>{question.views} views</span>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="detail-content">
        <div className="voting-section">
          <button 
            className={`vote-button ${isUpvoted ? 'voted' : ''}`}
            onClick={handleUpvote}
          >
            <ThumbsUp size={20} />
          </button>
          <span className="vote-count">{votesCount}</span>
        </div>

        <div className="content-section">
          <p className="question-body">{question.content}</p>
          
          <div className="question-tags">
            {question.tags.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
          
          <div className="author-section">
            <img 
              src={question.author.avatar} 
              alt={question.author.name} 
              className="author-avatar-large" 
            />
            <div className="author-info">
              <div className="author-name-large">{question.author.name}</div>
              <div className="author-reputation">{question.author.reputation}</div>
            </div>
            <div className="action-buttons">
              <button 
                className={`action-icon ${isBookmarked ? 'bookmarked' : ''}`}
                onClick={() => setIsBookmarked(!isBookmarked)}
              >
                <Bookmark size={18} />
              </button>
              <button className="action-icon">
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Answer Section */}
      <AnswerSection questionId={question.id} />
    </div>
  );
};

export default QuestionDetail;