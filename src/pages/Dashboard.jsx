import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, Edit2, Trash2, Heart, MessageCircle, Image as ImageIcon } from 'lucide-react'; // <--- Added ImageIcon
import api from '../api/axios';
import toast from 'react-hot-toast';
import EditProfileModal from '../components/EditProfileModal';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [myPosts, setMyPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    const fetchMyPosts = async () => {
      try {
        setIsLoading(true);
        const res = await api.get('/posts/me');
        setMyPosts(res.data);
      } catch (err) {
        console.error("Failed to fetch posts", err);
        if (err.name !== "CanceledError") {
           
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (user) fetchMyPosts();
  }, [user]);

  const handleDelete = async (postId) => {
    if(!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await api.delete(`/posts/${postId}`);
      setMyPosts(myPosts.filter(post => post._id !== postId));
      toast.success("Post deleted successfully");
    } catch (err) {
      toast.error("Failed to delete post");
    }
  };

  const getTextPreview = (html) => {
    if (!html) return "";
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body.textContent || "";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* --- LEFT COLUMN: PROFILE CARD --- */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 sticky top-24">
              <div className="flex flex-col items-center text-center">
                
                <div className="w-24 h-24 rounded-full mb-4 shadow-lg overflow-hidden border-4 border-white dark:border-gray-800 bg-gray-200">
                  <img 
                    src={user?.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">
                  {user?.username || "User"}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">{user?.email}</p>
                
                {user?.bio && (
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 italic px-2">
                    "{user.bio}"
                  </p>
                )}

                {/* Stats Row */}
                <div className="flex justify-center gap-6 w-full border-t border-gray-100 dark:border-gray-800 pt-6 mb-6">
                    <div className="text-center">
                      <span className="block text-xl font-bold text-gray-900 dark:text-white">{myPosts.length}</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">Posts</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xl font-bold text-gray-900 dark:text-white">{user?.followers?.length || 0}</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">Followers</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xl font-bold text-gray-900 dark:text-white">{user?.following?.length || 0}</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">Following</span>
                    </div>
                </div>

                {/* Actions */}
                <Link to="/write" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 mb-3">
                  <PlusCircle size={20} /> New Post
                </Link>

                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="w-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: MY POSTS --- */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Edit2 size={20} className="text-blue-500"/> My Stories
            </h3>

            {isLoading ? (
               <div className="text-center py-12">
                 <p className="text-gray-500 dark:text-gray-400">Loading your stories...</p>
               </div>
            ) : myPosts.length > 0 ? (
               myPosts.map((post) => (
                 <div key={post._id} className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-all group flex flex-col sm:flex-row gap-5">
                    
                    {/* 🟢 POST IMAGE SECTION */}
                    <div className="w-full sm:w-48 h-48 sm:h-auto shrink-0 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden relative">
                        {post.image ? (
                            <img 
                                src={post.image} 
                                alt={post.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                <ImageIcon size={32} />
                            </div>
                        )}
                    </div>

                    {/* POST CONTENT SECTION */}
                    <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-1">
                             <Link to={`/post/${post._id}`}>{post.title}</Link>
                           </h4>
                           
                           {/* Action Buttons */}
                           <div className="flex gap-2 ml-2 shrink-0">
                              <button 
                                onClick={() => navigate(`/edit/${post._id}`, { state: post })}
                                className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                title="Edit Post"
                              >
                                 <Edit2 size={18} />
                              </button>
                              <button 
                                onClick={() => handleDelete(post._id)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                title="Delete Post"
                              >
                                 <Trash2 size={18} />
                              </button>
                           </div>
                        </div>

                        {/* Text Preview - Showing more lines for clarity */}
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
                           {getTextPreview(post.content || post.desc || "No description provided...")}
                        </p>

                        {/* Stats Footer */}
                        <div className="flex items-center gap-6 text-xs text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-3 mt-auto">
                           <span className="flex items-center gap-1"><Heart size={14}/> {post.likes?.length || 0} Likes</span>
                           <span className="flex items-center gap-1"><MessageCircle size={14}/> {post.comments?.length || 0} Comments</span>
                           <span className="ml-auto">{new Date(post.createdAt).toLocaleDateString()}</span>
                        </div>
                     </div>
                 </div>
               ))
            ) : (
               <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
                  <div className="bg-gray-100 dark:bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                     <PlusCircle size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">No stories yet</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-6">Share your first idea with the world.</p>
                  <Link to="/write" className="text-blue-600 font-bold hover:underline">Write a Story</Link>
               </div>
            )}
          </div>
        </div>
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
      />
    </div>
  );
}