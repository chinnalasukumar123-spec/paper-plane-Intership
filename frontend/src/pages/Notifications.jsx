import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Bell, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  Check, 
  RefreshCw, 
  Trash2,
  MailOpen
} from 'lucide-react';
import { api } from '../services/api';

export function Notifications({ addToast }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNotifications = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setRefreshing(true);
    
    try {
      const res = await api.get('/auth/notifications');
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
      addToast('Failed to fetch notifications list.', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await api.post(`/auth/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: 1 } : n));
      addToast('Notification marked as read.', 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to mark notification as read.', 'error');
    }
  };

  const handleMarkAllAsRead = async () => {
    const unread = notifications.filter(n => !n.is_read);
    if (unread.length === 0) return;
    
    try {
      await Promise.all(unread.map(n => api.post(`/auth/notifications/${n.id}/read`)));
      setNotifications(notifications.map(n => ({ ...n, is_read: 1 })));
      addToast('All notifications marked as read.', 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to clear notifications.', 'error');
    }
  };

  const getNotifIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-rose-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <RefreshCw className="animate-spin h-7 w-7 text-gray-500" />
      </div>
    );
  }

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white font-sans flex items-center gap-2">
            <Bell className="h-6 w-6 text-blue-600" />
            Inbox & Alerts
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            You have <strong className="text-blue-600 font-semibold">{unreadCount} unread</strong> notifications waiting for attention.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchNotifications(true)}
            disabled={refreshing}
            className="p-2 border border-gray-200 dark:border-gray-700 text-gray-500 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 transition"
            title="Refresh alerts list"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
          
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-gray-250 dark:border-gray-750 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 rounded-lg text-sm font-medium shadow-xs transition"
            >
              <MailOpen className="h-4 w-4" />
              Mark All Read
            </button>
          )}
        </div>
      </div>

      {/* Notifications list */}
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-12 text-center text-gray-400">
            <Bell className="h-10 w-10 text-gray-300 mx-auto mb-2" />
            <p className="text-sm">You are completely caught up! No recent alerts.</p>
          </div>
        ) : (
          notifications.map((n) => (
            <div 
              key={n.id} 
              className={`bg-white dark:bg-gray-800 border rounded-xl p-4 flex items-start justify-between gap-4 transition-all duration-200 shadow-xs ${
                n.is_read 
                  ? 'border-gray-150 dark:border-gray-700/50 opacity-75' 
                  : 'border-blue-200 dark:border-blue-900 bg-blue-50/5 dark:bg-blue-950/5'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 shrink-0">
                  {getNotifIcon(n.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-gray-950 dark:text-white text-sm">{n.title}</h4>
                    {!n.is_read && (
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-350 mt-1 leading-relaxed">{n.message}</p>
                  <span className="block text-[10px] text-gray-400 font-mono mt-2">
                    {n.created_at ? new Date(n.created_at).toLocaleString() : 'Just now'}
                  </span>
                </div>
              </div>

              {!n.is_read && (
                <button
                  onClick={() => handleMarkAsRead(n.id)}
                  className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-blue-600 rounded-lg transition"
                  title="Mark as read"
                >
                  <Check className="h-4 w-4" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
