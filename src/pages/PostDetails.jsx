import { useEffect, useState, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Heart, Bookmark, Share2, MessageCircle, UserPlus, Check } from "lucide-react";
import api from "../api/axios";
import CommentItem from "../components/CommentItem";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loading from "../components/Loading";

const PostDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]); 
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);

  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  
  const fetchComments = useCallback(async () => {
    try {
      const res = await api.get(`/comments/${id}`);
      const data = res.data;

    
      let safeComments = [];
      if (Array.isArray(data)) {
        safeComments = data;
      } else if (data && Array.isArray(data.comments)) {
        safeComments = data.comments;
      }
      
      setComments(safeComments);
    } catch (err) {
      console.error("Error fetching comments:", err);
      setComments([]); 
    }
  }, [id]);

  // 🔹 Fetch Post Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const postRes = await api.get(`/posts/${id}`);
        // Handle nested 'post' object if backend sends { post: { ... } }
        const fetchedPost = postRes.data.post || postRes.data;
        setPost(fetchedPost);

        
        await fetchComments();

       
        if (fetchedPost) {
          setLikesCount(fetchedPost.likes?.length || 0);
          setLiked(user && fetchedPost.likes ? fetchedPost.likes.includes(user._id) : false);
          setBookmarked(user && fetchedPost.bookmarks ? fetchedPost.bookmarks.includes(user._id) : false);
          
          // 🔎 ROBUST FOLLOW CHECK
          if (user && fetchedPost.author?.followers) {
             const isFollowingCheck = fetchedPost.author.followers.some(
               followerId => followerId === user._id || followerId.toString() === user._id
             );
             setIsFollowing(isFollowingCheck);
          }
        }
      } catch (err) {
        console.error("Fetch Error:", err);
        toast.error("Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, user, fetchComments]);

  // 🔹 Handle Like
  const handleLike = async () => {
    if (!user) {
      toast.error("Please login to like");
      navigate("/login");
      return;
    }
    
    const prevLiked = liked;
    setLiked(!prevLiked);
    setLikesCount(prev => prevLiked ? prev - 1 : prev + 1);

    try {
      await api.put(`/posts/${id}/like`);
    } catch (err) {
      setLiked(prevLiked);
      setLikesCount(prev => prevLiked ? prev + 1 : prev - 1);
      toast.error("Failed to like");
    }
  };

  // 🔹 Handle Bookmark
  const handleBookmark = async () => {
    if (!user) {
      toast.error("Please login to bookmark");
      navigate("/login");
      return;
    }
    
    const prevBookmarked = bookmarked;
    setBookmarked(!prevBookmarked);

    try {
      await api.put(`/posts/${id}/bookmark`);
      toast.success(bookmarked ? "Removed bookmark" : "Bookmarked!");
    } catch (err) {
      setBookmarked(prevBookmarked);
      toast.error("Failed to bookmark");
    }
  };

  // 🔹 Handle Follow
  const handleFollow = async () => {
    if (!user) {
        toast.error("Please login to follow");
        navigate("/login");
        return;
    }

    if (!post?.author?._id) return;

    try {
        const res = await api.put(`/users/follow/${post.author._id}`); 
        
        // 1. Update the boolean state for the button
        const isNowFollowing = !!res.data.following;
        setIsFollowing(isNowFollowing);

        // 2. 🛡️ Safe Update: Manually update the local post's followers list
        setPost(prevPost => {
            if (!prevPost || !prevPost.author) return prevPost;
            
            let updatedFollowers = prevPost.author.followers ? [...prevPost.author.followers] : [];
            
            if (isNowFollowing) {
                if (!updatedFollowers.includes(user._id)) {
                    updatedFollowers.push(user._id);
                }
            } else {
                updatedFollowers = updatedFollowers.filter(uid => uid !== user._id && uid.toString() !== user._id);
            }

            return {
                ...prevPost,
                author: {
                    ...prevPost.author,
                    followers: updatedFollowers
                }
            };
        });

        toast.success(isNowFollowing ? "Following!" : "Unfollowed");
    } catch (err) {
        console.error("Follow Error:", err);
        toast.error("Failed to update follow status");
    }
  };

  // 🔹 Add Comment
  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    if (!user) {
      toast.error("Login required");
      navigate("/login");
      return;
    }

    try {
      await api.post(`/comments/${id}`, {
        content: newComment,
      });

      setNewComment("");
      
      // 🔄 Re-fetch to populate author details
      await fetchComments();
      
      toast.success("Comment added!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add comment");
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-4 space-y-6 mt-10">
        <Loading type="text" />
        <Loading />
        <Loading type="text" />
      </div>
    );
  }

  if (!post) return <div className="text-center p-10 text-xl">Post not found</div>;

  const isOwnPost = user?._id === post.author?._id;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300 pb-20">
      
      {/* HERO IMAGE */}
      {post.image ? (
        <div className="w-full h-[40vh] md:h-[50vh] relative mb-8">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 text-white container mx-auto max-w-4xl">
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight shadow-sm drop-shadow-md">{post.title}</h1>
          </div>
        </div>
      ) : (
        <div className="pt-10 px-4 container mx-auto max-w-4xl">
           <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">{post.title}</h1>
        </div>
      )}

      <div className="container mx-auto px-4 max-w-3xl">
        
        {/* AUTHOR & FOLLOW */}
        <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100 dark:border-gray-800">
           <div className="flex items-center gap-4">
              <Link to={`/profile/${post.author?._id}`}>
                {/* FIX: Changed profilePic to avatar */}
                {post.author?.avatar ? (
                  <img src={post.author.avatar} alt="Author" className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                    {post.author?.username?.charAt(0).toUpperCase() || "A"}
                  </div>
                )}
              </Link>
              <div>
                 <Link to={`/profile/${post.author?._id}`} className="font-bold text-gray-900 dark:text-white hover:underline text-lg">
                   {post.author?.username || "Anonymous"}
                 </Link>
                 <p className="text-gray-500 dark:text-gray-400 text-sm">
                   {new Date(post.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                 </p>
              </div>
           </div>

           {!isOwnPost && (
             <button 
               onClick={handleFollow}
               className={`flex items-center gap-2 px-5 py-2 rounded-full font-semibold transition-all ${isFollowing ? "bg-white border-2 border-gray-200 text-gray-700 hover:text-red-500 hover:border-red-200" : "bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black"}`}
             >
               {isFollowing ? <><Check size={18} /> Following</> : <><UserPlus size={18} /> Follow</>}
             </button>
           )}
        </div>

        {/* CONTENT */}
        <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap mb-10 font-serif">
          {post.content}
        </div>

        {/* ACTION BAR */}
        <div className="flex items-center justify-between py-6 border-t border-b border-gray-100 dark:border-gray-800 mb-10">
           <div className="flex items-center gap-6">
              <button onClick={handleLike} className={`flex items-center gap-2 text-lg font-medium transition ${liked ? "text-red-500" : "text-gray-500 hover:text-red-500"}`}>
                <Heart size={24} fill={liked ? "currentColor" : "none"} />
                <span>{likesCount}</span>
              </button>
              <button onClick={() => document.getElementById('comment-box')?.focus()} className="flex items-center gap-2 text-lg font-medium text-gray-500 hover:text-blue-500">
                 <MessageCircle size={24} />
                 <span>{comments.length}</span>
              </button>
           </div>
           <div className="flex items-center gap-4">
              <button onClick={handleBookmark} className={`transition ${bookmarked ? "text-blue-600" : "text-gray-400 hover:text-blue-600"}`}>
                 <Bookmark size={24} fill={bookmarked ? "currentColor" : "none"} />
              </button>
              <button 
                onClick={() => {
                   navigator.clipboard.writeText(window.location.href);
                   toast.success("Link copied!");
                }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <Share2 size={24} />
              </button>
           </div>
        </div>

        {/* COMMENTS SECTION */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Discussion ({comments.length})
          </h2>

          <div className="mb-8">
            {!user ? (
               <div className="bg-white dark:bg-gray-800 p-6 rounded-xl text-center border border-gray-200 dark:border-gray-700 shadow-sm">
                 <p className="text-gray-600 dark:text-gray-300 mb-3 text-lg">Join the conversation</p>
                 <button onClick={() => navigate('/login')} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition">Log In to Comment</button>
               </div>
            ) : (
              <div className="flex flex-col gap-3">
                 <textarea
                   id="comment-box"
                   value={newComment}
                   onChange={(e) => setNewComment(e.target.value)}
                   placeholder="What are your thoughts?"
                   className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-4 min-h-[120px] focus:ring-2 focus:ring-blue-500 outline-none bg-white dark:bg-gray-800 dark:text-white resize-none shadow-sm text-base"
                 />
                 <div className="flex justify-end">
                   <button 
                     onClick={handleAddComment} 
                     disabled={!newComment.trim()} 
                     className="px-6 py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                   >
                     Post Comment
                   </button>
                 </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {comments.length === 0 ? (
              <p className="text-center text-gray-500 py-4 italic">No comments yet. Be the first to share your thoughts!</p>
            ) : (
              comments.map((comment) => (
                <CommentItem
                  key={comment._id}
                  comment={comment}
                  postId={id}
                  refreshComments={fetchComments}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetails;