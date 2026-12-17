import React from 'react';
import { 
  Database, 
  CheckCircle2, 
  Layers, 
  FileText, 
  BarChart3, 
  PlayCircle, 
  BookOpen, 
  Download, 
  GitBranch 
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenExport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenExport }) => {
  const navItems = [
    { id: 'overview', label: 'Executive Overview', icon: BarChart3 },
    { id: 'explorer', label: 'Dataset Explorer', icon: Database },
    { id: 'quality', label: 'Data Quality & Audit', icon: CheckCircle2 },
    { id: 'schema', label: 'Relational Schema & ERD', icon: Layers },
    { id: 'profiling', label: 'Exploratory Profiling', icon: GitBranch },
    { id: 'pipeline', label: 'Pipeline Runner', icon: PlayCircle },
    { id: 'docs', label: 'Data Dictionary & Docs', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shadow-inner text-indigo-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base tracking-tight text-slate-100">E-Commerce BI Analytics</span>
                <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  Phase 1
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Enterprise Data Engineering, Validation &amp; Relational Architecture</p>
            </div>
          </div>

          {/* Right Action: Quality Status Badge & Export Button */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Health Score: <strong className="text-emerald-300">98.6%</strong> Validated</span>
            </div>

            <button
              id="export-btn"
              onClick={onOpenExport}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-950/50 border border-indigo-400/30 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Datasets</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs - Bento segmented pill bar */}
        <div className="flex space-x-1.5 overflow-x-auto no-scrollbar py-2 border-t border-slate-800/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-slate-800/90 text-indigo-300 border border-indigo-500/30 shadow-inner ring-1 ring-indigo-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
