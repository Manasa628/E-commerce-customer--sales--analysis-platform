import React from 'react';

export type Metric3DType = 
  | 'revenue' 
  | 'customers' 
  | 'orders' 
  | 'inventory' 
  | 'analytics' 
  | 'prediction' 
  | 'ai' 
  | 'rating'
  | 'upload'
  | 'document'
  | 'shield'
  | 'clean'
  | 'trend';

interface ThreeMetricBadgeProps {
  type: Metric3DType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const ThreeMetricBadge: React.FC<ThreeMetricBadgeProps> = ({
  type,
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  }[size];

  const renderVisual = () => {
    switch (type) {
      case 'upload':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 p-0.5 shadow-lg shadow-indigo-500/25 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-1 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-indigo-600 to-indigo-700 flex items-center justify-center text-white border-t border-indigo-300/40">
                <svg className="w-6 h-6 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-white dark:border-slate-900 animate-pulse" />
          </div>
        );

      case 'document':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 p-0.5 shadow-md shadow-blue-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-sky-500 to-blue-600 flex items-center justify-center text-white border-t border-sky-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>
        );

      case 'shield':
      case 'clean':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-700 p-0.5 shadow-md shadow-emerald-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-emerald-500 to-teal-600 flex items-center justify-center text-white border-t border-emerald-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
          </div>
        );

      case 'trend':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-violet-400 via-purple-500 to-indigo-700 p-0.5 shadow-md shadow-violet-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-violet-500 to-purple-600 flex items-center justify-center text-white border-t border-violet-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>
        );

      case 'revenue':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-700 p-0.5 shadow-md shadow-emerald-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg border-t border-emerald-300/40">
                <span className="font-sans drop-shadow-sm font-extrabold">$</span>
              </div>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-300 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[9px] text-emerald-950 font-black animate-pulse">
              ▲
            </div>
          </div>
        );

      case 'customers':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-500 to-indigo-700 p-0.5 shadow-md shadow-indigo-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-indigo-500 to-indigo-600 flex items-center justify-center text-white border-t border-indigo-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-blue-300 border-2 border-white dark:border-slate-900" />
          </div>
        );

      case 'orders':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-400 via-violet-500 to-purple-700 p-0.5 shadow-md shadow-violet-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-violet-500 to-violet-600 flex items-center justify-center text-white border-t border-violet-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
            </div>
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-violet-300 border-2 border-white dark:border-slate-900" />
          </div>
        );

      case 'inventory':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 p-0.5 shadow-md shadow-amber-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-amber-500 to-amber-600 flex items-center justify-center text-white border-t border-amber-200/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-600 p-0.5 shadow-md shadow-sky-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-blue-500 to-blue-600 flex items-center justify-center text-white border-t border-sky-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>
        );

      case 'prediction':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-500 to-pink-600 p-0.5 shadow-md shadow-fuchsia-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-fuchsia-500 to-fuchsia-600 flex items-center justify-center text-white border-t border-fuchsia-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
          </div>
        );

      case 'rating':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-600 p-0.5 shadow-md shadow-yellow-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-amber-400 to-yellow-500 flex items-center justify-center text-amber-950 border-t border-yellow-200/60 font-black">
                <span className="text-base">★</span>
              </div>
            </div>
          </div>
        );

      case 'ai':
      default:
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 p-0.5 shadow-md shadow-indigo-500/20 flex items-center justify-center transform group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-indigo-600 to-purple-700 flex items-center justify-center text-white border-t border-indigo-300/40">
                <svg className="w-5 h-5 drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`group relative shrink-0 ${sizeClasses} ${className}`}>
      {renderVisual()}
    </div>
  );
};
