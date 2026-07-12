import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="w-10 h-10 rounded-full flex items-center justify-center
                 bg-primary-100 dark:bg-primary-800 hover:bg-primary-200
                 dark:hover:bg-primary-700 transition-colors text-lg"
      title={theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
