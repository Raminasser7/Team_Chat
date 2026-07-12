import React, { useState } from 'react';

export default function RoomList({ rooms, activeRoomId, onSelectRoom, onCreateRoom }) {
  const [newRoomName, setNewRoomName] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    onCreateRoom(newRoomName.trim());
    setNewRoomName('');
    setShowForm(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-primary-100 dark:border-primary-800">
        <h2 className="font-semibold text-primary-700 dark:text-primary-200">
          💬 الرومات
        </h2>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="w-7 h-7 rounded-full bg-primary-500 text-white text-sm hover:bg-primary-600 transition-colors"
          title="روم جديد"
        >
          ➕
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="p-3 border-b border-primary-100 dark:border-primary-800">
          <input
            autoFocus
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            placeholder="اسم الروم الجديد..."
            className="w-full px-3 py-2 rounded-lg text-sm bg-primary-50 dark:bg-primary-900
                       border border-primary-200 dark:border-primary-700 outline-none
                       focus:ring-2 focus:ring-primary-400"
          />
        </form>
      )}

      <div className="flex-1 overflow-y-auto">
        {rooms.length === 0 && (
          <p className="text-sm text-primary-400 dark:text-primary-500 p-4 text-center">
            🌱 مفيش رومات لسه، اعمل واحد جديد
          </p>
        )}
        {rooms.map((room) => (
          <button
            key={room.id}
            onClick={() => onSelectRoom(room)}
            className={`w-full text-right px-4 py-3 flex items-center gap-2 transition-colors
              ${
                activeRoomId === room.id
                  ? 'bg-primary-100 dark:bg-primary-800'
                  : 'hover:bg-primary-50 dark:hover:bg-primary-900'
              }`}
          >
            <span>🔷</span>
            <div className="flex-1 text-right">
              <p className="text-sm font-medium">{room.name}</p>
              <p className="text-xs text-primary-400 dark:text-primary-500">
                👥 {room.members_count} عضو
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
