import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, IndianRupee, CalendarDays, Tags, X, ChevronRight, ArrowLeft, Calendar, Clock, Tag } from "lucide-react";

export default function SummaryCards({ expenses = [] }) {
  const [activeCard, setActiveCard] = useState(null); // 'total' | 'today' | 'month' | 'categories' | null
  const [selectedCategory, setSelectedCategory] = useState(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const todaysList = useMemo(
    () => expenses.filter(exp => {
      const d = new Date(exp.date);
      return d >= today && d < tomorrow;
    }),
    [expenses]
  );

  const thisMonthList = useMemo(
    () => expenses.filter(exp => new Date(exp.date) >= firstDayOfMonth),
    [expenses]
  );

  const totalExpense = useMemo(
    () => expenses.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0),
    [expenses]
  );
  const todaysExpense = useMemo(
    () => todaysList.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0),
    [todaysList]
  );
  const thisMonthExpense = useMemo(
    () => thisMonthList.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0),
    [thisMonthList]
  );

  const categoryBreakdown = useMemo(() => {
    const map = new Map();
    expenses.forEach(exp => {
      const cat = exp.category || 'Others';
      if (!map.has(cat)) {
        map.set(cat, { name: cat, total: 0, count: 0, items: [] });
      }
      const entry = map.get(cat);
      entry.total += Number(exp.amount || 0);
      entry.count += 1;
      entry.items.push(exp);
    });
    return Array.from(map.values()).sort((a, b) => b.total - a.total);
  }, [expenses]);

  const summaryData = [
    {
      id: "total",
      title: "Total Expense",
      value: `₹${totalExpense.toLocaleString('en-IN')}`,
      subtitle: `${expenses.length} items`,
      icon: Wallet,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50/80 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50",
    },
    {
      id: "today",
      title: "Today's Expense",
      value: `₹${todaysExpense.toLocaleString('en-IN')}`,
      subtitle: `${todaysList.length} today`,
      icon: IndianRupee,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50",
    },
    {
      id: "month",
      title: "This Month",
      value: `₹${thisMonthExpense.toLocaleString('en-IN')}`,
      subtitle: `${thisMonthList.length} this month`,
      icon: CalendarDays,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50/80 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/50",
    },
    {
      id: "categories",
      title: "Categories",
      value: categoryBreakdown.length.toString(),
      subtitle: "Tap to view all",
      icon: Tags,
      color: "text-orange-600 dark:text-orange-400",
      bg: "bg-orange-50/80 dark:bg-orange-950/40 border border-orange-100 dark:border-orange-900/50",
    },
  ];

  const openCard = (id) => {
    setSelectedCategory(null);
    setActiveCard(id);
  };

  const closeModal = () => {
    setActiveCard(null);
    setSelectedCategory(null);
  };

  const modalConfig = (() => {
    if (activeCard === 'total') return { title: 'Total Expenses', items: expenses, total: totalExpense };
    if (activeCard === 'today') return { title: "Today's Expenses", items: todaysList, total: todaysExpense };
    if (activeCard === 'month') return { title: "This Month's Expenses", items: thisMonthList, total: thisMonthExpense };
    if (activeCard === 'categories' && selectedCategory) {
      return {
        title: `${selectedCategory.name} Expenses`,
        items: selectedCategory.items,
        total: selectedCategory.total,
        isCategoryDetail: true
      };
    }
    if (activeCard === 'categories') return { title: 'All Categories Breakdown', isCategoriesList: true, total: totalExpense };
    return null;
  })();

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {summaryData.map((item) => {
          const Icon = item.icon;

          return (
            <Card
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => openCard(item.id)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openCard(item.id))}
              className="kpi-card-drillable rounded-2xl border border-slate-200/70 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 bg-white dark:bg-slate-800/90 overflow-hidden cursor-pointer select-none"
            >
              <CardContent className="p-3 sm:p-5 flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] sm:text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider truncate">
                    {item.title}
                  </p>
                  <h2 className="mt-0.5 text-sm sm:text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 truncate">
                    {item.value}
                  </h2>
                  <p className="mt-0.5 text-[10px] sm:text-[11px] font-medium text-slate-400 dark:text-slate-500 flex items-center gap-0.5 truncate">
                    <span>{item.subtitle}</span>
                    <ChevronRight className="w-3 h-3 shrink-0 opacity-70" />
                  </p>
                </div>
                <div className={`shrink-0 rounded-xl sm:rounded-2xl p-2 sm:p-3.5 ${item.bg} ${item.color}`}>
                  <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Drill-down Popup Modal / Mobile Sheet */}
      {modalConfig && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={closeModal}
        >
          <div
            className="w-full sm:max-w-lg bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[85dvh] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-200"
            style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-3 shrink-0" />

            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                {modalConfig.isCategoryDetail && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    aria-label="Back to categories"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base sm:text-lg truncate">
                    {modalConfig.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {modalConfig.isCategoriesList
                      ? `${categoryBreakdown.length} categories · Total: ₹${totalExpense.toLocaleString('en-IN')}`
                      : `${modalConfig.items.length} expenses · Total: ₹${modalConfig.total.toLocaleString('en-IN')}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
                aria-label="Close popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-4 sm:p-5 space-y-2.5 flex-1 overscroll-contain">
              {modalConfig.isCategoriesList ? (
                categoryBreakdown.length === 0 ? (
                  <p className="text-center text-sm text-slate-500 dark:text-slate-400 py-8">No categories found yet.</p>
                ) : (
                  categoryBreakdown.map((cat) => {
                    const pct = ((cat.total / (totalExpense || 1)) * 100).toFixed(1);
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className="w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 hover:bg-blue-50/70 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 transition-all text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                            <Tag className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 dark:text-slate-100 text-sm truncate">{cat.name}</span>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                                {cat.count} {cat.count === 1 ? 'item' : 'items'}
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 mt-1.5 overflow-hidden">
                              <div className="bg-blue-600 dark:bg-blue-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="text-right">
                            <p className="font-black text-slate-900 dark:text-slate-100 text-sm">₹{cat.total.toLocaleString('en-IN')}</p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400">{pct}%</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </button>
                    );
                  })
                )
              ) : modalConfig.items.length === 0 ? (
                <div className="text-center py-10 text-slate-500 dark:text-slate-400">
                  <p className="font-semibold text-sm">No expenses recorded for this period.</p>
                </div>
              ) : (
                modalConfig.items.map((exp) => {
                  const d = new Date(exp.date || exp.createdAt || Date.now());
                  return (
                    <div
                      key={exp._id || exp.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/50"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 text-sm truncate">{exp.title}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-blue-500" />
                            {d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-purple-500" />
                            {d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 font-medium">
                            {exp.category}
                          </span>
                        </div>
                        {exp.description && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">{exp.description}</p>
                        )}
                      </div>
                      <span className="font-black text-slate-900 dark:text-slate-100 text-sm sm:text-base shrink-0">
                        ₹{Number(exp.amount || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
