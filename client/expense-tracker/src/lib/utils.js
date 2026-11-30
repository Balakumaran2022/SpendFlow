import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * Format a Date object into local YYYY-MM-DD string.
 */
export function getLocalDateString(dateInput = new Date()) {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return getLocalDateString(new Date());
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Format a Date object into local HH:mm string.
 */
export function getLocalTimeString(dateInput = new Date()) {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return getLocalTimeString(new Date());
  const h = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${h}:${min}`;
}

/**
 * Shared expense filter logic for Dashboard and Expenses pages.
 */
export function filterExpenses(expenses = [], filters = {}) {
  return expenses.filter(exp => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchTitle = exp.title?.toLowerCase().includes(q);
      const matchDesc = exp.description?.toLowerCase().includes(q);
      const matchCat = exp.category?.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCat) return false;
    }

    if (filters.category && filters.category !== 'All Categories' && exp.category !== filters.category) {
      return false;
    }

    if (filters.timeframe && filters.timeframe !== 'All Time') {
      const expDate = new Date(exp.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const expDateZeroTime = new Date(expDate);
      expDateZeroTime.setHours(0, 0, 0, 0);

      if (filters.timeframe === 'today') {
        if (expDateZeroTime.getTime() !== today.getTime()) return false;
      } else if (filters.timeframe === 'yesterday') {
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        if (expDateZeroTime.getTime() !== yesterday.getTime()) return false;
      } else if (filters.timeframe === 'week') {
        const lastWeek = new Date(today);
        lastWeek.setDate(lastWeek.getDate() - 7);
        if (expDate < lastWeek) return false;
      } else if (filters.timeframe === 'past30') {
        const past30 = new Date(today);
        past30.setDate(past30.getDate() - 30);
        if (expDate < past30) return false;
      } else if (filters.timeframe === 'month') {
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        if (expDate < firstDayOfMonth) return false;
      } else if (filters.timeframe === 'year') {
        const firstDayOfYear = new Date(today.getFullYear(), 0, 1);
        if (expDate < firstDayOfYear) return false;
      } else if (filters.timeframe === 'specific_date') {
        if (filters.specificDate) {
          const [y, m, d] = filters.specificDate.split('-').map(Number);
          const start = new Date(y, m - 1, d, 0, 0, 0, 0);
          const end = new Date(y, m - 1, d, 23, 59, 59, 999);
          if (expDate < start || expDate > end) return false;
        }
      } else if (filters.timeframe === 'custom') {
        if (filters.fromDate) {
          const [y, m, d] = filters.fromDate.split('-').map(Number);
          const from = new Date(y, m - 1, d, 0, 0, 0, 0);
          if (expDate < from) return false;
        }
        if (filters.toDate) {
          const [y, m, d] = filters.toDate.split('-').map(Number);
          const to = new Date(y, m - 1, d, 23, 59, 59, 999);
          if (expDate > to) return false;
        }
      }
    }

    return true;
  });
}
