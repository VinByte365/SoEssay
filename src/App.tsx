import { useState } from "react";
import { AuthForm } from "./components/AuthForm";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Essays } from "./components/Essays";

interface Post {
  id: string;
  authorName: string;
  authorEmail: string;
  essayTitle: string;
  caption: string;
  sharedAt: Date;
  visibility: 'public' | 'friends';
  essayScore: number;
  likes: number;
  comments: number;
  shares: number;
}

interface User {
  name: string;
  email: string;
  avatar?: string;
  location?: string;
  bio?: string;
}

interface Essay {
  id: string;
  title: string;
  content: string;
  uploadDate: Date;
  status: 'pending' | 'evaluating' | 'completed';
  score?: number;
  feedback?: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'feed' | 'essays'>('essays');
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      authorName: 'Sarah Johnson',
      authorEmail: 'sarah@email.com',
      essayTitle: 'The Impact of Climate Change on Urban Planning',
      caption: 'Just finished my research on sustainable city design! Really excited about the findings on green infrastructure. 🌱',
      sharedAt: new Date('2024-01-15T10:30:00'),
      visibility: 'public',
      essayScore: 92,
      likes: 24,
      comments: 8,
      shares: 3
    },
    {
      id: '2',
      authorName: 'Michael Chen',
      authorEmail: 'michael@email.com',
      essayTitle: 'Machine Learning in Healthcare Diagnostics',
      caption: 'Exploring how AI can revolutionize early disease detection. The potential is incredible!',
      sharedAt: new Date('2024-01-14T15:45:00'),
      visibility: 'friends',
      essayScore: 88,
      likes: 31,
      comments: 12,
      shares: 7
    },
    {
      id: '3',
      authorName: 'Emily Rodriguez',
      authorEmail: 'emily@email.com',
      essayTitle: 'Digital Art in the Modern Age',
      caption: 'My thoughts on how technology is reshaping artistic expression. Would love to hear your perspectives!',
      sharedAt: new Date('2024-01-13T09:15:00'),
      visibility: 'public',
      essayScore: 85,
      likes: 18,
      comments: 15,
      shares: 4
    }
  ]);

  const [essays, setEssays] = useState<Essay[]>([
    {
      id: '1',
      title: 'The Impact of Climate Change on Urban Planning',
      content: 'As cities continue to grow and climate change accelerates, urban planners face unprecedented challenges...',
      uploadDate: new Date('2024-01-10T14:30:00'),
      status: 'completed',
      score: 92,
      feedback: 'Excellent analysis of sustainable urban development. Your research methodology is thorough and your conclusions are well-supported by evidence. Consider expanding on the economic implications of green infrastructure implementation.'
    },
    {
      id: '2',
      title: 'The Role of Artificial Intelligence in Education',
      content: 'Artificial intelligence is revolutionizing many sectors, and education is no exception...',
      uploadDate: new Date('2024-01-08T16:45:00'),
      status: 'evaluating'
    },
    {
      id: '3',
      title: 'Social Media and Mental Health',
      content: 'The relationship between social media usage and mental health has become increasingly complex...',
      uploadDate: new Date('2024-01-05T11:20:00'),
      status: 'pending'
    }
  ]);

  const handleLogin = (email: string, name: string) => {
    setUser({ email, name });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('essays');
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const handleShareEssay = (essayId: string, caption: string, visibility: 'public' | 'friends') => {
    const essay = essays.find(e => e.id === essayId);
    if (!essay || !user) return;

    const newPost: Post = {
      id: Date.now().toString(),
      authorName: user.name,
      authorEmail: user.email,
      essayTitle: essay.title,
      caption,
      sharedAt: new Date(),
      visibility,
      essayScore: essay.score || 0,
      likes: 0,
      comments: 0,
      shares: 0
    };
    setPosts([newPost, ...posts]);
  };

  const handleUploadEssay = (title: string, content: string) => {
    const newEssay: Essay = {
      id: Date.now().toString(),
      title,
      content,
      uploadDate: new Date(),
      status: 'pending'
    };
    setEssays([newEssay, ...essays]);
    
    // Simulate evaluation process
    setTimeout(() => {
      setEssays(prev => prev.map(essay => 
        essay.id === newEssay.id 
          ? { ...essay, status: 'evaluating' as const }
          : essay
      ));
      
      setTimeout(() => {
        const score = Math.floor(Math.random() * 30) + 70; // Random score between 70-100
        const feedback = `Your essay demonstrates ${score > 90 ? 'excellent' : score > 80 ? 'good' : 'adequate'} understanding of the topic. ${score > 85 ? 'Strong analytical skills and well-structured arguments.' : 'Consider strengthening your thesis and providing more supporting evidence.'}`;
        
        setEssays(prev => prev.map(essay => 
          essay.id === newEssay.id 
            ? { ...essay, status: 'completed' as const, score, feedback }
            : essay
        ));
      }, 3000);
    }, 2000);
  };

  if (!user) {
    return <AuthForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        user={user}
        onLogout={handleLogout}
        onUpdateProfile={handleUpdateProfile}
      />
      
      <main className="container mx-auto px-4 py-6">
        {activeTab === 'feed' ? (
          <Feed posts={posts} />
        ) : (
          <Essays 
            essays={essays} 
            onUploadEssay={handleUploadEssay}
            onShareEssay={handleShareEssay}
          />
        )}
      </main>
    </div>
  );
}