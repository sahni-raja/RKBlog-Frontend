import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { MessageCircle, Trash2 } from "lucide-react";

const CommentItem = ({ comment, postId, setComments, refreshComments }) => {
  const { user } = useAuth();
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");

 
  if (!comment) return null;

 
  const author = comment.author || comment.user || { username: "Unknown", _id: null };
  const commentContent = comment.content || comment.text || "";

 
  const userImg = author.avatar || author.profilePic;

  
  const isOwner = user && author._id && (user._id.toString() === author._id.toString());

 
  const handleReply = async () => {
    if (!replyText.trim()) return;

    if (!user) {
      toast.error("Login required to reply");
      return;
    }

    try {
      await api.post(
        `/comments/${postId}/${comment._id}/reply`,
        { content: replyText }
      );

      setReplyText("");
      setShowReply(false);
      toast.success("Reply added!");

      
      if (refreshComments) {
        refreshComments();
      } else {
        
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to reply");
    }
  };

 
  const handleDelete = async () => {
    if (!window.confirm("Delete this comment?")) return;
    
    try {
      await api.delete(`/comments/${postId}/${comment._id}`);
      toast.success("Comment deleted");

      
      if (refreshComments) {
        refreshComments();
      } else if (setComments) {
         
         setComments(prev => prev.filter(c => c._id !== comment._id));
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="flex gap-3 mb-4">
      {/* Avatar Section */}
      <div className="flex-shrink-0">
        <Link to={author._id ? `/profile/${author._id}` : "#"}>
          {userImg ? (
            <img 
              src={userImg} 
              alt={author.username} 
              className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border border-gray-200"
            />
          ) : (
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
              {author.username ? author.username[0].toUpperCase() : "?"}
            </div>
          )}
        </Link>
      </div>

      {/* Content Section */}
      <div className="flex-1">
        <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-700">
          {/* Header */}
          <div className="flex items-center justify-between mb-1">
            <Link to={author._id ? `/profile/${author._id}` : "#"} className="font-semibold text-sm hover:underline dark:text-gray-200">
              {author.username}
            </Link>
            <span className="text-xs text-gray-500">
              {comment.createdAt ? new Date(comment.createdAt).toLocaleDateString() : ""}
            </span>
          </div>

          {/* Body */}
          <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">
            {commentContent}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 mt-1 ml-2">
          {user && (
            <button
              onClick={() => setShowReply(!showReply)}
              className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-blue-600 transition-colors"
            >
              <MessageCircle size={14} />
              Reply
            </button>
          )}
          
          {/* 🗑️ Delete Button (Only visible to Owner) */}
          {isOwner && (
             <button 
               onClick={handleDelete} 
               className="flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-red-500 transition-colors"
             >
                <Trash2 size={14} /> Delete
             </button>
          )}
        </div>

        {/* Reply Input Box */}
        {showReply && (
          <div className="mt-3 flex gap-2 animate-in fade-in slide-in-from-top-2">
            <input
              autoFocus
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="flex-1 border dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder={`Replying to ${author.username}...`}
            />
            <button
              onClick={handleReply}
              disabled={!replyText.trim()}
              className="px-4 py-2 bg-black dark:bg-white dark:text-black text-white rounded-lg text-xs font-bold hover:opacity-80 disabled:opacity-50"
            >
              Send
            </button>
          </div>
        )}

        {/* Recursive Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 pl-4 border-l-2 border-gray-100 dark:border-gray-700 space-y-4">
            {comment.replies.map((reply) => (
              <CommentItem
                key={reply._id}
                comment={reply}
                postId={postId}
                setComments={setComments}
                refreshComments={refreshComments}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentItem;