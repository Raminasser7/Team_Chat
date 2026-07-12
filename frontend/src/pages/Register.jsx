import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || '❌ حصل خطأ، حاول تاني');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-light dark:bg-surface-dark px-4">
      <div className="absolute top-4 left-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm bg-white dark:bg-primary-900 rounded-2xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-center mb-1">💬 Team Chat</h1>
        <p className="text-center text-sm text-primary-400 mb-6">
          ✨ يلا نبدأ، اعمل حسابك
        </p>

        {error && (
          <p className="bg-rose-50 text-rose-500 text-sm rounded-lg px-3 py-2 mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="👤 الاسم"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 rounded-lg text-sm bg-primary-50 dark:bg-primary-800
                       border border-primary-200 dark:border-primary-700 outline-none
                       focus:ring-2 focus:ring-primary-400"
          />
          <input
            type="email"
            required
            placeholder="📧 الإيميل"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg text-sm bg-primary-50 dark:bg-primary-800
                       border border-primary-200 dark:border-primary-700 outline-none
                       focus:ring-2 focus:ring-primary-400"
          />
          <input
            type="password"
            required
            placeholder="🔒 الباسورد (6 حروف على الأقل)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg text-sm bg-primary-50 dark:bg-primary-800
                       border border-primary-200 dark:border-primary-700 outline-none
                       focus:ring-2 focus:ring-primary-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white
                       text-sm font-medium transition-colors disabled:opacity-50"
          >
            {loading ? '⏳ جاري الإنشاء...' : '🎉 إنشاء الحساب'}
          </button>
        </form>

        <p className="text-center text-sm text-primary-400 mt-6">
          عندك حساب بالفعل؟{' '}
          <Link to="/login" className="text-primary-600 dark:text-primary-300 font-medium">
            سجل دخول 🔑
          </Link>
        </p>
      </div>
    </div>
  );
}
