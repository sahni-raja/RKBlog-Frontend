import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import api from '../api/axios';
import PostCard from '../components/PostCard'; 
import Loading from '../components/Loading'; 

export default function Home() {
  const { user } = useAuth(); 
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  
  const fetchPosts = async (currentPage) => {
    try {
      
      if (currentPage === 1) setLoading(true);
      else setIsFetchingMore(true);

      const res = await api.get(`/posts?page=${currentPage}&limit=5`);
      
      const newPosts = res.data.posts || res.data || [];
      const totalPages = res.data.totalPages || 1;

      
      if (currentPage === 1) {
        setPosts(newPosts);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
      }

      
      setHasMore(currentPage < totalPages);

    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  };

  
  useEffect(() => {
    fetchPosts(1);
  }, []);

  
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPosts(nextPage);
  };

  
  const scrollToPosts = () => {
    const element = document.getElementById('posts-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-950 transition-colors duration-300 overflow-x-hidden">
      
      {/* ---------------- HERO SECTION (Unchanged) ---------------- */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text Content */}
          <div className="text-left space-y-8 z-10">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              Share your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                unique voice.
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg">
              A modern social blogging platform. Discover stories, think out loud, and join a community of writers. Reading is free for everyone.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              {/* PRIMARY CTA */}
              <Link 
                to={user ? "/write" : "/register"} 
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/50"
              >
                Start Writing
              </Link>
              
              {/* SECONDARY CTA */}
              <button 
                onClick={scrollToPosts}
                className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-blue-600 dark:hover:border-blue-500 px-8 py-4 rounded-full font-bold transition-all hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Explore Stories
              </button>
            </div>
          </div>

          {/* Right: Creative Blob Image */}
          <div className="hidden md:flex justify-center items-center relative">
            <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="relative animate-float">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-sm opacity-50 -z-10 transform scale-105"></div>
                <img 
                  src="/hero.jpg" 
                  alt="Creative Writer" 
                  className="w-full max-w-md object-cover shadow-2xl z-10"
                  style={{
                    borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
                    minHeight: "400px"
                  }}
                />
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- POSTS SECTION (Updated) ---------------- */}
      <div id="posts-section" className="bg-white dark:bg-gray-900 py-16 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 max-w-3xl">
          
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Latest Stories</h2>

          {loading ? (
             // Initial Loading State
             <div className="space-y-6">
                <Loading />
                <Loading />
             </div>
          ) : posts.length > 0 ? (
             <>
               {/* Grid of PostCards */}
               <div className="grid gap-8">
                 {posts.map((post) => (
                   <PostCard key={post._id} post={post} />
                 ))}
               </div>

               {/* LOAD MORE BUTTON */}
               {hasMore && (
                 <div className="mt-12 text-center">
                   <button 
                     onClick={handleLoadMore} 
                     disabled={isFetchingMore}
                     className="px-8 py-3 rounded-full bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-bold border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
                   >
                     {isFetchingMore ? "Loading..." : "Load More Stories"}
                   </button>
                 </div>
               )}
               
               {!hasMore && (
                 <p className="text-center text-gray-500 dark:text-gray-400 mt-12 py-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                   You've reached the end of the list!
                 </p>
               )}
             </>
          ) : (
             // Empty State
             <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
               <p className="text-gray-500 dark:text-gray-400 mb-4">No stories found.</p>
               <Link to={user ? "/write" : "/register"} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition">
                 Be the first to write one!
               </Link>
             </div>
          )}

        </div>
      </div>

    </div>
  );
}