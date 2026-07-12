import React from 'react';

export default function MessageBubble({ message, isMine }) {
  const time = new Date(message.created_at).toLocaleTimeString('ar-EG', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex ${isMine ? 'justify-start' : 'justify-end'} mb-2`}>
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm
          ${
            isMine
              ? 'bg-primary-500 text-white rounded-bl-sm'
              : 'bg-primary-50 dark:bg-primary-800 rounded-br-sm'
          }`}
      >
        {!isMine && (
          <p className="text-xs font-semibold text-primary-500 dark:text-primary-300 mb-1">
            {message.sender_name} 👤
          </p>
        )}
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        <p
          className={`text-[10px] mt-1 text-left ${
            isMine ? 'text-primary-100' : 'text-primary-400 dark:text-primary-500'
          }`}
        >
          {time}
        </p>
      </div>
    </div>
  );
}
