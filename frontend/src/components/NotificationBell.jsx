import React, { useEffect, useState, useRef } from 'react';
import api from '../api/api';
import { getSocket } from '../api/socket';

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  useEffect(() => {
    api.get('/notifications').then((res) => setNotifications(res.data.notifications));

    const socket = getSocket();
    if (!socket) return;

    const handleNewNotif = (notif) => {
      setNotifications((prev) => [notif, ...prev]);
    };

    socket.on('notification:new', handleNewNotif);
    return () => socket.off('notification:new', handleNewNotif);
  }, []);

  // 🖱️ إقفال الـ dropdown لو دوس بره
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpen = async () => {
    setOpen((s) => !s);
    if (!open && unreadCount > 0) {
      await api.patch('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={handleOpen}
        className="relative w-10 h-10 rounded-full flex items-center justify-center
                   bg-primary-100 dark:bg-primary-800 hover:bg-primary-200
                   dark:hover:bg-primary-700 transition-colors text-lg"
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute -top-1 -left-1 bg-rose-400 text-white text-[10px]
                            rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-72 bg-white dark:bg-primary-900 rounded-xl
                         shadow-lg border border-primary-100 dark:border-primary-800 z-50
                         max-h-80 overflow-y-auto">
          <div className="p-3 border-b border-primary-100 dark:border-primary-800">
            <p className="font-semibold text-sm">🔔 الإشعارات</p>
          </div>
          {notifications.length === 0 ? (
            <p className="text-center text-sm text-primary-400 p-4">
              📭 مفيش إشعارات لسه
            </p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className="p-3 border-b border-primary-50 dark:border-primary-800 text-sm
                           hover:bg-primary-50 dark:hover:bg-primary-800 transition-colors"
              >
                <p>{n.content}</p>
                <p className="text-xs text-primary-400 mt-1">
                  📍 {n.room_name} ·{' '}
                  {new Date(n.created_at).toLocaleTimeString('ar-EG', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
