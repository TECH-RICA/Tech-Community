export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  title?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  experience?: string;
  reputation?: number;
  isOnline?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  codeSnippet?: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: Date;
  isLiked?: boolean;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  codeSnippet?: string;
  tags: string[];
  author: User;
  votes: number;
  answers: number;
  views: number;
  isAnswered?: boolean;
  acceptedAnswerId?: string;
  timestamp: Date;
}

export interface Answer {
  id: string;
  questionId: string;
  content: string;
  author: User;
  votes: number;
  isAccepted?: boolean;
  timestamp: Date;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  members: TeamMember[];
  createdAt: Date;
}

export interface TeamMember {
  user: User;
  role: 'Frontend' | 'Backend' | 'Fullstack' | 'Designer' | 'DevOps';
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
}