import React, { useState } from 'react';
import { Image, Code, AtSign, Send } from 'lucide-react';
import '../styles/CreatePost.css';

const CreatePost: React.FC = () => {
  const [postContent, setPostContent] = useState('');

  const handlePost = () => {
    if (postContent.trim()) {
      console.log('Posting:', postContent);
      setPostContent('');
    }
  };

  return (
    <div className="create-post-card">
      <div className="create-post-container">
        <img 
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" 
          alt="Me" 
          className="avatar" 
        />
        <div className="create-post-content">
          <textarea
            className="post-textarea"
            rows={3}
            placeholder="What's on your mind? Share code, ask questions, or discuss tech..."
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
          />
          
          <div className="post-actions">
            <div className="action-buttons">
              <button className="action-btn action-btn-image" title="Add Image">
                <Image size={18} />
              </button>
              <button className="action-btn action-btn-code" title="Add Code">
                <Code size={18} />
              </button>
              <button className="action-btn action-btn-mention" title="Mention User">
                <AtSign size={18} />
              </button>
            </div>
            
            <button 
              className="post-btn"
              onClick={handlePost}
              disabled={!postContent.trim()}
            >
              <span>Post</span>
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;