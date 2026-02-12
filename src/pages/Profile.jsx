import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; 
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import PostCard from "../components/PostCard";
import { Calendar } from "lucide-react";

const Profile = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate(); 

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    if (user && (user._id === id || user.id === id)) {
      navigate("/dashboard");
    }
  }, [id, user, navigate]);

  useEffect(() => {
    const fetchProfileAndPosts = async () => {
      try {
        setLoading(true);

        
        const userRes = await api.get(`/users/${id}`);
        const userData = userRes.data.user || userRes.data;
        setProfile(userData);

       
        if (user && userData.followers) {
          setIsFollowing(userData.followers.includes(user._id));
        }

        
        let userPosts = [];
        try {
            
            const postsRes = await api.get(`/posts?author=${id}`);
            userPosts = postsRes.data.posts || postsRes.data;
        } catch (err) {
            
            try {
                 const postsRes = await api.get(`/users/${id}/posts`);
                 userPosts = postsRes.data.posts || postsRes.data;
            } catch (fallbackErr) {
                
                 console.warn("Backend filtering failed. Falling back to global feed filtering.");
                 const allPostsRes = await api.get("/posts");
                 const allPosts = allPostsRes.data.posts || allPostsRes.data || [];
                 userPosts = allPosts.filter(p => (p.author?._id || p.author) === id);
            }
        }
        
        setPosts(Array.isArray(userPosts) ? userPosts : []);

      } catch (err) {
        console.error("Profile Load Error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProfileAndPosts();
  }, [id, user]);

  const handleFollow = async () => {
    if (!user) return toast.error("Login required");
    setIsFollowing(prev => !prev);
    try {
      await api.put(`/users/${id}/follow`);
      toast.success(isFollowing ? "Unfollowed" : "Following!");
    } catch (err) {
      setIsFollowing(prev => !prev);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  if (!profile) return <div className="text-center mt-20">User not found</div>;

  // 🛡️ FIX FOR DATE
  const rawDate = profile.createdAt || profile.created_at || profile.date || profile.joinedAt;
  const joinDate = rawDate 
    ? new Date(rawDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) 
    : "Date Unknown";

  // 🛡️ FIX FOR AVATAR
  const avatarUrl = profile.avatar || profile.profilePic || "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 mb-20">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden mb-8">
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
        <div className="px-6 pb-6 relative">
          
          <div className="-mt-12 mb-4 flex justify-between items-end">
             <img src={avatarUrl} alt={profile.username} className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-900 bg-white object-cover" />
             {user && user._id !== id && (
                <button onClick={handleFollow} className={`px-6 py-2 rounded-full font-medium ${isFollowing ? "bg-gray-200 text-gray-800" : "bg-blue-600 text-white"}`}>
                  {isFollowing ? "Following" : "Follow"}
                </button>
             )}
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">{profile.username}</h1>
            <p className="text-sm text-gray-500">@{profile.username?.toLowerCase().replace(/\s/g, '')}</p>
            
            <div className="flex flex-wrap items-center gap-6 mt-4 text-sm text-gray-500">
               <div className="flex items-center gap-1">
                 <Calendar size={16} />
                 <span>Joined {joinDate}</span>
               </div>
               <div className="flex gap-4 font-bold text-gray-700 dark:text-gray-300">
                  <span>{posts.length} Posts</span>
                  <span>{profile.followers?.length || 0} Followers</span>
                  <span>{profile.following?.length || 0} Following</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Stories by {profile.username}</h2>

      {posts.length > 0 ? (
        <div className="grid gap-6">
          {posts.map((post) => (
            <PostCard key={post._id} post={{ ...post, author: profile }} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-dashed rounded-xl">
          <p className="text-gray-500">No stories found.</p>
        </div>
      )}
    </div>
  );
};

export default Profile;