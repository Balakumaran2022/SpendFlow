import { Receipt } from 'lucide-react';

export function EmptyState({ title = "No expenses yet", description = "Add your first expense to get started." }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 sm:p-12 text-center rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700/70">
      <div className="bg-white dark:bg-slate-800 p-4 rounded-full shadow-xs border border-slate-100 dark:border-slate-700 mb-4">
        <Receipt className="w-8 h-8 text-slate-400 dark:text-slate-500" />
      </div>
      <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">{description}</p>
    </div>
  );
}
