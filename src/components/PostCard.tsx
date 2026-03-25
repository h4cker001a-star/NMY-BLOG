import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Clock, Share2, ChevronDown, ChevronUp } from 'lucide-react';
import { BlogPost, Comment } from '../types';
import CommentSection from './CommentSection';

interface PostCardProps {
  post: BlogPost;
  index: number;
  onAddComment?: (postId: string, content: string) => void;
}

export default function PostCard({ post, index, onAddComment }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const comments = post.comments || [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white rounded-3xl border border-neutral-200 overflow-hidden hover:shadow-xl hover:shadow-neutral-200/50 transition-all duration-300 flex flex-col h-full"
    >
      <div className="p-8 flex-grow">
        <div className="flex gap-2 mb-4">
          {post.tags.map(tag => (
            <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold mb-4 group-hover:text-orange-600 transition-colors leading-tight">
          {post.title}
        </h3>
        <p className="text-neutral-600 line-clamp-3 mb-6 leading-relaxed">
          {post.content}
        </p>
      </div>
      
      <div className="px-8 py-6 bg-neutral-50/50 border-t border-neutral-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs border border-orange-200">
              {post.authorName.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-900">{post.authorName}</p>
              <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Clock className="w-3 h-3" />
                {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowComments(!showComments)}
              className={`flex items-center gap-1.5 transition-colors ${showComments ? 'text-orange-600' : 'text-neutral-400 hover:text-orange-600'}`}
            >
              <MessageSquare className="w-4 h-4" />
              <span className="text-xs font-medium">{comments.length}</span>
              {showComments ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            <button className="text-neutral-400 hover:text-orange-600 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <CommentSection 
                comments={comments} 
                onAddComment={(content) => onAddComment?.(post.id, content)} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
