import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, Heart, MessageCircle, UserPlus, Trash2, CheckCircle } from "lucide-react";
import api from "../api/axios";
import Loading from "../components/Loading";
import toast from "react-hot-toast";
import { useSocket } from "../context/SocketContext";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Get socket functions to update the badge count locally
  const { markAllReadLocally, setUnreadCount } = useSocket();

  // 1. Fetch Notifications
  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // 2. Mark Single as Read
  const handleMarkAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      // Update local list
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
      // Decrement badge count
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error(err);
    }
  };

  // 3. Mark ALL as Read
  const handleMarkAllRead = async () => {
    try {
      await api.put("/notifications/read-all");
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      markAllReadLocally(); // Reset badge to 0
      toast.success("All marked as read");
    } catch (err) {
      toast.error("Failed to update");
    }
  };

  // 4. Delete Notification
  const handleDelete = async (id, e) => {
    e.stopPropagation(); // Prevent triggering click on the notification item
    try {
      await api.delete(`/notifications/${id}`);
      setNotifications(prev => prev.filter(n => n._id !== id));
      toast.success("Notification removed");
    } catch (err) {
      toast.error("Could not delete");
    }
  };

  // 5. Clear All
  const handleClearAll = async () => {
    if (!window.confirm("Are you sure you want to delete all notifications?")) return;
    try {
      await api.delete("/notifications");
      setNotifications([]);
      markAllReadLocally();
      toast.success("All notifications cleared");
    } catch (err) {
      toast.error("Failed to clear");
    }
  };

  if (loading) return <div className="mt-10"><Loading /></div>;

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl min-h-screen">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
          <Bell className="text-blue-600" /> Notifications
        </h1>
        {notifications.length > 0 && (
           <div className="flex gap-2">
             <button 
               onClick={handleMarkAllRead}
               className="text-sm font-semibold text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-800 px-3 py-1.5 rounded-lg transition"
             >
               Mark all read
             </button>
             <button 
               onClick={handleClearAll}
               className="text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-gray-800 px-3 py-1.5 rounded-lg transition"
             >
               Clear all
             </button>
           </div>
        )}
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
             <Bell className="mx-auto h-12 w-12 text-gray-300 mb-4" />
             <p className="text-gray-500 text-lg">No notifications yet</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div 
              key={notif._id}
              className={`relative group flex gap-4 p-4 rounded-xl border transition-all duration-200
                ${notif.isRead 
                  ? "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800" 
                  : "bg-blue-50 dark:bg-gray-800/50 border-blue-100 dark:border-blue-900 shadow-sm"
                }
              `}
              onClick={() => !notif.isRead && handleMarkAsRead(notif._id)}
            >
              {/* ICON TYPE */}
              <div className="mt-1">
                 {notif.type === 'like' && <div className="bg-red-100 text-red-500 p-2 rounded-full"><Heart size={20} fill="currentColor" /></div>}
                 {notif.type === 'comment' && <div className="bg-blue-100 text-blue-600 p-2 rounded-full"><MessageCircle size={20} /></div>}
                 {notif.type === 'follow' && <div className="bg-green-100 text-green-600 p-2 rounded-full"><UserPlus size={20} /></div>}
              </div>

              {/* CONTENT */}
              <div className="flex-1">
                 <div className="flex justify-between items-start">
                    <p className="text-gray-800 dark:text-gray-200 text-base">
                      <span className="font-bold text-black dark:text-white capitalize">
                        {notif.sender?.username || "Someone"}
                      </span>
                      {" "}
                      {notif.type === 'like' && "liked your post"}
                      {notif.type === 'comment' && "commented on your post"}
                      {notif.type === 'follow' && "started following you"}
                    </p>
                    
                    {/* DELETE BTN (Visible on hover) */}
                    <button 
                      onClick={(e) => handleDelete(notif._id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-opacity"
                      title="Delete notification"
                    >
                      <Trash2 size={18} />
                    </button>
                 </div>

                 {/* POST LINK OR PROFILE LINK */}
                 {notif.post && (
                   <Link 
                     to={`/post/${notif.post._id}`} 
                     className="text-sm text-blue-600 font-medium hover:underline mt-1 block w-fit"
                   >
                     View Post &rarr;
                   </Link>
                 )}
                 {notif.type === 'follow' && (
                   <Link 
                     to={`/profile/${notif.sender?._id}`}
                     className="text-sm text-blue-600 font-medium hover:underline mt-1 block w-fit"
                   >
                     View Profile &rarr;
                   </Link>
                 )}

                 <p className="text-xs text-gray-400 mt-2">
                   {new Date(notif.createdAt).toLocaleDateString()} • {new Date(notif.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 </p>
              </div>

              {/* READ INDICATOR DOT */}
              {!notif.isRead && (
                <div className="absolute top-4 right-4 w-2 h-2 bg-blue-600 rounded-full" title="Unread"></div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;