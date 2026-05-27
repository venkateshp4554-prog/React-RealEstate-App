import React from 'react';

export default function LoadingSkeleton({ type = "card", count = 3 }) {
  if (type === "detail") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-pulse">
        {/* Gallery skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 rounded-2xl bg-slate-200 dark:bg-slate-800 h-[400px]"></div>
          <div className="grid grid-rows-2 gap-4">
            <div className="rounded-2xl bg-slate-200 dark:bg-slate-800"></div>
            <div className="rounded-2xl bg-slate-200 dark:bg-slate-800"></div>
          </div>
        </div>

        {/* Info skeleton */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-8 w-2/3 rounded bg-slate-200 dark:bg-slate-800"></div>
            <div className="h-6 w-1/4 rounded bg-slate-200 dark:bg-slate-800"></div>
            <div className="h-32 rounded bg-slate-200 dark:bg-slate-800"></div>
            <div className="h-20 rounded bg-slate-200 dark:bg-slate-800"></div>
          </div>
          <div className="rounded-2xl bg-slate-200 dark:bg-slate-800 h-80"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-slate-200/40 bg-white p-4 shadow-sm dark:border-slate-850 dark:bg-slate-900/40"
        >
          {/* Image box */}
          <div className="aspect-[4/3] w-full rounded-xl bg-slate-200 dark:bg-slate-800"></div>

          {/* Text lines */}
          <div className="mt-6 space-y-3 px-2">
            <div className="h-5 w-1/3 rounded bg-slate-200 dark:bg-slate-800"></div>
            <div className="h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800"></div>
            <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800"></div>
            <div className="h-8 w-full rounded-lg bg-slate-200 dark:bg-slate-800 mt-4"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
