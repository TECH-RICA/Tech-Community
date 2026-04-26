import React, { useState } from 'react';
import { ThumbsUp, CheckCircle2, Flag, MoreVertical } from 'lucide-react';
import '../styles/Q&A.css';

interface Answer {
  id: string;
  author: { name: string; avatar: string; reputation: string };
  content: string;
  votes: number;
  isAccepted: boolean;
  timestamp: string;
}

interface AnswerSectionProps {
  questionId: string;
}

const AnswerSection: React.FC<AnswerSectionProps> = ({ questionId }) => {
  const [answers, setAnswers] = useState<Answer[]>([
    {
      id: '1',
      author: { 
        name: 'Sarah Johnson', 
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        reputation: '15.2k reputation'
      },
      content: 'You can optimize React re-renders using useMemo and useCallback hooks. The key is to memoize expensive computations and prevent unnecessary re-renders of child components. Here\'s an example:\n\n```jsx\nconst memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);\nconst memoizedCallback = useCallback(() => doSomething(a, b), [a, b]);\n```\n\nAlso consider using React.memo for functional components and PureComponent for class components.',
      votes: 42,
      isAccepted: true,
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      author: { 
        name: 'Michael Chen', 
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
        reputation: '8.7k reputation'
      },
      content: 'Another approach is to use proper state management. Consider splitting your state into smaller pieces and lifting state up only when necessary. You can also use useReducer for complex state logic.',
      votes: 23,
      isAccepted: false,
      timestamp: '5 hours ago'
    }
  ]);

  const [newAnswer, setNewAnswer] = useState('');
  const [upvotedAnswers, setUpvotedAnswers] = useState<Set<string>>(new Set());

  const handleUpvote = (answerId: string) => {
    setAnswers(prev => prev.map(answer => {
      if (answer.id === answerId) {
        const voteChange = upvotedAnswers.has(answerId) ? -1 : 1;
        return { ...answer, votes: answer.votes + voteChange };
      }
      return answer;
    }));
    
    const newUpvoted = new Set(upvotedAnswers);
    if (newUpvoted.has(answerId)) {
      newUpvoted.delete(answerId);
    } else {
      newUpvoted.add(answerId);
    }
    setUpvotedAnswers(newUpvoted);
  };

  const handleSubmitAnswer = () => {
    if (!newAnswer.trim()) return;
    
    const answer: Answer = {
      id: Date.now().toString(),
      author: {
        name: 'Current User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser',
        reputation: 'New Member'
      },
      content: newAnswer,
      votes: 0,
      isAccepted: false,
      timestamp: 'Just now'
    };
    
    setAnswers([...answers, answer]);
    setNewAnswer('');
  };

  const acceptAnswer = (answerId: string) => {
    setAnswers(prev => prev.map(answer => ({
      ...answer,
      isAccepted: answer.id === answerId
    })));
  };

  return (
    <div className="answer-section">
      <div className="answers-header">
        <h3 className="answers-title">{answers.length} Answers</h3>
        <div className="sort-buttons">
          <button className="sort-btn active">Highest votes</button>
          <button className="sort-btn">Newest</button>
          <button className="sort-btn">Oldest</button>
        </div>
      </div>

      <div className="answers-list">
        {answers.map((answer) => (
          <div key={answer.id} className={`answer-card ${answer.isAccepted ? 'accepted' : ''}`}>
            <div className="answer-left">
              <button 
                className={`vote-btn ${upvotedAnswers.has(answer.id) ? 'voted' : ''}`}
                onClick={() => handleUpvote(answer.id)}
              >
                <ThumbsUp size={18} />
              </button>
              <span className="vote-count">{answer.votes}</span>
            </div>

            <div className="answer-content">
              {answer.isAccepted && (
                <div className="accepted-badge">
                  <CheckCircle2 size={16} />
                  <span>Accepted Answer</span>
                </div>
              )}
              
              <p className="answer-text">{answer.content}</p>
              
              <div className="answer-footer">
                <div className="answer-meta">
                  <img src={answer.author.avatar} alt={answer.author.name} className="answer-avatar" />
                  <div className="author-details">
                    <div className="answer-author">{answer.author.name}</div>
                    <div className="answer-reputation">{answer.author.reputation}</div>
                  </div>
                  <div className="answer-time">{answer.timestamp}</div>
                </div>
                
                <div className="answer-actions">
                  <button className="answer-action-btn">
                    <Flag size={14} />
                    <span>Report</span>
                  </button>
                  {!answer.isAccepted && (
                    <button 
                      className="answer-action-btn accept-btn"
                      onClick={() => acceptAnswer(answer.id)}
                    >
                      <CheckCircle2 size={14} />
                      <span>Accept Answer</span>
                    </button>
                  )}
                  <button className="answer-action-btn">
                    <MoreVertical size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Your Answer */}
      <div className="your-answer">
        <h3 className="your-answer-title">Your Answer</h3>
        <textarea
          className="answer-textarea"
          rows={6}
          placeholder="Write your answer here... You can include code snippets, examples, and detailed explanations."
          value={newAnswer}
          onChange={(e) => setNewAnswer(e.target.value)}
        />
        <button 
          className="submit-answer-btn"
          onClick={handleSubmitAnswer}
          disabled={!newAnswer.trim()}
        >
          Post Your Answer
        </button>
      </div>
    </div>
  );
};

export default AnswerSection;