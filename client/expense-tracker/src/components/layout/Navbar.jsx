import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LogOut, Wallet, Sun, Moon } from 'lucide-react';
import { Input } from '../ui/input';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const [globalSearch, setGlobalSearch] = useState('');
  const userName = user?.name || user?.email?.split('@')[0] || 'User';

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    navigate(globalSearch.trim() ? `/expenses?q=${encodeURIComponent(globalSearch.trim())}` : '/expenses');
  };

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 w-full shadow-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6">
        <div className="flex justify-between items-center h-14 sm:h-16 gap-2">
          
          {/* Logo & Brand Title - Always Visible */}
          <div className="flex items-center gap-2 sm:gap-6 shrink-0">
            <div className="flex items-center gap-2">
              <div
                style={{ background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', color: '#ffffff' }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/30 shrink-0"
              >
                <Wallet className="w-5 h-5 stroke-[2.5]" style={{ color: '#ffffff' }} />
              </div>
              <span className="text-base sm:text-xl font-extrabold tracking-tight"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                SpendFlow
              </span>
            </div>

            {/* Global Search */}
            <form onSubmit={handleGlobalSearch} className="hidden md:flex items-center relative w-64">
              <Search className="w-4 h-4 absolute left-3 text-slate-400" />
              <Input 
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search expenses..." 
                className="pl-9 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus-visible:ring-blue-500/20 rounded-full h-9 text-xs sm:text-sm"
              />
            </form>
          </div>
          
          {/* Right Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Theme toggle — Lucide icon only */}
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
              className="h-8 sm:h-9 w-8 sm:w-9 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-amber-400 transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {user && (
              <>
                {/* 1. User Profile Pill */}
                <div 
                  className="h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center gap-1.5 text-xs font-bold max-w-[120px] sm:max-w-[170px] shrink-0"
                >
                  <div 
                    style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
                    className="w-5 h-5 rounded-full font-black flex items-center justify-center text-[10px] shrink-0"
                  >
                    {userName.charAt(0).toUpperCase()}
                  </div>
                  <span className="truncate">{userName}</span>
                </div>

                {/* 2. Logout Button */}
                <button
                  type="button"
                  onClick={logout}
                  title="Logout Account"
                  className="h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-full border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center gap-1.5 text-xs font-extrabold transition-all hover:bg-red-100 dark:hover:bg-red-900/50 active:scale-95 cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}
