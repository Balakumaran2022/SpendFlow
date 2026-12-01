import { Link, useLocation } from 'react-router-dom';
import { Home, Receipt, PieChart, Trash2, Plus, LogOut, PiggyBank, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '../../context/AuthContext';

export function Sidebar({ onAddExpense }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', icon: Home,      path: '/' },
    { name: 'Expenses',  icon: Receipt,   path: '/expenses' },
    { name: 'Reports',   icon: PieChart,  path: '/reports' },
    { name: 'Budget',    icon: PiggyBank, path: '/budget' },
    { name: 'Bulk Delete',icon: Trash2,   path: '/bulk-delete' },
    { name: 'Appearance & Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-[var(--bg-sidebar)] border-r border-[var(--border-subtle)] hidden md:flex flex-col min-h-[calc(100vh-4rem)] p-4 justify-between transition-colors duration-200">
      <div className="space-y-4">
        {/* Add Expense Desktop Sidebar Action */}
        <button
          type="button"
          onClick={onAddExpense}
          style={{ backgroundColor: 'var(--accent-primary)', color: '#ffffff' }}
          className="w-full py-3 px-4 rounded-xl font-bold text-sm shadow-md hover:opacity-95 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer border-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" style={{ color: '#ffffff' }} />
          <span>New Expense</span>
        </button>

        <nav className="space-y-1.5 pt-2">
          <div className="px-3 py-1.5 text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
            Navigation
          </div>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                style={isActive ? { backgroundColor: 'var(--accent-primary)', color: '#ffffff' } : undefined}
                className={cn(
                  "flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all font-semibold text-sm group",
                  isActive 
                    ? "text-white shadow-md" 
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-slate-100/70 dark:hover:bg-[#162238]"
                )}
              >
                <item.icon className={cn(
                  "w-4 h-4 transition-transform group-hover:scale-110",
                  isActive ? "text-white" : "text-[var(--text-muted)] group-hover:text-[var(--text-main)]"
                )} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout option in sidebar footer */}
      {user && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-bold transition-all hover:bg-red-100 dark:hover:bg-red-900/60 cursor-pointer"
          >
            <LogOut className="w-4 h-4 stroke-[2.5]" />
            <span>Logout Account</span>
          </button>
        </div>
      )}
    </aside>
  );
}
