import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BulkDeleteSkeleton } from "../components/common/Loader";
import { 
  Trash2, 
  Calendar, 
  CheckSquare, 
  Square, 
  AlertTriangle, 
  Filter, 
  RefreshCw, 
  Tag, 
  Search,
  Check
} from "lucide-react";
import { fetchExpenses, bulkDeleteExpenses, deleteExpense, getCachedExpensesLocally } from "../services/api";

export default function BulkDelete() {
  const [expenses, setExpenses] = useState(() => getCachedExpensesLocally());
  const [loading, setLoading] = useState(() => expenses.length === 0);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [notification, setNotification] = useState(null);

  const loadExpenses = async (force = false) => {
    try {
      const response = await fetchExpenses(force);
      if (response.data) {
        setExpenses(response.data);
      }
    } catch (error) {
      console.error("Error loading expenses for bulk delete:", error);
      showNotification("Failed to load expenses. Please check network connection.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Preset Date Handlers
  const handleQuickPreset = (type) => {
    const today = new Date();
    const formatDateStr = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };

    if (type === 'today') {
      const str = formatDateStr(today);
      setFromDate(str);
      setToDate(str);
    } else if (type === 'yesterday') {
      const yest = new Date(today);
      yest.setDate(yest.getDate() - 1);
      const str = formatDateStr(yest);
      setFromDate(str);
      setToDate(str);
    } else if (type === 'week') {
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      setFromDate(formatDateStr(weekAgo));
      setToDate(formatDateStr(today));
    } else if (type === 'month') {
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      setFromDate(formatDateStr(firstDay));
      setToDate(formatDateStr(today));
    } else if (type === 'clear') {
      setFromDate('');
      setToDate('');
      setSelectedCategory('All');
      setSearchQuery('');
    }
  };

  // Filter expenses by Date range, Category, and Search query
  const filteredExpenses = useMemo(() => {
    return expenses.filter(item => {
      if (fromDate) {
        const itemDate = new Date(item.date);
        const [y, m, d] = fromDate.split('-').map(Number);
        const start = new Date(y, m - 1, d, 0, 0, 0, 0);
        if (itemDate < start) return false;
      }

      if (toDate) {
        const itemDate = new Date(item.date);
        const [y, m, d] = toDate.split('-').map(Number);
        const end = new Date(y, m - 1, d, 23, 59, 59, 999);
        if (itemDate > end) return false;
      }

      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title?.toLowerCase().includes(query);
        const matchesDesc = item.description?.toLowerCase().includes(query);
        const matchesCategory = item.category?.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesCategory) return false;
      }

      return true;
    });
  }, [expenses, fromDate, toDate, selectedCategory, searchQuery]);

  const allFilteredIds = useMemo(() => filteredExpenses.map(exp => exp._id || exp.id), [filteredExpenses]);

  const isAllSelected = useMemo(() => {
    if (allFilteredIds.length === 0) return false;
    return allFilteredIds.every(id => selectedIds.includes(id));
  }, [allFilteredIds, selectedIds]);

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds(prev => prev.filter(id => !allFilteredIds.includes(id)));
    } else {
      const merged = Array.from(new Set([...selectedIds, ...allFilteredIds]));
      setSelectedIds(merged);
    }
  };

  const toggleSelectItem = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const totalFilteredAmount = useMemo(() => {
    return filteredExpenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [filteredExpenses]);

  const selectedExpenses = useMemo(() => {
    return expenses.filter(item => selectedIds.includes(item._id || item.id));
  }, [expenses, selectedIds]);

  const totalSelectedAmount = useMemo(() => {
    return selectedExpenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [selectedExpenses]);

  const handleDeleteSingle = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await deleteExpense(id);
      setSelectedIds(prev => prev.filter(item => item !== id));
      showNotification("Expense deleted successfully!");
      loadExpenses(true);
    } catch (err) {
      showNotification("Failed to delete expense.", "error");
    }
  };

  const handleConfirmBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    setIsDeleting(true);
    try {
      const res = await bulkDeleteExpenses(selectedIds);
      showNotification(`Successfully deleted ${res.deletedCount || selectedIds.length} expenses!`);
      setSelectedIds([]);
      setShowConfirmModal(false);
      await loadExpenses(true);
    } catch (err) {
      console.error("Bulk delete failed:", err);
      showNotification(`Bulk delete failed: ${err.message || 'Server error'}`, "error");
    } finally {
      setIsDeleting(false);
    }
  };

  // Merge default categories with any custom categories present in DB
  const categories = useMemo(() => {
    const defaults = ["Food", "Travel", "Shopping", "Bills", "Health", "Entertainment", "Others"];
    const fromDb = expenses.map(e => e.category).filter(Boolean);
    return ["All", ...Array.from(new Set([...defaults, ...fromDb]))];
  }, [expenses]);

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 py-4 sm:py-8 space-y-4 sm:space-y-6 pb-24 md:pb-8">
      
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed top-4 left-4 right-4 sm:left-auto sm:right-4 z-50 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-semibold transition-all animate-in fade-in slide-in-from-top-3 ${
          notification.type === 'error' ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'
        }`}>
          {notification.type === 'error' ? <AlertTriangle className="w-5 h-5 shrink-0" /> : <Check className="w-5 h-5 shrink-0" />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-red-100 dark:bg-red-950/50 border border-red-200/70 dark:border-red-900/40 p-2.5 sm:p-3 rounded-2xl text-red-600 dark:text-red-400 shadow-xs shrink-0">
            <Trash2 className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              Bulk Delete
            </h1>
            <p className="text-[#64748B] dark:text-[#94A3B8] text-xs sm:text-sm">
              Filter by date or category, select records, and remove them permanently.
            </p>
          </div>
        </div>

        <Button 
          variant="outline" 
          onClick={() => loadExpenses(true)} 
          disabled={loading}
          className="self-end sm:self-auto rounded-xl gap-1.5 text-xs sm:text-sm text-[#0F172A] dark:text-[#F8FAFC] bg-white dark:bg-[#162238] hover:bg-slate-50 dark:hover:bg-[#1B2940] border-[var(--border-subtle)] h-9 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </Button>
      </div>

      {/* Date Filter & Options Card */}
      <Card className="pt-0 rounded-2xl border border-[var(--border-subtle)] shadow-xs bg-white dark:bg-[#162238] overflow-hidden">
        <CardHeader className="bg-[#F8FAFC] dark:bg-[#101A2D] border-b border-[var(--border-subtle)] p-4 sm:p-5">
          <CardTitle className="text-sm sm:text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] shrink-0" />
            Filter Expenses by Date & Category
          </CardTitle>
          <CardDescription className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Select date range to view all matching transactions.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            
            {/* From Date */}
            <div className="col-span-1">
              <label className="block text-[11px] sm:text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#2563EB] dark:text-[#3B82F6] shrink-0" />
                From Date
              </label>
              <Input 
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="rounded-xl bg-[#F8FAFC] dark:bg-[#101A2D] border-[var(--border-subtle)] text-[#0F172A] dark:text-[#F8FAFC] text-xs sm:text-sm h-10 px-2.5 sm:px-3 focus-visible:ring-blue-500/20 cursor-pointer"
              />
            </div>

            {/* To Date */}
            <div className="col-span-1">
              <label className="block text-[11px] sm:text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#2563EB] dark:text-[#3B82F6] shrink-0" />
                To Date
              </label>
              <Input 
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="rounded-xl bg-[#F8FAFC] dark:bg-[#101A2D] border-[var(--border-subtle)] text-[#0F172A] dark:text-[#F8FAFC] text-xs sm:text-sm h-10 px-2.5 sm:px-3 focus-visible:ring-blue-500/20 cursor-pointer"
              />
            </div>

            {/* Category Dropdown */}
            <div className="col-span-1">
              <label className="block text-[11px] sm:text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Tag className="w-3 h-3 text-[#2563EB] dark:text-[#3B82F6] shrink-0" />
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-10 px-2.5 sm:px-3 rounded-xl border border-[var(--border-subtle)] bg-[#F8FAFC] dark:bg-[#101A2D] text-xs sm:text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Search Input */}
            <div className="col-span-1">
              <label className="block text-[11px] sm:text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Search className="w-3 h-3 text-[#2563EB] dark:text-[#3B82F6] shrink-0" />
                Search
              </label>
              <Input 
                type="text"
                placeholder="Title, desc..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-xl bg-[#F8FAFC] dark:bg-[#101A2D] border-[var(--border-subtle)] text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] text-xs sm:text-sm h-10 px-2.5 sm:px-3"
              />
            </div>

          </div>

          {/* Quick Range Presets */}
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
            <span className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8] mr-1 w-full sm:w-auto">Presets:</span>
            <Button size="sm" variant="ghost" onClick={() => handleQuickPreset('today')} className="rounded-xl text-xs h-8 px-3 bg-slate-100 dark:bg-[#1B2940] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Today
            </Button>
            <Button size="sm" variant="ghost" onClick={() => handleQuickPreset('yesterday')} className="rounded-xl text-xs h-8 px-3 bg-slate-100 dark:bg-[#1B2940] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Yesterday
            </Button>
            <Button size="sm" variant="ghost" onClick={() => handleQuickPreset('week')} className="rounded-xl text-xs h-8 px-3 bg-slate-100 dark:bg-[#1B2940] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Last 7 Days
            </Button>
            <Button size="sm" variant="ghost" onClick={() => handleQuickPreset('month')} className="rounded-xl text-xs h-8 px-3 bg-slate-100 dark:bg-[#1B2940] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              This Month
            </Button>
            <Button size="sm" variant="ghost" onClick={() => handleQuickPreset('clear')} className="rounded-xl text-xs h-8 px-3 text-[#64748B] dark:text-[#94A3B8] hover:bg-slate-200 dark:hover:bg-[#1B2940] ml-auto cursor-pointer">
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Action & Selection Banner */}
      <div className="rounded-2xl p-4 bg-[#0D1527] dark:bg-[#101A2D] text-[#F8FAFC] shadow-lg space-y-3 md:space-y-0 md:flex md:items-center md:justify-between border border-[var(--border-subtle)]">
        <div className="space-y-1 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-300">
            <span>Showing: <strong className="text-white font-bold">{filteredExpenses.length}</strong> items</span>
            <span>•</span>
            <span>Total: <strong className="text-emerald-400 font-extrabold">₹{totalFilteredAmount.toLocaleString('en-IN')}</strong></span>
          </div>
          <div className="text-xs text-slate-400">
            Selected: <span className="text-rose-400 font-bold">{selectedIds.length}</span> items (<span className="text-rose-400 font-bold">₹{totalSelectedAmount.toLocaleString('en-IN')}</span>)
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleSelectAll}
            disabled={filteredExpenses.length === 0}
            className={`flex-1 sm:flex-initial rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 h-10 border-0 cursor-pointer active:scale-95 disabled:opacity-50 ${
              isAllSelected
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#1B2940] text-slate-200 hover:bg-[#243552]'
            }`}
          >
            {isAllSelected ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 text-slate-400" />}
            <span>{isAllSelected ? "DESELECT ALL" : "SELECT ALL"}</span>
          </button>

          <button
            type="button"
            disabled={selectedIds.length === 0 || isDeleting}
            onClick={() => setShowConfirmModal(true)}
            className={`flex-1 sm:flex-initial rounded-xl shadow-lg px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 h-10 transition-all border-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 ${
              selectedIds.length > 0
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-slate-600 text-slate-200'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            <span>DELETE ({selectedIds.length})</span>
          </button>
        </div>
      </div>

      {/* Expense List View */}
      <Card className="rounded-2xl border border-[var(--border-subtle)] shadow-xs bg-white dark:bg-[#162238] overflow-hidden">
        <CardContent className="p-0">
          {loading ? (
            <BulkDeleteSkeleton />
          ) : filteredExpenses.length === 0 ? (
            <div className="py-16 text-center text-[#64748B] dark:text-[#94A3B8] space-y-2 p-4">
              <AlertTriangle className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">No expenses found for this date range.</p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Choose From Date & To Date above or tap Reset.</p>
            </div>
          ) : (
            <>
              {/* MOBILE CARD LIST */}
              <div className="block md:hidden divide-y divide-[var(--border-subtle)]">
                {filteredExpenses.map((exp) => {
                  const id = exp._id || exp.id;
                  const isSelected = selectedIds.includes(id);
                  const formattedDate = new Date(exp.date).toLocaleDateString('en-IN', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  });

                  return (
                    <div 
                      key={id}
                      onClick={() => toggleSelectItem(id)}
                      className={`p-3.5 flex items-start gap-3 transition-colors cursor-pointer active:bg-slate-100 dark:active:bg-[#1B2940] ${
                        isSelected ? 'bg-red-50/80 dark:bg-red-950/30 border-l-4 border-l-red-500' : ''
                      }`}
                    >
                      <div className="pt-0.5" onClick={(e) => e.stopPropagation()}>
                        <input 
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectItem(id)}
                          className="w-5 h-5 accent-red-600 rounded border-[var(--border-subtle)] cursor-pointer"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">{exp.title}</h4>
                          <span className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC] shrink-0">
                            ₹{Number(exp.amount).toLocaleString('en-IN')}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/40">
                            {exp.category}
                          </span>
                          <span>•</span>
                          <span>{formattedDate}</span>
                        </div>

                        {exp.description && (
                          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 line-clamp-1">{exp.description}</p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteSingle(id);
                        }}
                        className="p-2 text-[#64748B] dark:text-[#94A3B8] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-100/50 dark:hover:bg-red-950/40 rounded-xl shrink-0"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* DESKTOP TABLE VIEW */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F8FAFC] dark:bg-[#101A2D] border-b border-[var(--border-subtle)] text-[#64748B] dark:text-[#94A3B8] font-bold uppercase text-[11px] tracking-wider">
                      <th className="py-3.5 px-4 w-12 text-center">
                        <input 
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={toggleSelectAll}
                          className="w-4 h-4 accent-blue-600 rounded border-[var(--border-subtle)] cursor-pointer"
                        />
                      </th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Expense Title</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Description</th>
                      <th className="py-3.5 px-4 text-right">Amount</th>
                      <th className="py-3.5 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {filteredExpenses.map((exp) => {
                      const id = exp._id || exp.id;
                      const isSelected = selectedIds.includes(id);
                      const formattedDate = new Date(exp.date).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      });

                      return (
                        <tr 
                          key={id}
                          onClick={() => toggleSelectItem(id)}
                          className={`transition-colors cursor-pointer hover:bg-slate-50 dark:hover:bg-[#1B2940] ${
                            isSelected ? 'bg-red-50/70 dark:bg-red-950/30 font-medium' : ''
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectItem(id)}
                              className="w-4 h-4 accent-red-600 rounded border-[var(--border-subtle)] cursor-pointer"
                            />
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap text-[#64748B] dark:text-[#94A3B8] font-medium">
                            {formattedDate}
                          </td>
                          <td className="py-3.5 px-4 text-[#0F172A] dark:text-[#F8FAFC] font-semibold">
                            {exp.title}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/40">
                              {exp.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-[#64748B] dark:text-[#94A3B8] max-w-xs truncate">
                            {exp.description || '—'}
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                            ₹{Number(exp.amount).toLocaleString('en-IN')}
                          </td>
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteSingle(id)}
                              className="h-8 w-8 p-0 text-[#64748B] dark:text-[#94A3B8] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer"
                              title="Delete this expense"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#162238] rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl space-y-4 sm:space-y-5 border border-[var(--border-subtle)]">
            <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
              <div className="p-2.5 sm:p-3 bg-red-100 dark:bg-red-950/50 rounded-2xl shrink-0">
                <AlertTriangle className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">Confirm Bulk Delete</h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">This action is permanent and cannot be undone.</p>
              </div>
            </div>

            <div className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/40 rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm space-y-2">
              <div className="flex justify-between font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                <span>Items Selected for Deletion:</span>
                <span className="text-red-600 dark:text-red-400 font-extrabold">{selectedIds.length} records</span>
              </div>
              <div className="flex justify-between font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                <span>Total Monetary Value:</span>
                <span className="text-red-600 dark:text-red-400 font-extrabold">₹{totalSelectedAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Are you sure you want to delete these <strong className="text-[#0F172A] dark:text-[#F8FAFC]">{selectedIds.length}</strong> selected expense records from the database?
            </p>

            <div className="flex items-center gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                disabled={isDeleting}
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 rounded-xl h-11 border-[var(--border-subtle)] bg-transparent font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-slate-100 dark:hover:bg-[#1B2940] cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmBulkDelete}
                className="flex-1 rounded-xl h-11 bg-red-600 hover:bg-red-700 text-white font-bold shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isDeleting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Yes, Delete All
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
