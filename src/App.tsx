import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Search, User, MessageSquare, Twitter, Github, PenLine, Sparkles, LayoutGrid } from 'lucide-react';
import PostForm from './components/PostForm';
import PostCard from './components/PostCard';
import ProfileView from './components/ProfileView';
import { BlogPost, UserProfile } from './types';

type ViewState = 'feed' | 'profile' | 'editor';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('feed');
  const [currentUser] = useState<UserProfile>({
    uid: 'user-1',
    displayName: 'Mustapha Yarima',
    email: 'nuramustaphayarima28@gmail.com',
    photoURL: 'https://picsum.photos/seed/mustapha/200/200'
  });

  const [posts, setPosts] = useState<BlogPost[]>([
    {
      id: '1',
      title: 'The Art of Minimalist Design',
      content: 'Minimalism is not about having less, it is about making room for what matters. In the world of web design, this means focusing on typography, whitespace, and purpose.',
      tags: ['Design', 'Minimalism', 'Web'],
      authorId: 'system',
      authorName: 'Alex Rivera',
      createdAt: Date.now() - 86400000,
    },
    {
      id: '2',
      title: 'Future of AI in Content Creation',
      content: 'Artificial intelligence is revolutionizing how we create and consume content. From generative text to automated editing, the tools are becoming more intuitive every day.',
      tags: ['AI', 'Tech', 'Future'],
      authorId: 'system',
      authorName: 'Jordan Smith',
      createdAt: Date.now() - 172800000,
    },
    {
      id: '3',
      title: 'Sustainable Architecture in 2026',
      content: 'As we face global climate challenges, architects are turning to biomimicry and carbon-negative materials to build the cities of tomorrow.',
      tags: ['Architecture', 'Eco', 'Future'],
      authorId: 'system',
      authorName: 'Elena Vance',
      createdAt: Date.now() - 259200000,
    },
    {
      id: '4',
      title: 'My First Chronicle Post',
      content: 'I am excited to join this community of storytellers. This platform feels like the perfect place to share my journey in software engineering and product design.',
      tags: ['Personal', 'Tech', 'Writing'],
      authorId: 'user-1',
      authorName: 'Mustapha Yarima',
      createdAt: Date.now() - 500000,
    }
  ]);

  const handleCreatePost = (newPostData: Omit<BlogPost, 'id' | 'authorId' | 'authorName' | 'createdAt'>) => {
    const newPost: BlogPost = {
      ...newPostData,
      id: Math.random().toString(36).substr(2, 9),
      authorId: currentUser.uid,
      authorName: currentUser.displayName,
      createdAt: Date.now(),
      comments: []
    };
    setPosts([newPost, ...posts]);
    setCurrentView('feed');
  };

  const handleAddComment = (postId: string, content: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment: Comment = {
          id: Math.random().toString(36).substr(2, 9),
          authorId: currentUser.uid,
          authorName: currentUser.displayName,
          content,
          createdAt: Date.now()
        };
        return {
          ...post,
          comments: [...(post.comments || []), newComment]
        };
      }
      return post;
    }));
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-900 font-sans selection:bg-orange-100 selection:text-orange-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-neutral-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setCurrentView('feed')}
            >
              <motion.div 
                whileHover={{ rotate: -10 }}
                className="w-11 h-11 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-600/20"
              >
                <BookOpen className="w-6 h-6" />
              </motion.div>
              <span className="text-2xl font-black tracking-tighter uppercase">Chronicle</span>
            </div>
            
            <div className="hidden md:flex items-center gap-10 text-[13px] font-bold uppercase tracking-widest text-neutral-500">
              <button 
                onClick={() => setCurrentView('feed')}
                className={`transition-colors ${currentView === 'feed' ? 'text-orange-600' : 'hover:text-orange-600'}`}
              >
                Discover
              </button>
              <a href="#" className="hover:text-orange-600 transition-colors">Trending</a>
              <a href="#" className="hover:text-orange-600 transition-colors">About</a>
            </div>

            <div className="flex items-center gap-5">
              <button className="p-2 text-neutral-400 hover:text-orange-600 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentView(currentView === 'editor' ? 'feed' : 'editor')}
                className={`${currentView === 'editor' ? 'bg-orange-600' : 'bg-neutral-900'} text-white px-6 py-2.5 rounded-2xl text-sm font-bold hover:opacity-90 transition-all flex items-center gap-2 shadow-xl shadow-neutral-900/10`}
              >
                {currentView === 'editor' ? 'Close' : (
                  <>
                    <PenLine className="w-4 h-4" />
                    Write
                  </>
                )}
              </motion.button>
              <button 
                onClick={() => setCurrentView('profile')}
                className={`w-10 h-10 rounded-2xl flex items-center justify-center border transition-all overflow-hidden ${currentView === 'profile' ? 'border-orange-600 ring-2 ring-orange-100' : 'bg-neutral-100 border-neutral-200/60'}`}
              >
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <User className="w-5 h-5 text-neutral-400" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatePresence mode="wait">
          {currentView === 'editor' ? (
            <motion.div
              key="editor"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="mb-20"
            >
              <PostForm onSubmit={handleCreatePost} />
            </motion.div>
          ) : currentView === 'profile' ? (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ProfileView 
                user={currentUser} 
                posts={posts} 
                onAddComment={handleAddComment}
              />
            </motion.div>
          ) : (
            <motion.div
              key="feed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-20"
            >
              {/* Hero Section */}
              <section className="text-center max-w-4xl mx-auto mb-24">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-orange-100"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  New Era of Blogging
                </motion.div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tightest mb-8 leading-[0.9]">
                  UNFOLD YOUR <br />
                  <span className="text-orange-600 italic">NARRATIVE.</span>
                </h1>
                <p className="text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed font-medium">
                  Chronicle is the modern canvas for your thoughts. 
                  Join a community of forward-thinkers and storytellers.
                </p>
              </section>

              {/* Feed */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {posts.map((post, index) => (
                  <PostCard 
                    key={post.id} 
                    post={post} 
                    index={index} 
                    onAddComment={handleAddComment}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200/60 py-20 mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="text-xl font-black tracking-tighter uppercase">Chronicle</span>
              </div>
              <p className="text-neutral-500 max-w-sm mb-8 leading-relaxed font-medium">
                Designing the future of digital storytelling. 
                A platform built for clarity, speed, and connection.
              </p>
              <div className="flex gap-6">
                <Twitter className="w-6 h-6 text-neutral-300 hover:text-orange-600 cursor-pointer transition-colors" />
                <Github className="w-6 h-6 text-neutral-300 hover:text-orange-600 cursor-pointer transition-colors" />
              </div>
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-neutral-900 mb-8">Product</h4>
              <ul className="space-y-5 text-[13px] font-bold text-neutral-400">
                <li><a href="#" className="hover:text-orange-600 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors">Newsletter</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-neutral-900 mb-8">Company</h4>
              <ul className="space-y-5 text-[13px] font-bold text-neutral-400">
                <li><a href="#" className="hover:text-orange-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-20 pt-10 border-t border-neutral-100 text-center text-[11px] font-bold uppercase tracking-widest text-neutral-300">
            © 2026 Chronicle Blog. Crafted with precision.
          </div>
        </div>
      </footer>
    </div>
  );
}
