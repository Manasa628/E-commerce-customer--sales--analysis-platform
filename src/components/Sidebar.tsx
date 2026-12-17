import React from 'react';
import { 
  BarChart3, 
  Database, 
  CheckCircle2, 
  Layers, 
  GitBranch, 
  PlayCircle, 
  BookOpen, 
  Download, 
  Sparkles, 
  ShoppingBag, 
  TrendingUp, 
  Truck, 
  DollarSign, 
  ShieldCheck, 
  Code2, 
  ChevronRight,
  PackageCheck,
  Compass,
  Zap,
  Sliders,
  UploadCloud,
  Users,
  Package,
  LineChart,
  Sun,
  Moon
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenExport: () => void;
  onOpenDevDrawer: () => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenExport,
  onOpenDevDrawer,
  isMobileOpen,
  setIsMobileOpen
}) => {
  const { datasets, activeDataset } = useData();
  const { theme, toggleTheme, isDark } = useTheme();

  const sections = [
    {
      title: 'Data Ingestion',
      items: [
        { id: 'import', label: 'Data Import Center', icon: UploadCloud, badge: `${datasets.length} Active` },
      ]
    },
    {
      title: 'Commerce Intelligence',
      items: [
        { id: 'overview', label: 'Executive Overview', icon: BarChart3, badge: 'Live' },
        { id: 'customers', label: 'Customer RFM Segments', icon: Users, badge: `${activeDataset.rfmSegments.length} Segs` },
        { id: 'products', label: 'Product & SKU Analytics', icon: Package },
        { id: 'predictions', label: 'Forecasts & Trends', icon: LineChart, badge: 'AI' },
      ]
    },
    {
      title: 'Engineering & Architecture',
      items: [
        { id: 'explorer', label: 'Dataset Explorer', icon: Database, count: `${activeDataset.columns.length} cols` },
        { id: 'quality', label: 'Quality & Audit Health', icon: ShieldCheck, badge: `${activeDataset.qualityScore}%` },
        { id: 'schema', label: 'Relational ERD (3NF)', icon: Layers },
        { id: 'profiling', label: 'Exploratory Profiling', icon: GitBranch },
        { id: 'pipeline', label: 'Pipeline Runner (CLI)', icon: PlayCircle, badge: 'Phase 1' },
        { id: 'docs', label: 'Data Dictionary & Docs', icon: BookOpen },
      ]
    }
  ];

  const handleNav = (id: string) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800/90 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto no-scrollbar">
          
          {/* Brand Logo & Header */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 p-0.5 shadow-md shadow-indigo-500/20 flex items-center justify-center">
                <div className="w-full h-full rounded-[10px] bg-slate-900 flex items-center justify-center text-white">
                  <ShoppingBag className="w-5 h-5 text-indigo-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-slate-100">
                    IntelliCart
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                    v1.0
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Customer &amp; Sales Analytics</p>
              </div>
            </div>
          </div>

          {/* Quick Active Dataset Status Ribbon */}
          <div 
            onClick={() => setActiveTab('import')}
            className="px-4 py-3 mx-3 mt-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 flex items-center justify-between text-xs cursor-pointer hover:bg-indigo-100/70 dark:hover:bg-indigo-900/50 transition-colors"
            title="Click to manage or upload dataset"
          >
            <div className="flex items-center gap-2 text-indigo-950 dark:text-indigo-200 font-semibold min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="truncate">{activeDataset.fileName}</span>
            </div>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-200/60 dark:bg-indigo-800/60 text-indigo-800 dark:text-indigo-200 shrink-0">
              {activeDataset.qualityScore}%
            </span>
          </div>

          {/* Navigation Sections */}
          <nav className="p-3 space-y-5">
            {sections.map((section, idx) => (
              <div key={idx} className="space-y-1">
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {section.title}
                </div>
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNav(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-slate-800/90 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/60 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            item.badge === 'Universal'
                              ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300'
                              : item.badge === 'Live' || item.badge.includes('%')
                              ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                              : 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                        {item.count && (
                          <span className="text-[10px] text-slate-400 font-mono">
                            {item.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Actions: Theme Switch, Developer Inspector & Export Datasets */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/80 space-y-2">
          
          {/* Theme Quick Switcher Row */}
          <div 
            onClick={toggleTheme}
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-all select-none"
            title={`Switch to ${isDark ? 'Light' : 'Dark'} theme`}
          >
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              {isDark ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              <span>{isDark ? 'Dark Mode' : 'Light Theme'}</span>
            </div>

            {/* Visual Pill */}
            <div
              className={`w-8 h-4.5 rounded-full p-0.5 transition-colors duration-200 flex items-center ${
                isDark ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <div className="w-3.5 h-3.5 rounded-full bg-white shadow-2xs" />
            </div>
          </div>

          <button
            onClick={onOpenDevDrawer}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-white dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-all cursor-pointer shadow-xs"
          >
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-indigo-500" />
              <span>Dev &amp; SQL Inspector</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <button
            onClick={onOpenExport}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-900/20 border border-indigo-400/30 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Cleaned Datasets</span>
          </button>
        </div>
      </aside>
    </>
  );
};
