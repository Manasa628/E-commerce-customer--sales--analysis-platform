import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, 
  Search, 
  Sun, 
  Moon, 
  Bell, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  HelpCircle, 
  Code2, 
  X, 
  ChevronRight,
  Database,
  ShieldAlert,
  UploadCloud,
  MessageSquare,
  ChevronDown,
  Layers,
  FileSpreadsheet,
  Plus
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useData } from '../context/DataContext';

interface HeaderProps {
  activeTab: string;
  onOpenMobileMenu: () => void;
  onOpenExport: () => void;
  onOpenDevDrawer: () => void;
  isBannerOpen: boolean;
  onToggleBanner: () => void;
  onSearchSelect?: (targetTab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onOpenMobileMenu,
  onOpenExport,
  onOpenDevDrawer,
  isBannerOpen,
  onToggleBanner,
  onSearchSelect
}) => {
  const { theme, toggleTheme, isDark } = useTheme();
  const { datasets, activeDataset, activeDatasetId, selectDataset, setIsChatOpen, setActiveTab } = useData();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showDatasetMenu, setShowDatasetMenu] = useState(false);
  const datasetMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (datasetMenuRef.current && !datasetMenuRef.current.contains(e.target as Node)) {
        setShowDatasetMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Map active tab to human-readable breadcrumb & titles
  const tabMetadata: Record<string, { title: string; subtitle: string; category: string }> = {
    import: {
      title: 'Data Import & Ingestion Center',
      subtitle: 'Upload CSV, Excel, JSON, or PDF datasets with automatic classification & cleaning',
      category: 'Data Ingestion'
    },
    overview: {
      title: 'Executive Intelligence Overview',
      subtitle: 'Real-time sales KPIs, AI business insights & executive performance metrics',
      category: 'Commerce Intelligence'
    },
    customers: {
      title: 'Customer Intelligence & RFM Segments',
      subtitle: 'Recency, Frequency, Monetary cohort scoring, CLV & churn risk detection',
      category: 'Customer Intelligence'
    },
    products: {
      title: 'Product & SKU Catalog Analytics',
      subtitle: 'Top selling merchandise, category GMV share, margin health & clearance alerts',
      category: 'Catalog Analytics'
    },
    predictions: {
      title: 'Demand Forecasting & Predictions',
      subtitle: 'Holt-Winters time-series trends, promotional scenario lifts & churn radar',
      category: 'Predictive AI'
    },
    explorer: {
      title: 'Relational Dataset Explorer',
      subtitle: 'Browse normalized tables, compare raw vs cleaned records & inspect column schema',
      category: 'Engineering & Architecture'
    },
    quality: {
      title: 'Data Quality & Integrity Audit',
      subtitle: 'Comprehensive audit trail, deduplication, imputation & validation gates',
      category: 'Engineering & Architecture'
    },
    schema: {
      title: 'Relational Schema & Interactive ERD',
      subtitle: '3NF normalized database architecture, primary/foreign keys & star schema',
      category: 'Engineering & Architecture'
    },
    profiling: {
      title: 'Exploratory Profiling & Trends',
      subtitle: 'Seasonality analysis, category performance, payment methods & delivery times',
      category: 'Engineering & Architecture'
    },
    pipeline: {
      title: 'Automated Pipeline Runner',
      subtitle: '4-stage automated Python ETL workflow, execution logs & artifact generation',
      category: 'Engineering & Architecture'
    },
    docs: {
      title: 'Data Dictionary & Technical Docs',
      subtitle: 'Column metadata, business calculation formulas & multi-phase roadmap',
      category: 'Engineering & Architecture'
    }
  };

  const currentMeta = tabMetadata[activeTab] || {
    title: 'IntelliCart Platform',
    subtitle: 'E-Commerce Customer & Sales Analytics',
    category: 'Intelligence'
  };

  // Dynamic Notifications
  const notifications = [
    {
      id: 1,
      type: 'success',
      title: `Dataset Ready: ${activeDataset.fileName}`,
      time: 'Just now',
      desc: `${activeDataset.cleanedRowCount.toLocaleString()} cleaned rows validated with ${activeDataset.qualityScore}% quality score.`
    },
    {
      id: 2,
      type: 'info',
      title: 'RFM Segments Computed',
      time: '5m ago',
      desc: `Identified ${activeDataset.rfmSegments.length} customer cohorts (${activeDataset.rfmSegments.find(s => s.segment === 'Champions')?.count || 0} VIP Champions).`
    },
    {
      id: 3,
      type: 'alert',
      title: 'Data Cleaning Transparency',
      time: '15m ago',
      desc: `Auto-standardized ${activeDataset.cleaningSummary.datesStandardized} dates and pruned ${activeDataset.cleaningSummary.duplicatesRemoved} duplicates.`
    }
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Left: Mobile Menu Trigger + Breadcrumb + Dataset Switcher */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onOpenMobileMenu}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-medium">
                <span>IntelliCart</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-slate-600 dark:text-slate-400">{currentMeta.category}</span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                {currentMeta.title}
              </h1>
            </div>

            {/* Quick Multi-Dataset Selector Dropdown */}
            <div className="relative hidden xl:block ml-2" ref={datasetMenuRef}>
              <button
                onClick={() => setShowDatasetMenu(!showDatasetMenu)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all cursor-pointer shadow-2xs"
                title="Switch Active Dataset or Manage Multi-Datasets"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <Database className="w-3.5 h-3.5 text-indigo-500" />
                <span className="max-w-[140px] truncate font-medium">{activeDataset.fileName}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold">
                  {datasets.length} {datasets.length === 1 ? 'Dataset' : 'Datasets'}
                </span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${showDatasetMenu ? 'rotate-180' : ''}`} />
              </button>

              {showDatasetMenu && (
                <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-3 space-y-2 z-50 animate-fadeIn">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-500" />
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-100">Dataset Repository</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">{datasets.length} Loaded</span>
                  </div>

                  <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                    {datasets.map((ds) => {
                      const isActive = ds.id === activeDatasetId;
                      return (
                        <button
                          key={ds.id}
                          onClick={() => {
                            selectDataset(ds.id);
                            setShowDatasetMenu(false);
                          }}
                          className={`w-full text-left p-2 rounded-xl text-xs transition-all flex items-center justify-between cursor-pointer ${
                            isActive
                              ? 'bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-950 dark:text-indigo-100 font-semibold'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300 border border-transparent'
                          }`}
                        >
                          <div className="min-w-0 pr-2">
                            <div className="flex items-center gap-1.5">
                              <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                              <span className="truncate max-w-[160px]">{ds.fileName}</span>
                            </div>
                            <div className="text-[10px] text-slate-400 dark:text-slate-500 pl-5">
                              {ds.cleanedRowCount.toLocaleString()} rows • {ds.qualityScore}% score
                            </div>
                          </div>
                          {isActive && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-600 text-white shrink-0">
                              Active
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                    <button
                      onClick={() => {
                        setActiveTab('import');
                        setShowDatasetMenu(false);
                      }}
                      className="flex-1 py-1.5 px-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 text-xs font-semibold text-center flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Upload & Merge Hub</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Search, AI Analyst, Theme Toggle, Intro Sparkle, Notifications, Export */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Quick Ask AI button */}
            <button
              onClick={() => setIsChatOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold transition-all cursor-pointer"
              title="Ask IntelliAnalyst AI"
            >
              <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
              <span>Ask AI</span>
            </button>

            {/* Intro Banner Toggle */}
            <button
              onClick={onToggleBanner}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                isBannerOpen
                  ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30'
                  : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent'
              }`}
              title="Toggle Intro Banner & 3D Visualizer"
            >
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="hidden sm:inline">Intro 3D</span>
            </button>

            {/* Dev Inspector Trigger */}
            <button
              onClick={onOpenDevDrawer}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-all cursor-pointer"
              title="Inspect SQL DDL, API & JSON contracts"
            >
              <Code2 className="w-3.5 h-3.5 text-indigo-500" />
              <span>SQL / DDL</span>
            </button>

            {/* Theme Toggle Button with explicit On/Off Switch & Light/Dark indicator */}
            <button
              onClick={toggleTheme}
              id="theme-toggle-btn"
              type="button"
              role="switch"
              aria-checked={isDark}
              className={`group flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-all duration-250 cursor-pointer text-xs font-semibold select-none ${
                isDark
                  ? 'bg-slate-900 text-slate-100 border-slate-700 hover:border-indigo-500/50 shadow-xs'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
              title={isDark ? 'Dark Mode is ON (Click to switch to Light Theme)' : 'Light Mode is ACTIVE (Click to switch to Dark Theme)'}
              aria-label="Toggle between Light and Dark mode"
            >
              {/* Visual Switch Pill */}
              <div
                className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-250 flex items-center ${
                  isDark ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-xs flex items-center justify-center transition-transform">
                  {isDark ? (
                    <Moon className="w-2.5 h-2.5 text-indigo-700" />
                  ) : (
                    <Sun className="w-2.5 h-2.5 text-amber-500" />
                  )}
                </div>
              </div>

              {/* Text Label */}
              <span className="font-semibold text-xs tracking-wide">
                {isDark ? 'Dark' : 'Light'}
              </span>
            </button>

            {/* Notification Bell with Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 transition-all cursor-pointer relative"
                title="System notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 space-y-3 z-50 animate-fadeIn">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-100">Dataset Events &amp; Alerts</span>
                    </div>
                    <span className="text-[10px] text-slate-400">Live</span>
                  </div>

                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {notifications.map(n => (
                      <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/60 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{n.title}</span>
                          <span className="text-[10px] text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{n.desc}</p>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="w-full py-1.5 text-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>

            {/* Export Datasets Button */}
            <button
              onClick={onOpenExport}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm border border-indigo-400/30 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export Datasets</span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
