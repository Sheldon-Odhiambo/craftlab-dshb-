
import React, { useState } from 'react';
import { Heart, MessageSquare, Bookmark, Share2, MoreHorizontal, CheckCircle2, Pin } from 'lucide-react';
import { Post, UserRole } from '../types';

interface PostCardProps {
  post: Post;
  currentUserId: string;
}

export const PostCard: React.FC<PostCardProps> = ({ post, currentUserId }) => {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleLike = () => {
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
    setIsLiked(!isLiked);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-4 relative">
      {post.isPinned && (
        <div className="absolute top-3 right-10 flex items-center text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
          <Pin className="w-3 h-3 mr-1" /> Pinned
        </div>
      )}

      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src={post.authorAvatar} alt="" className="w-10 h-10 rounded-full bg-slate-100 object-cover" />
          <div>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-slate-900">{post.authorName}</span>
              {post.authorType === UserRole.ORGANIZATION && (
                <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-50" />
              )}
              <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                {post.authorType === UserRole.ORGANIZATION ? 'Org' : 'Student'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {new Date(post.timestamp).toLocaleDateString()} • {post.type}
            </p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-600">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Body */}
      <div className="px-4 pb-2">
        <h3 className="font-bold text-lg text-slate-900 mb-1">{post.title}</h3>
        <p className="text-slate-700 whitespace-pre-wrap">{post.content}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {post.tags.map(tag => (
            <span key={tag} className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Row */}
      <div className="border-t border-slate-100 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button 
            onClick={handleLike}
            className={`flex items-center space-x-1.5 transition-colors ${isLiked ? 'text-red-500' : 'text-slate-500 hover:text-red-500'}`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            <span className="text-sm font-medium">{likes}</span>
          </button>
          <button 
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-1.5 text-slate-500 hover:text-blue-500 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm font-medium">{post.comments.length}</span>
          </button>
          <button className="flex items-center space-x-1.5 text-slate-500 hover:text-green-500 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
        <button className="text-slate-400 hover:text-slate-600">
          <Bookmark className="w-5 h-5" />
        </button>
      </div>

      {/* Comment Panel */}
      {showComments && (
        <div className="px-4 py-3 bg-slate-50 border-t border-slate-100">
          <div className="flex space-x-2 mb-4">
            <input 
              type="text"
              placeholder="Write a professional comment..."
              className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50" disabled={!commentText}>
              Post
            </button>
          </div>
          <div className="text-center text-xs text-slate-400 mb-2">
            Keep it constructive and career-focused.
          </div>
          <div className="space-y-3">
            {post.comments.map(c => (
              <div key={c.id} className="flex flex-col">
                <span className="font-bold text-xs text-slate-900">{c.authorName}</span>
                <p className="text-sm text-slate-700">{c.content}</p>
                <span className="text-[10px] text-slate-400">{new Date(c.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
