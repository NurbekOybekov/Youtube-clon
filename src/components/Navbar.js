import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export const Navbar = ({ onToggleSidebar, onSearch, onResetHome }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useTheme();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (onSearch) {
      onSearch(trimmed);
    }
    navigate('/');
  };

  const handleLogoClick = () => {
    setQuery('');
    if (onResetHome) {
      onResetHome();
    }
  };

  return (
    <header className="flex items-center justify-between px-4 h-14 bg-white sticky top-0 z-50 border-b border-gray-100">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-full hover:bg-gray-100 cursor-pointer"
          type="button"
        >
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link to="/" onClick={handleLogoClick} className="flex items-center gap-1.5">
          <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">You</span>
          <span className="font-bold text-lg tracking-tight text-gray-900">Tube</span>
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center flex-1 max-w-xl mx-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Qidirish"
          className="w-full px-4 py-1.5 text-sm border border-gray-300 rounded-l-full focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="px-5 py-1.5 bg-gray-100 hover:bg-gray-200 border border-l-0 border-gray-300 rounded-r-full cursor-pointer"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
          </svg>
        </button>
      </form>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleDarkMode}
          title={darkMode ? "Oq rejimga o'tish" : "Qora rejimga o'tish"}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
        >
          {darkMode ? (
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          )}
        </button>

        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-semibold text-sm">
          U
        </div>
      </div>
    </header>
  );
};
