import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import RoomList from '../components/RoomList';
import ChatWindow from '../components/ChatWindow';
import NotificationBell from '../components/NotificationBell';
import ThemeToggle from '../components/ThemeToggle';

export default function Chat() {
  const { user, logout } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);

  const loadRooms = () => {
    api.get('/rooms').then((res) => setRooms(res.data.rooms));
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleCreateRoom = async (name) => {
    const res = await api.post('/rooms', { name });
    setRooms((prev) => [res.data.room, ...prev]);
    setActiveRoom(res.data.room);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-3 border-b
                          border-primary-100 dark:border-primary-800 bg-white dark:bg-primary-900">
        <div className="flex items-center gap-2">
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
            style={{ backgroundColor: user?.avatar_color }}
          >
            {user?.name?.[0]?.toUpperCase()}
          </span>
          <span className="text-sm font-medium">أهلاً، {user?.name} 👋</span>
        </div>

        <div className="flex items-center gap-2">
          <NotificationBell />
          <ThemeToggle />
          <button
            onClick={logout}
            className="text-sm text-primary-400 hover:text-rose-400 transition-colors px-2"
          >
            خروج 🚪
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 border-l border-primary-100 dark:border-primary-800 bg-white dark:bg-primary-900">
          <RoomList
            rooms={rooms}
            activeRoomId={activeRoom?.id}
            onSelectRoom={setActiveRoom}
            onCreateRoom={handleCreateRoom}
          />
        </aside>

        <main className="flex-1 flex bg-surface-light dark:bg-surface-dark">
          <ChatWindow room={activeRoom} />
        </main>
      </div>
    </div>
  );
}
