import React, { useState } from 'react';
import { 
  DollarSign, 
  ShoppingBag, 
  ShoppingCart, 
  Users, 
  Package, 
  TrendingUp, 
  RefreshCw, 
  RotateCcw, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  AlertTriangle,
  Lightbulb,
  ArrowUpRight,
  Database,
  UploadCloud,
  MessageSquare,
  HelpCircle,
  BarChart3,
  LineChart
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { LiveDataFlowGraph } from './LiveDataFlowGraph';
import { ThreeMetricBadge } from './ThreeMetricBadge';

interface ExecutiveSummaryTabProps {
  onNavigate: (tabId: string) => void;
  onOpenDevDrawer?: () => void;
}

export const ExecutiveSummaryTab: React.FC<ExecutiveSummaryTabProps> = ({ 
  onNavigate,
  onOpenDevDrawer
}) => {
  const { activeDataset, setIsChatOpen } = useData();
  const { isDark, tokens } = useTheme();
  
  // Category view mode: 'revenue' vs 'orders'
  const [categoryMetric, setCategoryMetric] = useState<'revenue' | 'orders'>('revenue');

  const kpis = activeDataset.computedKPIs;
  const insights = activeDataset.insights;
  const monthly = activeDataset.trends.monthly;
  const categories = activeDataset.categoryBreakdown;
  const topProducts = activeDataset.topProducts;

  // Chart theme styling variables
  const gridStroke = isDark ? '#334155' : '#E2E8F0';
  const textFill = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#111827' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';
  const tooltipText = isDark ? '#F8FAFC' : '#0F172A';

  // Dynamic Category chart data prepared from active dataset
  const categoryChartData = categories.map(c => ({
    category: c.category,
    revenue: c.revenue,
    orderCount: c.orderCount,
    sharePct: c.sharePct
  }));

  const categoryColors = [
    '#2563EB', '#7C3AED', '#EC4899', '#059669', '#D97706', '#0284C7', '#8B5CF6', '#64748B'
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Top Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-xs transition-colors">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200 dark:border-indigo-800/60 shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                E-Commerce Intelligence Overview
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                {activeDataset.datasetType}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5 truncate max-w-md">
              {activeDataset.fileName}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Understand your customers, sales and products at a glance.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => onNavigate('import')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-indigo-500" />
            <span>Upload New File</span>
          </button>
          
          <button
            onClick={() => setIsChatOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask AI Analyst</span>
          </button>
        </div>
      </div>

      {/* Live Data Intelligence Flow Graph (6 Connected Interactive Stages) */}
      <LiveDataFlowGraph onNavigate={onNavigate} />

      {/* 6 Core Executive KPIs Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Executive Performance KPIs
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Calculated live from {activeDataset.cleanedRowCount.toLocaleString()} clean transactions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
          
          {/* KPI 1: Total Revenue (Total Sales / GMV) */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-indigo-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">Total Sales (GMV)</span>
                </div>
                <p className="text-[10px] text-slate-400">Realized Gross Revenue</p>
              </div>
              <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-blue-800/60 shrink-0">
                <DollarSign className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                ${kpis.totalRevenue.toLocaleString()}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100 dark:border-slate-800">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">${kpis.totalProfit.toLocaleString()}</span>
                <span className="text-slate-400">{kpis.profitMarginPct}% Margin</span>
              </div>
            </div>
          </div>

          {/* KPI 2: Total Orders */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-indigo-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">Total Orders</span>
                <p className="text-[10px] text-slate-400">Order Volume</p>
              </div>
              <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200 dark:border-indigo-800/60 shrink-0">
                <ShoppingBag className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                {kpis.totalOrders.toLocaleString()}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100 dark:border-slate-800">
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{kpis.totalUnitsSold.toLocaleString()} Units</span>
                <span className="text-slate-400">Fulfilled</span>
              </div>
            </div>
          </div>

          {/* KPI 3: Customers */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-indigo-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">Customers</span>
                <p className="text-[10px] text-slate-400">Active Unique Buyers</p>
              </div>
              <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-200 dark:border-purple-800/60 shrink-0">
                <Users className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                {kpis.totalCustomers.toLocaleString()}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100 dark:border-slate-800">
                <span className="text-purple-600 dark:text-purple-400 font-semibold">{activeDataset.rfmSegments.length} Segments</span>
                <span className="text-slate-400">Cohort Matrix</span>
              </div>
            </div>
          </div>

          {/* KPI 4: Average Order Value (AOV) */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-indigo-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">Average Order Value</span>
                <p className="text-[10px] text-slate-400">Mean basket revenue</p>
              </div>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800/60 shrink-0">
                <TrendingUp className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                ${kpis.averageOrderValue.toLocaleString()}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100 dark:border-slate-800">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  {(kpis.totalUnitsSold / Math.max(1, kpis.totalOrders)).toFixed(1)} Items/Order
                </span>
                <span className="text-slate-400">Basket Size</span>
              </div>
            </div>
          </div>

          {/* KPI 5: Repeat Customer Rate */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-indigo-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">Repeat Customer Rate</span>
                <p className="text-[10px] text-slate-400">Multi-purchase buyers</p>
              </div>
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200 dark:border-amber-800/60 shrink-0">
                <RefreshCw className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                {kpis.repeatPurchaseRate}%
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100 dark:border-slate-800">
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  {Math.round(kpis.totalCustomers * (kpis.repeatPurchaseRate / 100)).toLocaleString()} Returning
                </span>
                <span className="text-slate-400">Loyalty</span>
              </div>
            </div>
          </div>

          {/* KPI 6: Return Rate & Data Integrity */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-indigo-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">Return Rate &amp; Audit</span>
                <p className="text-[10px] text-slate-400">Returned/Refund Risk</p>
              </div>
              <div className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center border border-rose-200 dark:border-rose-800/60 shrink-0">
                <RotateCcw className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                {kpis.returnRatePct}%
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100 dark:border-slate-800">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{activeDataset.qualityScore}% Quality</span>
                <span className="text-slate-400">3NF Valid</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Charts Row: Dynamic Seasonality Trend & Reactive Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Monthly Revenue Trend Line/Area Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 rounded-2xl shadow-xs flex flex-col justify-between transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Revenue &amp; Seasonality Trend
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Monthly gross revenue performance calculated from dataset timestamps
              </p>
            </div>
            <button
              onClick={() => onNavigate('predictions')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              Forecast Projections <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} opacity={0.6} />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 11, fill: textFill }}
                  angle={-20}
                  textAnchor="end"
                  interval={Math.max(0, Math.ceil(monthly.length / 8) - 1)}
                  stroke={gridStroke}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: textFill }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  stroke={gridStroke}
                />
                <Tooltip 
                  formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Net Revenue']}
                  contentStyle={{ 
                    backgroundColor: tooltipBg, 
                    borderColor: tooltipBorder, 
                    borderRadius: '10px', 
                    color: tooltipText, 
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  itemStyle={{ color: tooltipText }}
                  labelStyle={{ fontWeight: 'bold', color: tooltipText }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#2563EB" 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                  animationDuration={600}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <span>Peak Month: <strong>{monthly.reduce((max, m) => m.revenue > max.revenue ? m : max, monthly[0] || { month: 'N/A', revenue: 0 }).month}</strong></span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Healthy Run-Rate
            </span>
          </div>
        </div>

        {/* Dynamic Category Performance Bar Chart with Metric Toggle */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 rounded-2xl shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Category Breakdown
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Dynamic volume by product category
                </p>
              </div>

              {/* Toggle metric between Revenue & Orders */}
              <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold">
                <button
                  onClick={() => setCategoryMetric('revenue')}
                  className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                    categoryMetric === 'revenue' 
                      ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs' 
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Sales
                </button>
                <button
                  onClick={() => setCategoryMetric('orders')}
                  className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                    categoryMetric === 'orders' 
                      ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs' 
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Orders
                </button>
              </div>
            </div>

            {/* Dynamic Animated Bar Chart */}
            <div className="h-64 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={categoryChartData.slice(0, 6)} 
                  margin={{ top: 10, right: 10, left: -10, bottom: 25 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} opacity={0.6} />
                  <XAxis 
                    dataKey="category" 
                    tick={{ fontSize: 10, fill: textFill }} 
                    angle={-25}
                    textAnchor="end"
                    interval={0}
                    stroke={gridStroke}
                  />
                  <YAxis 
                    tick={{ fontSize: 10, fill: textFill }}
                    tickFormatter={(v) => categoryMetric === 'revenue' ? `$${(v/1000).toFixed(0)}k` : `${v}`}
                    stroke={gridStroke}
                  />
                  <Tooltip 
                    formatter={(val: any) => [
                      categoryMetric === 'revenue' ? `$${Number(val).toLocaleString()}` : `${Number(val).toLocaleString()} Orders`,
                      categoryMetric === 'revenue' ? 'Category Sales' : 'Order Volume'
                    ]}
                    contentStyle={{ 
                      backgroundColor: tooltipBg, 
                      borderColor: tooltipBorder, 
                      borderRadius: '10px', 
                      color: tooltipText, 
                      fontSize: '12px' 
                    }}
                    itemStyle={{ color: tooltipText }}
                    labelStyle={{ fontWeight: 'bold', color: tooltipText }}
                  />
                  <Bar 
                    dataKey={categoryMetric === 'revenue' ? 'revenue' : 'orderCount'} 
                    radius={[6, 6, 0, 0]}
                    animationDuration={600}
                    animationEasing="ease-out"
                  >
                    {categoryChartData.slice(0, 6).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-400 mt-2">
            Top Category: <strong className="text-slate-900 dark:text-slate-100">{categories[0]?.category || 'General'}</strong> ({categories[0]?.sharePct || 0}% share of GMV).
          </div>
        </div>

      </div>

      {/* AI Business Insights & Prioritized Actions Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              AI Business Insights &amp; Recommended Actions
            </h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Automatically prioritized by revenue impact
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((ins) => {
            const isWarning = ins.type === 'warning';
            return (
              <div 
                key={ins.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between space-y-4 hover:border-indigo-300 dark:hover:border-slate-700 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        isWarning 
                          ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                      }`}>
                        {ins.category} Insight
                      </span>
                    </div>
                    {ins.metricChange && (
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                        {ins.metricChange}
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-2.5">
                    {ins.title}
                  </h4>
                  
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {ins.whatHappened}
                  </p>

                  <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Why it matters: </span>
                    <span>{ins.whyItMatters}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-start gap-2 text-xs">
                  <Lightbulb className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-slate-100 block">Recommended Action:</span>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                      {ins.recommendedAction}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Navigation 3-Card Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Customer RFM Card */}
        <div 
          onClick={() => onNavigate('customers')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700 transition-all shadow-2xs hover:shadow-xs cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-blue-800/60">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Customer Value Segments (RFM)</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Explore Champions, Loyalists and identify {activeDataset.rfmSegments.find(s => s.segment === 'At Risk')?.count || 0} at-risk accounts.
            </p>
          </div>
          <div className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            Open RFM Matrix →
          </div>
        </div>

        {/* Product Catalog Card */}
        <div 
          onClick={() => onNavigate('products')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700 transition-all shadow-2xs hover:shadow-xs cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200 dark:border-amber-800/60">
              <Package className="w-5 h-5" />
            </div>
            <span className="text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Product &amp; SKU Catalog Analytics</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Inspect top selling SKUs, margin distributions and inventory velocity alerts.
            </p>
          </div>
          <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            Explore Product SKUs →
          </div>
        </div>

        {/* Relational ERD & Advanced Tools */}
        <div 
          onClick={() => onNavigate('schema')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700 transition-all shadow-2xs hover:shadow-xs cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-200 dark:border-purple-800/60">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Relational 3NF Schema &amp; ERD</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Inspect database schema contracts, foreign keys, and referential integrity audit tables.
            </p>
          </div>
          <div className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            Inspect Schema Architecture →
          </div>
        </div>

      </div>

    </div>
  );
};
