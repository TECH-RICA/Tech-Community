import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Mic, Minimize2, Maximize2, Zap, Code, HelpCircle, Sparkles } from 'lucide-react';
import '../styles/FloatingAI.css';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const FloatingAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "👋 Hi! I'm your TechConnect AI assistant. I can help you with:\n\n• Finding projects and collaborators\n• Answering technical questions\n• Navigating the platform\n• Connecting you with experts\n\nHow can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Suggested actions
  const suggestions = [
    { icon: <Zap size={16} />, text: "Find projects for me" },
    { icon: <Code size={16} />, text: "Help with React code" },
    { icon: <HelpCircle size={16} />, text: "How to ask a question?" },
    { icon: <Sparkles size={16} />, text: "Suggest improvements" },
  ];

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isMinimized]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K to open AI
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
        setIsMinimized(false);
      }
      // Escape to close
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen]);

  const generateAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerMessage = userMessage.toLowerCase();
    
    // Intelligent responses based on user input
    if (lowerMessage.includes('project') || lowerMessage.includes('collaborat')) {
      return "Great! I can help you find projects. Based on your skills, I recommend checking out these active projects:\n\n• AI-Powered Code Reviewer (React/Python)\n• Open Source Documentation Platform\n• Mobile App for Developer Events\n\nWould you like me to connect you with project leads?";
    }
    
    if (lowerMessage.includes('react') || lowerMessage.includes('code')) {
      return "I see you're interested in React! Here are some helpful resources:\n\n• Best practices for React hooks\n• Performance optimization tips\n• Common patterns and anti-patterns\n\nWould you like me to find React experts in the community?";
    }
    
    if (lowerMessage.includes('question') || lowerMessage.includes('ask')) {
      return "To ask a question:\n\n1. Go to the Q&A section\n2. Click 'Ask a Question'\n3. Add relevant tags (e.g., React, Python)\n4. Include code snippets for better answers\n\nYour question will be visible to the community. Want me to help you draft it?";
    }
    
    if (lowerMessage.includes('profile') || lowerMessage.includes('portfolio')) {
      return "Your profile is your tech portfolio! To make it stand out:\n\n• Add your GitHub projects\n• List your technical skills\n• Share your experience level\n• Connect with others in your field\n\nShall I guide you through profile optimization?";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! 👋 I'm excited to help you make the most of TechConnect. What would you like to explore today?";
    }
    
    return "Thanks for your message! I'm here to help you connect with developers, find projects, and grow your tech career. Could you provide more details about what you're looking for?";
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Generate AI response
    const aiResponse = await generateAIResponse(inputMessage);
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: aiResponse,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
        setIsListening(false);
        setTimeout(() => handleSendMessage(), 100);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Voice input is not supported in your browser');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* AI Button (Floating) */}
      {!isOpen && (
        <button 
          className="ai-floating-button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
        >
          <div className="ai-pulse-ring"></div>
          <Bot className="ai-icon" size={24} />
          <span className="ai-tooltip">AI Assistant (Ctrl+K)</span>
        </button>
      )}

      {/* AI Chat Window */}
      {isOpen && (
        <div className={`ai-chat-window ${isMinimized ? 'minimized' : ''}`}>
          {/* Header */}
          <div className="ai-chat-header">
            <div className="ai-header-left">
              <div className="ai-avatar">
                <Bot size={20} />
                <div className="ai-status-dot"></div>
              </div>
              <div>
                <div className="ai-title">TechConnect AI</div>
                <div className="ai-status">Online • Powered by AI</div>
              </div>
            </div>
            <div className="ai-header-actions">
              <button 
                className="ai-header-btn"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? "Expand" : "Minimize"}
              >
                {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
              </button>
              <button 
                className="ai-header-btn"
                onClick={() => setIsOpen(false)}
                title="Close"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="ai-messages-area">
                {messages.map((message) => (
                  <div key={message.id} className={`ai-message ${message.type}`}>
                    <div className="message-avatar">
                      {message.type === 'ai' ? (
                        <Bot size={14} />
                      ) : (
                        <div className="user-avatar-mini">U</div>
                      )}
                    </div>
                    <div className="message-content">
                      <div className="message-text">
                        {message.content.split('\n').map((line, i) => (
                          <React.Fragment key={i}>
                            {line}
                            {i < message.content.split('\n').length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="message-time">
                        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="ai-message ai typing">
                    <div className="message-avatar">
                      <Bot size={14} />
                    </div>
                    <div className="message-content">
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              <div className="ai-suggestions">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className="suggestion-chip"
                    onClick={() => handleSuggestionClick(suggestion.text)}
                  >
                    {suggestion.icon}
                    <span>{suggestion.text}</span>
                  </button>
                ))}
              </div>

              {/* Input Area */}
              <div className="ai-input-area">
                <input
                  ref={inputRef}
                  type="text"
                  className="ai-input"
                  placeholder="Ask me anything..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <button 
                  className={`ai-voice-btn ${isListening ? 'listening' : ''}`}
                  onClick={handleVoiceInput}
                  title="Voice input"
                >
                  <Mic size={18} />
                </button>
                <button 
                  className="ai-send-btn"
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                >
                  <Send size={18} />
                </button>
              </div>

              {/* Shortcut Hint */}
              <div className="ai-shortcut-hint">
                Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to open AI
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default FloatingAI;