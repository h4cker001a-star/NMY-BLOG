import { motion } from 'motion/react';
import { User, Mail, Calendar, Edit3, Grid, List } from 'lucide-react';
import { UserProfile, BlogPost } from '../types';
import PostCard from './PostCard';

interface ProfileViewProps {
  user: UserProfile;
  posts: BlogPost[];
  onAddComment?: (postId: string, content: string) => void;
}

export default function ProfileView({ user, posts, onAddComment }: ProfileViewProps) {
  const userPosts = posts.filter(post => post.authorId === user.uid);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Profile Header */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] border border-neutral-200/60 p-10 mb-16 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2rem] bg-orange-100 flex items-center justify-center text-orange-600 border-4 border-white shadow-xl overflow-hidden">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <User className="w-12 h-12" />
              )}
            </div>
            <button className="absolute -bottom-2 -right-2 bg-neutral-900 text-white p-2.5 rounded-xl shadow-lg hover:bg-orange-600 transition-colors">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-grow">
            <h2 className="text-4xl font-black tracking-tightest mb-2 uppercase">{user.displayName}</h2>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-neutral-500 font-medium text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" />
                {user.email}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-600" />
                Joined March 2026
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-neutral-50 px-6 py-4 rounded-3xl border border-neutral-100 text-center min-w-[100px]">
              <p className="text-2xl font-black text-neutral-900">{userPosts.length}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Posts</p>
            </div>
            <div className="bg-neutral-50 px-6 py-4 rounded-3xl border border-neutral-100 text-center min-w-[100px]">
              <p className="text-2xl font-black text-neutral-900">1.2k</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Readers</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* User Posts Section */}
      <section>
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-2xl font-black tracking-tightest uppercase flex items-center gap-3">
            <Grid className="w-6 h-6 text-orange-600" />
            Your Publications
          </h3>
          <div className="flex bg-neutral-100 p-1 rounded-xl">
            <button className="p-2 bg-white rounded-lg shadow-sm text-orange-600">
              <Grid className="w-4 h-4" />
            </button>
            <button className="p-2 text-neutral-400 hover:text-neutral-600">
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {userPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {userPosts.map((post, index) => (
              <PostCard 
                key={post.id} 
                post={post} 
                index={index} 
                onAddComment={onAddComment}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-neutral-300">
            <div className="w-16 h-16 bg-neutral-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Edit3 className="w-8 h-8 text-neutral-300" />
            </div>
            <p className="text-neutral-500 font-medium">You haven't published any stories yet.</p>
            <button className="mt-4 text-orange-600 font-bold text-sm hover:underline">Start writing</button>
          </div>
        )}
      </section>
    </div>
  );
}
