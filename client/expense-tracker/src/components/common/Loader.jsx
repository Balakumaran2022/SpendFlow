import { Loader2 } from 'lucide-react';

export function Loader() {
  return (
    <div className="flex justify-center items-center h-full w-full py-8">
      <Loader2 className="w-8 h-8 animate-spin text-[#2563EB] dark:text-[#3B82F6]" />
    </div>
  );
}

function SkeletonBox({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200/75 dark:bg-[#1B2940] motion-reduce:animate-none ${className}`}
    />
  );
}

export function ExpenseListSkeleton({ count = 4 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3.5 flex-1 min-w-0">
            <SkeletonBox className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl shrink-0" />
            <div className="space-y-2 flex-1 max-w-xs">
              <SkeletonBox className="h-4 w-3/4" />
              <div className="flex gap-2">
                <SkeletonBox className="h-5 w-20 rounded-lg" />
                <SkeletonBox className="h-5 w-16 rounded-lg" />
                <SkeletonBox className="h-5 w-14 rounded-lg hidden sm:block" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <SkeletonBox className="h-6 w-16" />
            <SkeletonBox className="h-8 w-8 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-5">
      {/* KPI Cards Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 sm:p-5 flex items-center justify-between gap-2"
          >
            <div className="space-y-2 flex-1">
              <SkeletonBox className="h-3 w-20" />
              <SkeletonBox className="h-6 sm:h-7 w-24" />
              <SkeletonBox className="h-2.5 w-14" />
            </div>
            <SkeletonBox className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl shrink-0" />
          </div>
        ))}
      </div>

      {/* Filter Bar Skeleton */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex flex-col md:flex-row gap-3 justify-between">
        <SkeletonBox className="h-11 w-full md:w-72" />
        <div className="grid grid-cols-2 md:flex gap-2">
          <SkeletonBox className="h-11 w-full md:w-44" />
          <SkeletonBox className="h-11 w-full md:w-44" />
        </div>
      </div>

      {/* List Skeleton */}
      <ExpenseListSkeleton count={4} />
    </div>
  );
}

export function ReportsSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden"
        >
          <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex items-center gap-3">
            <SkeletonBox className="w-8 h-8 rounded-xl" />
            <div className="space-y-1.5">
              <SkeletonBox className="h-4 w-32" />
              <SkeletonBox className="h-3 w-44" />
            </div>
          </div>
          <div className="p-6 h-[260px] flex items-center justify-center">
            <SkeletonBox className="w-full h-full rounded-2xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function BulkDeleteSkeleton() {
  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <SkeletonBox className="w-5 h-5 rounded-md shrink-0" />
            <div className="space-y-2 flex-1 max-w-sm">
              <SkeletonBox className="h-4 w-2/3" />
              <SkeletonBox className="h-3 w-1/3" />
            </div>
          </div>
          <SkeletonBox className="h-5 w-16 shrink-0" />
        </div>
      ))}
    </div>
  );
}
