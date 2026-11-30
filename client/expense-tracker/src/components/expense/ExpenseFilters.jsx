import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { 
  Search, 
  Tag, 
  Calendar, 
  Utensils, 
  Plane, 
  ShoppingBag, 
  FileText, 
  HeartPulse, 
  Film, 
  MoreHorizontal,
  X
} from "lucide-react";
import { getLocalDateString } from "@/lib/utils";

export function ExpenseFilters({ 
  filters = { search: '', category: 'All Categories', timeframe: 'All Time', fromDate: '', toDate: '' }, 
  setFilters = () => {},
  extraCategories = []
}) {
  let storedCustomCats = [];
  try {
    storedCustomCats = JSON.parse(localStorage.getItem('spendflow_custom_cats') || '[]');
  } catch {
    storedCustomCats = [];
  }

  const defaultCatNames = ['Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Others'];
  const customCats = [...new Set([...storedCustomCats, ...extraCategories])].filter(
    c => c && !defaultCatNames.includes(c)
  );

  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.category !== 'All Categories' ||
    filters.timeframe !== 'All Time';

  const handleReset = () => {
    setFilters({
      search: '',
      category: 'All Categories',
      timeframe: 'All Time',
      specificDate: '',
      fromDate: '',
      toDate: ''
    });
  };

  return (
    <div className="flex flex-col gap-3 bg-white dark:bg-slate-800/90 p-3.5 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 shadow-xs mb-5 transition-colors">
      
      <div className="flex flex-col gap-2.5 md:flex-row md:items-center justify-between">
        {/* Search Input */}
        <div className="relative w-full md:w-72 lg:w-80 flex-shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search expenses..."
            className="pl-10 pr-8 bg-slate-50 dark:bg-slate-900 border-slate-200/80 dark:border-slate-700 focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500 rounded-xl h-11 text-slate-800 dark:text-slate-100 text-sm font-medium transition-all"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => setFilters({ ...filters, search: '' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dropdowns Section */}
        <div className="grid grid-cols-2 md:flex items-center gap-2 w-full md:w-auto">
          {/* Category Dropdown */}
          <Select 
            value={filters.category} 
            onValueChange={(val) => setFilters({ ...filters, category: val })}
          >
            <SelectTrigger className="w-full md:w-44 bg-slate-50 dark:bg-slate-900 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100/70 dark:hover:bg-slate-800 rounded-xl h-11 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium transition-colors shadow-none px-3">
              <div className="flex items-center gap-2 truncate">
                <Tag className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <SelectValue placeholder="All Categories" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-slate-900 z-[100] shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl p-1.5 min-w-[200px]">
              <SelectItem value="All Categories" className="rounded-xl font-semibold cursor-pointer py-2 px-3 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-blue-700 dark:text-blue-400">
                <span className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  All Categories
                </span>
              </SelectItem>
              <SelectItem value="Food" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-amber-500" />
                  Food
                </span>
              </SelectItem>
              <SelectItem value="Travel" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">
                  <Plane className="w-4 h-4 text-sky-500" />
                  Travel
                </span>
              </SelectItem>
              <SelectItem value="Shopping" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-pink-500" />
                  Shopping
                </span>
              </SelectItem>
              <SelectItem value="Bills" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-500" />
                  Bills
                </span>
              </SelectItem>
              <SelectItem value="Health" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">
                  <HeartPulse className="w-4 h-4 text-red-500" />
                  Health
                </span>
              </SelectItem>
              <SelectItem value="Entertainment" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-purple-500" />
                  Entertainment
                </span>
              </SelectItem>
              <SelectItem value="Others" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">
                  <MoreHorizontal className="w-4 h-4 text-slate-500" />
                  Others
                </span>
              </SelectItem>
              {customCats.map(cat => (
                <SelectItem key={cat} value={cat} className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                  <span className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-indigo-500" />
                    {cat}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Timeframe Dropdown */}
          <Select
            value={filters.timeframe}
            onValueChange={(val) => setFilters({
              ...filters,
              timeframe: val,
              specificDate: val === 'specific_date' ? (filters.specificDate || getLocalDateString()) : '',
              fromDate: val === 'custom' ? (filters.fromDate || getLocalDateString()) : '',
              toDate: val === 'custom' ? (filters.toDate || getLocalDateString()) : ''
            })}
          >
            <SelectTrigger className="w-full md:w-44 bg-slate-50 dark:bg-slate-900 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100/70 dark:hover:bg-slate-800 rounded-xl h-11 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium transition-colors shadow-none px-3">
              <div className="flex items-center gap-2 truncate">
                <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                <span className="truncate">
                  {{
                    'All Time': 'All Time',
                    today: 'Today',
                    yesterday: 'Yesterday',
                    week: 'Past 7 Days',
                    past30: 'Past 30 Days',
                    month: 'This Month',
                    year: 'This Year',
                    specific_date: 'Specific Date',
                    custom: 'Custom Range',
                  }[filters.timeframe] || 'All Time'}
                </span>
              </div>
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-slate-900 z-[100] shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl p-1.5 min-w-[185px]">
              <SelectItem value="All Time" className="rounded-xl font-semibold cursor-pointer py-2 px-3 hover:bg-purple-50 dark:hover:bg-purple-950/40 text-purple-700 dark:text-purple-400">
                All Time
              </SelectItem>
              <SelectItem value="today" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                Today
              </SelectItem>
              <SelectItem value="yesterday" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                Yesterday
              </SelectItem>
              <SelectItem value="week" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                Past 7 Days
              </SelectItem>
              <SelectItem value="past30" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                Past 30 Days
              </SelectItem>
              <SelectItem value="month" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                This Month
              </SelectItem>
              <SelectItem value="year" className="rounded-xl cursor-pointer py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                This Year
              </SelectItem>
              <SelectItem value="specific_date" className="rounded-xl font-semibold cursor-pointer py-2 px-3 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-blue-600 dark:text-blue-400">
                Specific Date
              </SelectItem>
              <SelectItem value="custom" className="rounded-xl font-semibold cursor-pointer py-2 px-3 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-blue-600 dark:text-blue-400">
                Custom Date Range
              </SelectItem>
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="hidden md:inline-flex items-center gap-1 px-3 h-11 rounded-xl text-xs font-semibold text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 bg-slate-100/70 dark:bg-slate-900 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer shrink-0"
              title="Clear all filters"
            >
              <X className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Specific Date Picker */}
      {filters.timeframe === 'specific_date' && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-700/60">
          <label htmlFor="filter-specific-date" className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            Select Date
          </label>
          <Input
            id="filter-specific-date"
            type="date"
            value={filters.specificDate || ''}
            max={getLocalDateString()}
            onChange={(e) => setFilters({ ...filters, specificDate: e.target.value })}
            className="h-10 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 sm:w-48"
          />
        </div>
      )}

      {/* Custom Date Range Pickers */}
      {filters.timeframe === 'custom' && (
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-700/60">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <label htmlFor="filter-from" className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              From
            </label>
            <Input
              id="filter-from"
              type="date"
              value={filters.fromDate || ''}
              max={filters.toDate || getLocalDateString()}
              onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
              className="h-10 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 sm:w-40"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <label htmlFor="filter-to" className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              To
            </label>
            <Input
              id="filter-to"
              type="date"
              value={filters.toDate || ''}
              min={filters.fromDate || undefined}
              max={getLocalDateString()}
              onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
              className="h-10 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 sm:w-40"
            />
          </div>
        </div>
      )}

      {hasActiveFilters && (
        <div className="flex md:hidden justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:text-red-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900"
          >
            <X className="w-3 h-3" />
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
