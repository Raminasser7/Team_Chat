import React, { useEffect, useRef, useState } from 'react';
import { getSocket } from '../api/socket';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import MessageBubble from './MessageBubble';

export default function ChatWindow({ room }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typingUsers, setTypingUsers] = useState({});
  const bottomRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // 📜 تحميل الرسائل القديمة لما نفتح الروم
  useEffect(() => {
    if (!room) return;
    setMessages([]);

    api.get(`/rooms/${room.id}/messages`).then((res) => {
      setMessages(res.data.messages);
    });

    const socket = getSocket();
    socket.emit('room:join', room.id);

    return () => {
      socket.emit('room:leave', room.id);
    };
  }, [room]);

  // 🔌 الاستماع للرسائل الجديدة realtime
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const handleNewMessage = (msg) => {
      if (msg.room_id === room.id) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    const handleTyping = ({ userId, name, isTyping }) => {
      setTypingUsers((prev) => {
        const updated = { ...prev };
        if (isTyping) updated[userId] = name;
        else delete updated[userId];
        return updated;
      });
    };

    socket.on('message:new', handleNewMessage);
    socket.on('typing:update', handleTyping);

    return () => {
      socket.off('message:new', handleNewMessage);
      socket.off('typing:update', handleTyping);
    };
  }, [room]);

  // ⬇️ Scroll لآخر رسالة
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const socket = getSocket();
    socket.emit('message:send', { roomId: room.id, content: input.trim() });
    socket.emit('typing:stop', room.id);
    setInput('');
  };

  const handleTypingChange = (value) => {
    setInput(value);
    const socket = getSocket();

    socket.emit('typing:start', room.id);
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('typing:stop', room.id);
    }, 1500);
  };

  if (!room) {
    return (
      <div className="flex-1 flex items-center justify-center text-primary-400 dark:text-primary-500">
        <p>👈 اختار روم عشان تبدأ الشات</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-primary-100 dark:border-primary-800 flex items-center gap-2">
        <span>🔷</span>
        <h3 className="font-semibold">{room.name}</h3>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="text-center text-sm text-primary-400 dark:text-primary-500 mt-8">
            ✨ ابدأ أول رسالة في الروم
          </p>
        )}
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isMine={msg.sender_id === user.id} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Typing indicator */}
      {Object.keys(typingUsers).length > 0 && (
        <p className="px-4 text-xs text-primary-400 dark:text-primary-500 pb-1">
          ✍️ {Object.values(typingUsers).join('، ')} بيكتب دلوقتي...
        </p>
      )}

      {/* Input */}
      <form onSubmit={handleSend} className="p-3 border-t border-primary-100 dark:border-primary-800 flex gap-2">
        <input
          value={input}
          onChange={(e) => handleTypingChange(e.target.value)}
          placeholder="اكتب رسالتك... (استخدم @اسم عشان تعمل mention)"
          className="flex-1 px-4 py-2 rounded-full text-sm bg-primary-50 dark:bg-primary-900
                     border border-primary-200 dark:border-primary-700 outline-none
                     focus:ring-2 focus:ring-primary-400"
        />
        <button
          type="submit"
          className="w-10 h-10 rounded-full bg-primary-500 hover:bg-primary-600 text-white
                     flex items-center justify-center transition-colors"
        >
          🚀
        </button>
      </form>
    </div>
  );
}
