import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ExpenseList } from "../components/expense/ExpenseList";
import { ExpenseFilters } from "../components/expense/ExpenseFilters";
import { PageHeader } from "../components/common/PageHeader";
import { fetchExpenses, getCachedExpensesLocally } from "../services/api";
import { filterExpenses } from "@/lib/utils";

export default function Expenses() {
  const [searchParams] = useSearchParams();
  // INSTANT 0ms LOAD FROM LOCAL CACHE
  const [expenses, setExpenses] = useState(() => getCachedExpensesLocally());
  const [loading, setLoading] = useState(() => expenses.length === 0);
  const [filters, setFilters] = useState({
    search: searchParams.get('q') || '',
    category: 'All Categories',
    timeframe: 'All Time',
    fromDate: '',
    toDate: ''
  });

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) {
      setFilters(prev => ({ ...prev, search: q }));
    }
  }, [searchParams]);

  const loadExpenses = async (force = false) => {
    try {
      const response = await fetchExpenses(force);
      if (response.data) {
        setExpenses(response.data);
      }
    } catch (error) {
      console.error("Error loading expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
    const handleExpenseAdded = () => loadExpenses(true);
    window.addEventListener('expenseAdded', handleExpenseAdded);
    return () => window.removeEventListener('expenseAdded', handleExpenseAdded);
  }, []);

  const extraCategories = useMemo(
    () => [...new Set(expenses.map(e => e.category).filter(Boolean))],
    [expenses]
  );

  const filteredExpenses = useMemo(
    () => filterExpenses(expenses, filters),
    [expenses, filters]
  );

  const filteredTotal = useMemo(
    () => filteredExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [filteredExpenses]
  );

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 py-4 sm:py-8 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <PageHeader 
          title="All Expenses" 
          description="View, search, and manage your complete expense history." 
        />
        {!loading && (
          <div className="self-start sm:self-auto text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 px-3 py-1.5 rounded-full shadow-xs">
            {filteredExpenses.length} expenses · Total: <span className="font-bold text-blue-600 dark:text-blue-400">₹{filteredTotal.toLocaleString('en-IN')}</span>
          </div>
        )}
      </div>

      <ExpenseFilters filters={filters} setFilters={setFilters} extraCategories={extraCategories} />

      {loading ? (
        <div className="py-12 text-center text-slate-500 dark:text-slate-400 font-medium">Loading your expenses...</div>
      ) : (
        <ExpenseList expenses={filteredExpenses} onRefresh={() => loadExpenses(true)} />
      )}
    </div>
  );
}
