import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthContext";
import api from "../api/axios"; 

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const [socket, setSocket] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    
    if (!user) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
      setUnreadCount(0);
      return;
    }

    
    const socketInstance = io(import.meta.env.VITE_SOCKET_URL, {
      withCredentials: true,
      transports: ['websocket'] 
    });

    socketInstance.emit("join", user._id);

    
    socketInstance.on("notification", (data) => {
     

      setUnreadCount((prev) => prev + 1);
    });

    setSocket(socketInstance);

    
    const fetchUnreadCount = async () => {
      try {
        const res = await api.get("/notifications/unread-count");
       
        setUnreadCount(res.data.count || 0);
      } catch (err) {
        console.error("Failed to fetch notification count", err);
      }
    };
    fetchUnreadCount();

    
    return () => {
      socketInstance.disconnect();
    };
  }, [user]);

  
  const markAllReadLocally = () => setUnreadCount(0);

  return (
    <SocketContext.Provider value={{ socket, unreadCount, setUnreadCount, markAllReadLocally }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);