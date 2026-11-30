import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, LogOut, Sun, Moon } from 'lucide-react';
import { Input } from '../ui/input';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ExpensioLogo } from '../common/ExpensioLogo';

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
    <nav className="bg-[var(--bg-header)] border-b border-[var(--border-subtle)] sticky top-0 z-40 w-full shadow-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex justify-between items-center h-14 sm:h-16 gap-2 min-w-0">

          {/* Logo & Brand Title - Always Visible */}
          <div className="flex items-center gap-2 sm:gap-6 min-w-0 shrink-0">
            <Link to="/" className="focus:outline-none flex items-center">
              <ExpensioLogo size="sm" className="sm:hidden" />
              <ExpensioLogo size="md" className="hidden sm:inline-flex" />
            </Link>

            {/* Global Search */}
            <form onSubmit={handleGlobalSearch} className="hidden md:flex items-center relative w-64">
              <Search className="w-4 h-4 absolute left-3 text-[#64748B] dark:text-[#94A3B8]" />
              <Input
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search expenses..."
                className="pl-9 bg-[#F8FAFC] dark:bg-[#080D1B]/60 border-[var(--border-subtle)] text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus-visible:ring-blue-500/20 rounded-full h-9 text-xs sm:text-sm"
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
              className="h-8 sm:h-9 w-8 sm:w-9 rounded-full flex items-center justify-center border border-[var(--border-subtle)] bg-[#F8FAFC] dark:bg-[#162238] hover:bg-slate-100 dark:hover:bg-[#1B2940] text-[#64748B] dark:text-amber-400 transition-all cursor-pointer"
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
                  className="h-8 sm:h-9 px-2 sm:px-3.5 rounded-full border border-[var(--border-subtle)] bg-[#F8FAFC] dark:bg-[#162238] text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-1.5 text-xs font-bold max-w-[96px] sm:max-w-[170px] shrink-0"
                >
                  <div
                    style={{ backgroundColor: 'var(--accent-primary)', color: '#ffffff' }}
                    className="w-5 h-5 rounded-full font-black flex items-center justify-center text-[10px] shrink-0"
                  >
                    {userName.charAt(0).toUpperCase()}
                  </div>
                  <span className="truncate">{userName}</span>
                </div>

                {/* 2. Logout Button — Icon-only on narrow mobile, full pill on sm+ */}
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Logout Account"
                  title="Logout Account"
                  className="h-8 sm:h-9 w-8 sm:w-auto sm:px-3.5 rounded-full border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center gap-1.5 text-xs font-extrabold transition-all hover:bg-red-100 dark:hover:bg-red-900/50 active:scale-95 cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}
