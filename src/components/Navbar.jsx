import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom'; 
import { Home, LogIn, UserPlus, Sun, Moon, PenSquare, LogOut, LayoutDashboard, Bell } from 'lucide-react'; 
import { useAuth } from '../context/AuthContext'; 
import { useSocket } from '../context/SocketContext';

export default function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const { user, logout } = useAuth();
  
  
  const { unreadCount } = useSocket() || { unreadCount: 0 }; 
  
  const navigate = useNavigate();
  const location = useLocation(); 

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleLogout = () => {
    logout(navigate);
  };

  const handleHomeClick = (e) => {
    if (location.pathname === "/") {
      e.preventDefault(); 
      window.scrollTo({ top: 0, behavior: "smooth" }); 
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 shadow-sm transition-colors duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo - Now scrolls to top if on home */}
        <Link 
          to="/" 
          onClick={handleHomeClick}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">RK</div>
          <span className="text-xl font-bold text-blue-600 tracking-tight">RKBlog</span>
        </Link>

        {/* Right Side Items */}
        <div className="flex items-center gap-4 md:gap-6">
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Home Link - Now scrolls to top if on home */}
          <Link 
            to="/" 
            onClick={handleHomeClick}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
          >
            <Home size={20} />
            <span className="hidden md:block">Home</span>
          </Link>

          {/* --- CONDITIONAL RENDERING START --- */}
          {user ? (
            <>
              {/* 🔔 NOTIFICATION BELL */}
              <Link 
                to="/notifications" 
                className="relative p-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-gray-900">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>

              <Link 
                to="/dashboard" 
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                <LayoutDashboard size={20} />
                <span className="hidden md:block">Dashboard</span>
              </Link>

              <Link 
                to="/write" 
                className="hidden md:flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                <PenSquare size={20} />
                <span className="hidden md:block">Write</span>
              </Link>

              <div className="flex items-center gap-3 pl-4 border-l border-gray-300 dark:border-gray-700">
                <Link to="/dashboard" className="hidden lg:block text-sm font-bold text-gray-900 dark:text-white hover:text-blue-600 cursor-pointer truncate max-w-[100px]">
                  Hi, {user.username || "User"}
                </Link>
                
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-500 font-medium transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                <LogIn size={20} />
                <span className="hidden md:block">Login</span>
              </Link>

              <Link 
                to="/register" 
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <UserPlus size={18} />
                <span className="hidden md:block">Register</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
