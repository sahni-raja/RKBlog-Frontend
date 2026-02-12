import { Heart, Bookmark, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const PostCard = ({ post }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!post) return null;

  
  const [liked, setLiked] = useState(
    user && post.likes ? post.likes.includes(user._id) : false
  );
  const [likesCount, setLikesCount] = useState(
    post.likes ? post.likes.length : 0
  );
  const [bookmarked, setBookmarked] = useState(
    user && post.bookmarks ? post.bookmarks.includes(user._id) : false
  );

  const handleLike = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("Login required to like posts");
      navigate("/login");
      return;
    }

    const prevLiked = liked;
    setLiked(!prevLiked);
    setLikesCount((prev) => (prevLiked ? prev - 1 : prev + 1));

    try {
      await api.put(`/posts/${post._id}/like`);
    } catch {
      setLiked(prevLiked);
      setLikesCount((prev) => (prevLiked ? prev + 1 : prev - 1));
      toast.error("Failed to update like");
    }
  };

  
  const handleBookmark = async (e) => {
    e.preventDefault(); 
    
    if (!user) {
      toast.error("Login required to bookmark posts");
      navigate("/login");
      return;
    }

    const prevBookmarked = bookmarked;
    setBookmarked(!prevBookmarked);

    try {
      await api.put(`/posts/${post._id}/bookmark`);
    } catch {
      setBookmarked(prevBookmarked);
      toast.error("Failed to update bookmark");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition p-6 mb-6 border border-gray-100 dark:border-gray-700">
      
      {/* ---------------- AUTHOR HEADER ---------------- */}
      <div className="flex items-center gap-3 mb-4">
        <Link to={`/profile/${post.author?._id}`} className="shrink-0 relative">
           {/* FIX: Check for 'avatar' OR 'profilePic' to be safe */}
           {post.author?.avatar ? (
             <img 
               src={post.author.avatar} 
               alt={post.author.username} 
               className="w-10 h-10 rounded-full object-cover border border-gray-200"
             />
           ) : (
             <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold uppercase text-sm">
               {post.author?.username ? post.author.username.charAt(0) : "A"}
             </div>
           )}
        </Link>

        <div>
          <Link 
            to={`/profile/${post.author?._id}`} 
            className="font-bold text-gray-900 dark:text-white hover:underline capitalize"
          >
            {post.author?.username || "Anonymous"}
          </Link>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* ---------------- POST CONTENT ---------------- */}
      <Link to={`/post/${post._id}`} className="block group">
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors">
          {post.title}
        </h2>

        {/* Post Image */}
        {post.image && (
          <div className="overflow-hidden rounded-xl mb-4">
            <img
              src={post.image}
              alt={post.title}
              className="w-full max-h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3 mb-4">
          {post.content}
        </p>

        <span className="text-blue-600 font-medium hover:underline">
          Read full story →
        </span>
      </Link>

      {/* ---------------- ACTIONS FOOTER ---------------- */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
        
        <div className="flex items-center gap-6">
          {/* Like Button */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 transition group ${
              liked ? "text-red-500" : "text-gray-500 hover:text-red-500"
            }`}
          >
            <Heart
              size={22}
              fill={liked ? "currentColor" : "none"}
              className={`transition-transform ${liked ? "scale-110" : "group-hover:scale-110"}`}
            />
            <span className="font-medium text-sm">{likesCount}</span>
          </button>

          {/* Comment Icon */}
          <Link to={`/post/${post._id}`} className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition">
             <MessageCircle size={22} />
             <span className="font-medium text-sm">Comment</span>
          </Link>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          className={`flex items-center gap-1 hover:text-blue-600 transition ${
            bookmarked ? "text-blue-600" : "text-gray-500"
          }`}
        >
          <Bookmark
            size={22}
            fill={bookmarked ? "currentColor" : "none"}
          />
        </button>
      </div>
    </div>
  );
};

export default PostCard;