import React, { useState, useEffect } from 'react';
import { Home, Users, Award, ShieldCheck } from 'lucide-react';

function StatCard({ target, suffix, label, icon: Icon }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    // Cap steps to prevent freeze
    const duration = 1500; // ms
    const stepTime = Math.max(Math.floor(duration / target), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(target / (duration / stepTime));
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/50 bg-white/60 p-6 text-center shadow-md dark:border-slate-800/50 dark:bg-slate-900/40 backdrop-blur-xs transition-transform duration-300 hover:scale-105">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/20 mb-4">
        <Icon className="h-6 w-6 text-amber-600 dark:text-amber-500" />
      </div>
      <div className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </div>
    </div>
  );
}

export default function StatSection() {
  const stats = [
    { target: 1850, suffix: "+", label: "Properties Sold", icon: Home },
    { target: 99, suffix: "%", label: "Happy Clients", icon: Users },
    { target: 45, suffix: "+", label: "Expert Agents", icon: Award },
    { target: 15, suffix: "+", label: "Years Experience", icon: ShieldCheck }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>
    </div>
  );
}
