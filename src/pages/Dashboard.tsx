import React, { useState } from 'react';
import type { Post, Question } from '../types';
import PostCard from '../components/Feed/PostCard';
import CreatePost from '../components/Feed/CreatePost';
import { MessageSquare, TrendingUp } from 'lucide-react';
import './styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const [posts] = useState<Post[]>([
    {
      id: '1',
      userId: '1',
      user: {
        id: '1',
        name: 'Sarah Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        email: 'sarah@example.com',
        title: 'Senior Frontend Developer',
        isOnline: true,
      },
      content: 'Just launched my new React component library! 🚀 Check it out and let me know what you think.',
      codeSnippet: `const Button = ({ children, variant }) => {\n  return (\n    <button className={\`btn btn-\${variant}\`}>\n      {children}\n    </button>\n  );\n};`,
      likes: 42,
      comments: 12,
      shares: 5,
      timestamp: new Date(),
      isLiked: false,
    },
    {
      id: '2',
      userId: '2',
      user: {
        id: '2',
        name: 'Michael Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
        email: 'michael@example.com',
        title: 'Backend Engineer',
        isOnline: false,
      },
      content: 'Solved a challenging algorithm problem today! Here\'s my approach to optimizing the binary search tree.',
      codeSnippet: `function optimizedBST(node, target) {\n  if (!node) return null;\n  if (node.val === target) return node;\n  \n  return target < node.val \n    ? optimizedBST(node.left, target)\n    : optimizedBST(node.right, target);\n}`,
      likes: 28,
      comments: 8,
      shares: 3,
      timestamp: new Date(Date.now() - 3600000),
      isLiked: true,
    },
  ]);

  const topQuestions: Question[] = [
    {
      id: '1',
      title: 'How to optimize React re-renders with useMemo?',
      content: '',
      tags: ['react', 'performance'],
      author: posts[0].user,
      votes: 15,
      answers: 8,
      views: 245,
      timestamp: new Date(),
    },
    {
      id: '2',
      title: 'Best practices for TypeScript in large projects?',
      content: '',
      tags: ['typescript', 'architecture'],
      author: posts[1].user,
      votes: 12,
      answers: 5,
      views: 189,
      timestamp: new Date(),
    },
  ];

  const recommendations = [
    { name: 'Emma Watson', skills: 'React, Node.js', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
    { name: 'David Kim', skills: 'Python, AI/ML', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
    { name: 'Lisa Chen', skills: 'UI/UX, Figma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-main">
        <div className="post-creation">
        <CreatePost />
        </div>
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      <div className="dashboard-sidebar">
        {/* Top Questions Widget */}
        <div className="widget-card">
          <div className="widget-header">
            <MessageSquare className="widget-icon widget-icon-violet" />
            <h3 className="widget-title">Top Questions</h3>
          </div>
          <div className="questions-list">
            {topQuestions.map((question) => (
              <div key={question.id} className="question-item">
                <div className="question-title">
                  {question.title}
                </div>
                <div className="question-stats">
                  <span>{question.answers} answers</span>
                  <span>•</span>
                  <span>{question.views} views</span>
                </div>
              </div>
            ))}
          </div>
          <button className="widget-button">
            View All Questions
          </button>
        </div>

        {/* Recommended to Follow Widget */}
        <div className="widget-card">
          <div className="widget-header">
            <TrendingUp className="widget-icon widget-icon-green" />
            <h3 className="widget-title">Recommended</h3>
          </div>
          <div className="recommendations-list">
            {recommendations.map((rec, index) => (
              <div key={index} className="recommendation-item">
                <img src={rec.avatar} alt={rec.name} className="recommendation-avatar" />
                <div className="recommendation-info">
                  <div className="recommendation-name">{rec.name}</div>
                  <div className="recommendation-skills">{rec.skills}</div>
                </div>
                <button className="follow-btn">Follow</button>
              </div>
            ))}
          </div>
        </div>

        {/* Tech News Widget */}
        <div className="news-widget">
          <h3 className="news-widget-title">Tech News</h3>
          <div className="news-list">
            <div className="news-item">
              <div className="news-title">React 19 Beta Released</div>
              <div className="news-time">2 hours ago</div>
            </div>
            <div className="news-item">
              <div className="news-title">TypeScript 5.5 New Features</div>
              <div className="news-time">1 day ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;