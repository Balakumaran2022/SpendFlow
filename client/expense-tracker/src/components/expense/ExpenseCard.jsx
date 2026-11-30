import { useState } from 'react';
import { Edit2, Trash2, Tag, Calendar, Clock, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

export function ExpenseCard({ expense, onEdit, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Extract first two letters for avatar
  const initials = expense.title ? expense.title.substring(0, 2).toUpperCase() : 'EX';

  // Format Date and Time
  const dateObj = new Date(expense.date || expense.createdAt || Date.now());
  
  const formattedDate = dateObj.toLocaleDateString('en-IN', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric' 
  });

  const formattedTime = dateObj.toLocaleTimeString('en-IN', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  return (
    <Card className="rounded-2xl border border-slate-200/70 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-blue-200 dark:hover:border-slate-700 transition-all duration-200 p-3.5 sm:p-5 mb-2.5 sm:mb-3 bg-white dark:bg-slate-800/90 group flex flex-col gap-2.5 sm:gap-3">
      <div className="flex items-start justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          <div className="w-11 h-11 sm:w-13 sm:h-13 flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/60 dark:to-indigo-950/60 text-blue-700 dark:text-blue-400 rounded-2xl font-bold text-sm sm:text-base shadow-inner border border-blue-100/60 dark:border-blue-900/40">
            {initials}
          </div>
          <div className="space-y-1 min-w-0 flex-1">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm sm:text-base tracking-tight truncate leading-tight">
              {expense.title}
            </h3>
            
            {/* Meta Tags: Date & Time Timestamp + Category */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-medium pt-0.5">
              <span className="flex items-center gap-1 bg-slate-100/90 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg">
                <Calendar className="w-3 h-3 text-blue-500" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 px-2 py-0.5 sm:py-1 rounded-lg">
                <Clock className="w-3 h-3 text-blue-500" />
                {formattedTime}
              </span>
              <span className="flex items-center gap-1 bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg capitalize">
                <Tag className="w-3 h-3 text-purple-500" />
                {expense.category}
              </span>
            </div>
          </div>
        </div>

        {/* Right side: Amount & Action Buttons */}
        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-1.5 sm:gap-3 flex-shrink-0">
          <span className="font-black text-base sm:text-xl text-slate-900 dark:text-slate-100 tracking-tight">
            ₹{Number(expense.amount || 0).toLocaleString('en-IN')}
          </span>
          
          <div className="flex items-center gap-0.5 sm:gap-1">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => onEdit?.(expense)}
              className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl h-8 w-8 sm:h-9 sm:w-9"
              title="Edit Expense"
            >
              <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => onDelete?.(expense._id || expense.id)}
              className="text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl h-8 w-8 sm:h-9 sm:w-9"
              title="Delete Expense"
            >
              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Notes / Description Section */}
      {expense.description && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/50 mt-0.5">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full text-left flex items-start gap-2 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100/80 dark:hover:bg-slate-900 p-2.5 rounded-xl text-xs text-slate-700 dark:text-slate-300 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className={isExpanded ? "whitespace-pre-wrap leading-relaxed" : "truncate text-slate-600 dark:text-slate-400"}>
                {expense.description}
              </p>
            </div>
            <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-[11px] font-semibold flex-shrink-0 self-center">
              <span>{isExpanded ? "Less" : "More"}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </div>
          </button>
        </div>
      )}
    </Card>
  );
}
