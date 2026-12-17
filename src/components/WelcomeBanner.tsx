import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Layers, 
  Database, 
  X, 
  CheckCircle2
} from 'lucide-react';
import { ThreeIntelligenceScene } from './ThreeIntelligenceScene';
import { useData } from '../context/DataContext';

interface WelcomeBannerProps {
  onNavigate?: (tabId: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onExploreData?: () => void;
  onRunPipeline?: () => void;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  onNavigate,
  isOpen,
  onClose,
  onExploreData,
  onRunPipeline
}) => {
  const { activeDataset } = useData();

  if (!isOpen) return null;

  const handleNav = (tabId: string) => {
    if (tabId === 'import' && onExploreData) {
      onExploreData();
    } else if (tabId === 'pipeline' && onRunPipeline) {
      onRunPipeline();
    } else if (onNavigate) {
      onNavigate(tabId);
    }
  };

  const salesDisplay = activeDataset.computedKPIs.netRevenueFormatted || '₹41.45 Cr Net Revenue';
  const customerDisplay = `${activeDataset.computedKPIs.totalCustomers.toLocaleString()} Validated Users`;
  const rowCountDisplay = activeDataset.cleanedRowCount.toLocaleString();

  return (
    <div className="relative rounded-2xl bg-gradient-to-r from-indigo-900/90 via-slate-900 to-slate-950 border border-indigo-500/20 text-white p-6 sm:p-8 shadow-xl overflow-hidden backdrop-blur-md animate-fadeIn">
      {/* Background Decorative Mesh / Lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Dismiss Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer z-20"
        title="Dismiss introduction"
        aria-label="Dismiss introduction"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Text & CTA */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>Intelligent Commerce. Personalized in Real Time.</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300">IntelliCart</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            IntelliCart understands customer intent, monitors revenue &amp; profit margins, audits 
            data quality, and transforms {rowCountDisplay} transactions across 5 relational tables into actionable 
            e-commerce intelligence.
          </p>

          {/* Quick Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleNav('explorer')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-900/50 border border-indigo-400/30 transition-all cursor-pointer hover:scale-102 active:scale-98"
            >
              <span>Explore Clean Datasets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleNav('quality')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-100 border border-white/20 text-xs font-bold transition-all cursor-pointer backdrop-blur-sm hover:scale-102 active:scale-98"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Data Quality Audit ({activeDataset.qualityScore}%)</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('schema')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-100 border border-white/20 text-xs font-bold transition-all cursor-pointer backdrop-blur-sm hover:scale-102 active:scale-98"
            >
              <Layers className="w-3.5 h-3.5 text-sky-400" />
              <span>Relational ERD</span>
            </button>
          </div>

          {/* 4 Quick Start Modules */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-700/60 text-xs">
            
            {/* Sales Card */}
            <button 
              type="button"
              onClick={() => handleNav('overview')} 
              className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 transition-all cursor-pointer group shadow-xs"
            >
              <div className="font-bold text-slate-200 group-hover:text-white flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Sales
              </div>
              <p className="text-[11px] text-slate-300 mt-1 font-mono truncate">{salesDisplay}</p>
            </button>

            {/* Customers Card */}
            <button 
              type="button"
              onClick={() => handleNav('customers')} 
              className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 transition-all cursor-pointer group shadow-xs"
            >
              <div className="font-bold text-slate-200 group-hover:text-white flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-blue-400" /> Customers
              </div>
              <p className="text-[11px] text-slate-300 mt-1 font-mono truncate">{customerDisplay}</p>
            </button>

            {/* Profiling Card */}
            <button 
              type="button"
              onClick={() => handleNav('profiling')} 
              className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 transition-all cursor-pointer group shadow-xs"
            >
              <div className="font-bold text-slate-200 group-hover:text-white flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-purple-400" /> Profiling
              </div>
              <p className="text-[11px] text-slate-300 mt-1 font-mono truncate">24 Mo Seasonality</p>
            </button>

            {/* Pipeline Card */}
            <button 
              type="button"
              onClick={() => handleNav('pipeline')} 
              className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 transition-all cursor-pointer group shadow-xs"
            >
              <div className="font-bold text-slate-200 group-hover:text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Pipeline
              </div>
              <p className="text-[11px] text-slate-300 mt-1 font-mono truncate">Automated 4-Stage Run</p>
            </button>
          </div>
        </div>

        {/* Right Interactive 3D Canvas Scene */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[220px]">
          <div className="w-full h-64 rounded-2xl bg-slate-950/60 border border-indigo-500/20 relative overflow-hidden shadow-inner flex items-center justify-center">
            <ThreeIntelligenceScene className="w-full h-full" interactive={true} />
            <div className="absolute bottom-2 right-3 text-[10px] text-slate-400 font-mono flex items-center gap-1 pointer-events-none bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>3D Interactive Network</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
