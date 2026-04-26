import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Code } from 'lucide-react';
import { type Post } from '../../types';
import '../styles/PostCard.css';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likes);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <img src={post.user.avatar} alt={post.user.name} className="post-avatar" />
        <div className="post-user-info">
          <div className="post-user-name">{post.user.name}</div>
          <div className="post-timestamp">
            {new Date(post.timestamp).toLocaleDateString()} at{' '}
            {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>

      <div className="post-body">
        <p className="post-content">{post.content}</p>
        
        {post.codeSnippet && (
          <div className="code-block">
            <div className="code-header">
              <Code size={14} />
              <span className="code-label">CODE SNIPPET</span>
            </div>
            <pre className="code-pre">
              <code className="code-content">{post.codeSnippet}</code>
            </pre>
          </div>
        )}
        
        {post.image && (
          <img src={post.image} alt="Post content" className="post-image" />
        )}
      </div>

      <div className="post-actions">
        <button 
          className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
          <span>{likesCount}</span>
        </button>
        
        <button className="action-btn comment-btn">
          <MessageCircle size={18} />
          <span>{post.comments}</span>
        </button>
        
        <button className="action-btn share-btn">
          <Share2 size={18} />
          <span>{post.shares}</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;