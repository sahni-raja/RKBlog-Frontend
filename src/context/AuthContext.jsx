import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      
      const token = localStorage.getItem("token");

      try {
        
        const config = token 
          ? { headers: { Authorization: `Bearer ${token}` } } 
          : {};

      
        const res = await api.get("/auth/me", config);

        if (isMounted) {
          setUser(res.data.user || res.data); 
        }
      } catch (error) {
        console.log("Session restore failed", error);
        
        if (isMounted) {
          setUser(null);
          
          if (token && error.response?.status === 401) {
            localStorage.removeItem("token");
          }
        }
      } finally {
        if (isMounted) {
          
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

 
  const login = async (credentials, navigate) => {
    try {
      const res = await api.post("/auth/login", credentials);

      
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      
      setUser(res.data.user);

      toast.success("Logged in successfully");
      if (navigate) navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  
  const register = async (data, navigate) => {
    try {
      const res = await api.post("/auth/register", data);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      setUser(res.data.user);

      toast.success("Account created successfully");
      if (navigate) navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  
  const logout = async (navigate) => {
    try {
      
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error (harmless)", error);
    } finally {
      
      setUser(null);
      localStorage.removeItem("token");
      toast.success("Logged out");
      if (navigate) navigate("/login");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        setUser, 
      }}
    >
      {/* Show spinner while checking session to prevent "Login" flash */}
      {loading ? (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
           <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};