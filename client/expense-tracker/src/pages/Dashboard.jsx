import { useState, useEffect, useMemo } from 'react';
import SummaryCards from '../components/expense/SummaryCards';
import { ExpenseList } from '../components/expense/ExpenseList';
import { ExpenseFilters } from "@/components/expense/ExpenseFilters";
import { PageHeader } from '../components/common/PageHeader';
import { fetchExpenses, getCachedExpensesLocally } from '../services/api';
import { filterExpenses } from '@/lib/utils';

export default function Dashboard() {
  // INSTANT 0ms LOAD FROM LOCAL CACHE
  const [expenses, setExpenses] = useState(() => getCachedExpensesLocally());
  const [loading, setLoading] = useState(() => expenses.length === 0);
  const [filters, setFilters] = useState({
    search: '',
    category: 'All Categories',
    timeframe: 'All Time',
    fromDate: '',
    toDate: ''
  });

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

    const handleExpenseAdded = () => {
      loadExpenses(true);
    };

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

      <PageHeader 
        title="Dashboard" 
        description="Track and manage your expenses efficiently." 
      />
      
      {loading ? (
        <div className="py-12 text-center text-slate-500 dark:text-slate-400 font-medium">Loading expenses...</div>
      ) : (
        <>
          <SummaryCards expenses={expenses} />
          
          <div className="space-y-4 pt-2 sm:pt-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Recent Expenses
              </h2>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                {filteredExpenses.length} items · ₹{filteredTotal.toLocaleString('en-IN')}
              </span>
            </div>
            <ExpenseFilters filters={filters} setFilters={setFilters} extraCategories={extraCategories} />
            <ExpenseList expenses={filteredExpenses} onRefresh={() => loadExpenses(true)} />
          </div>
        </>
      )}
    </div>
  );
}
