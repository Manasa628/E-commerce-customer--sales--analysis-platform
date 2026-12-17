import React from 'react';
import { 
  Upload, 
  Sparkles, 
  Users, 
  ShoppingCart, 
  Package, 
  Brain, 
  ArrowRight, 
  CheckCircle2,
  ChevronRight,
  Activity
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';

interface LiveDataFlowGraphProps {
  onNavigate?: (tabId: string) => void;
}

export const LiveDataFlowGraph: React.FC<LiveDataFlowGraphProps> = ({ onNavigate }) => {
  const { activeDataset } = useData();
  const { isDark } = useTheme();

  const flowNodes = [
    {
      id: 'import',
      stage: 1,
      title: 'Data Import',
      subtitle: 'Raw Ingestion',
      icon: Upload,
      metric: `${activeDataset.rawRowCount.toLocaleString()} Rows`,
      subMetric: `${activeDataset.columns.length} Columns Detected`,
      status: 'active',
      targetTab: 'import',
      color: 'blue'
    },
    {
      id: 'quality',
      stage: 2,
      title: 'Data Cleaning',
      subtitle: 'Integrity & 3NF',
      icon: Sparkles,
      metric: `${activeDataset.cleanedRowCount.toLocaleString()} Cleaned`,
      subMetric: `${activeDataset.qualityScore}% Quality Score`,
      status: 'active',
      targetTab: 'quality',
      color: 'emerald'
    },
    {
      id: 'customers',
      stage: 3,
      title: 'Customer Analysis',
      subtitle: 'RFM Segmentation',
      icon: Users,
      metric: `${activeDataset.computedKPIs.totalCustomers.toLocaleString()} Customers`,
      subMetric: `${activeDataset.rfmSegments.length} Value Cohorts`,
      status: 'active',
      targetTab: 'customers',
      color: 'indigo'
    },
    {
      id: 'sales',
      stage: 4,
      title: 'Sales Analysis',
      subtitle: 'Transactions & GMV',
      icon: ShoppingCart,
      metric: `${activeDataset.computedKPIs.totalOrders.toLocaleString()} Orders`,
      subMetric: `$${activeDataset.computedKPIs.totalRevenue.toLocaleString()} Revenue`,
      status: 'active',
      targetTab: 'overview',
      color: 'amber'
    },
    {
      id: 'products',
      stage: 5,
      title: 'Product Intelligence',
      subtitle: 'SKU & Category Mix',
      icon: Package,
      metric: `${activeDataset.categoryBreakdown.length} Categories`,
      subMetric: `${activeDataset.topProducts.length}+ Top SKUs`,
      status: 'active',
      targetTab: 'products',
      color: 'purple'
    },
    {
      id: 'insights',
      stage: 6,
      title: 'AI Insights',
      subtitle: 'Actionable Radar',
      icon: Brain,
      metric: `${activeDataset.insights.length} Insights`,
      subMetric: `${activeDataset.insights.filter(i => i.type === 'warning').length} Critical Alerts`,
      status: 'active',
      targetTab: 'predictions',
      color: 'rose'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return {
          iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
          badge: 'bg-blue-100/70 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
        };
      case 'emerald':
        return {
          iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
          badge: 'bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
        };
      case 'indigo':
        return {
          iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
          badge: 'bg-indigo-100/70 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300'
        };
      case 'amber':
        return {
          iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800',
          badge: 'bg-amber-100/70 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
        };
      case 'purple':
        return {
          iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800',
          badge: 'bg-purple-100/70 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300'
        };
      case 'rose':
        return {
          iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800',
          badge: 'bg-rose-100/70 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300'
        };
      default:
        return {
          iconBg: 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700',
          badge: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
        };
    }
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 transition-colors">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200 dark:border-indigo-800/60">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              Live Data Intelligence Flow
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              End-to-end data transformation pipeline updating live with active dataset metrics
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Reactive Engine Active
          </span>
        </div>
      </div>

      {/* Connected Flow Diagram: Responsive Grid/Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 relative">
        {flowNodes.map((node, index) => {
          const NodeIcon = node.icon;
          const styling = getColorClasses(node.color);
          const isLast = index === flowNodes.length - 1;

          return (
            <div 
              key={node.id} 
              onClick={() => onNavigate && onNavigate(node.targetTab)}
              className="relative group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-950/50 hover:bg-white dark:hover:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-200 cursor-pointer shadow-2xs flex flex-col justify-between"
            >
              {/* Top Row: Node Index + Arrow indicator */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500">
                  0{node.stage}
                </span>
                
                {/* Circular Node Icon Container */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border shadow-2xs ${styling.iconBg} transition-transform group-hover:scale-105`}>
                  <NodeIcon className="w-4 h-4" />
                </div>
              </div>

              {/* Node Title & Subtitle */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                  {node.title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {node.subtitle}
                </p>
              </div>

              {/* Dynamic Metric Display */}
              <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800/80 space-y-0.5">
                <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 font-mono truncate">
                  {node.metric}
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500 truncate">
                  {node.subMetric}
                </div>
              </div>

              {/* Desktop Connecting Arrow */}
              {!isLast && (
                <div className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 items-center justify-center text-slate-400">
                  <ChevronRight className="w-3 h-3" />
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
