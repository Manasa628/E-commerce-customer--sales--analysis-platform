import React from 'react';
import { 
  Package, 
  TrendingUp, 
  AlertCircle, 
  Layers, 
  ArrowUpRight, 
  Tag, 
  Sparkles, 
  CheckCircle2, 
  DollarSign, 
  BarChart3 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { ThreeMetricBadge } from './ThreeMetricBadge';

export const ProductPerformanceTab: React.FC = () => {
  const { activeDataset } = useData();
  const { isDark } = useTheme();
  const topProducts = activeDataset.topProducts;
  const lowProducts = activeDataset.lowPerformingProducts;
  const categories = activeDataset.categoryBreakdown;
  const kpis = activeDataset.computedKPIs;

  const gridStroke = isDark ? '#334155' : '#E2E8F0';
  const textFill = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#111827' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';
  const tooltipText = isDark ? '#F8FAFC' : '#0F172A';

  const categoryColors = ['#2563EB', '#7C3AED', '#EC4899', '#059669', '#D97706', '#0284C7', '#8B5CF6'];

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs transition-colors">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200 dark:border-amber-800/60 shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                Product Performance &amp; Catalog Intelligence
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                Merchandise Analytics
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
              SKU velocity, category gross merchandise value (GMV), profit margin analysis, and inventory optimization.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
            {topProducts.length} Top SKUs Tracked
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-xs font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            {categories.length} Active Categories
          </span>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Total Units Sold</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1 block font-mono">
              {kpis.totalUnitsSold.toLocaleString()}
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 block">
              Across {kpis.totalOrders.toLocaleString()} orders
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200 dark:border-indigo-800/60">
            <Package className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Catalog Profit Margin</span>
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1 block font-mono">
              {kpis.profitMarginPct}%
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block">
              ${kpis.totalProfit.toLocaleString()} Net Margin
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800/60">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Leading Category</span>
            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-1 block truncate max-w-[150px]">
              {categories[0]?.category || 'General'}
            </span>
            <span className="text-[11px] text-indigo-500 font-semibold mt-0.5 block">
              {categories[0]?.sharePct || 0}% GMV Share
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-blue-800/60">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Avg Product Rating</span>
            <span className="text-2xl font-bold text-amber-500 mt-1 block">
              ★ {kpis.avgRating || 4.6} / 5.0
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block">
              Verified review sentiment
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200 dark:border-amber-800/60">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Category Performance Matrix (Donut + Bar Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Category Share Donut */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Category GMV Share
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Revenue distribution across departments
            </p>
          </div>

          <div className="h-64 w-full my-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="revenue"
                  nameKey="category"
                  animationDuration={600}
                >
                  {categories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Revenue']}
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
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {categories.slice(0, 5).map((c, i) => (
              <div key={c.category} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: categoryColors[i % categoryColors.length] }} />
                  <span className="text-slate-600 dark:text-slate-300 font-medium truncate max-w-[130px]">{c.category}</span>
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200">{c.sharePct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Revenue Bar Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Category Revenue Breakdown
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Total revenue generated by product category
            </p>
          </div>

          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categories} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} opacity={0.6} />
                <XAxis 
                  dataKey="category" 
                  tick={{ fontSize: 10, fill: textFill }}
                  interval={0}
                  stroke={gridStroke}
                />
                <YAxis 
                  tick={{ fontSize: 10, fill: textFill }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  stroke={gridStroke}
                />
                <Tooltip 
                  formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Revenue']}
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
                <Bar dataKey="revenue" radius={[6, 6, 0, 0]} animationDuration={600} animationEasing="ease-out">
                  {categories.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={categoryColors[index % categoryColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <span>Leading Driver: <strong>{categories[0]?.category || 'General'}</strong></span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> High Margins Sustained
            </span>
          </div>
        </div>

      </div>

      {/* Top 8 Selling Products Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              Top Performing Products by Revenue
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Ranked by total gross sales contribution
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            High Velocity SKUs
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-200/80 dark:border-slate-800 rounded-2xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4">Rank / SKU</th>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Units Sold</th>
                <th className="py-3 px-4 text-right">Total Revenue</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono text-slate-700 dark:text-slate-300">
              {topProducts.map((p, index) => (
                <tr key={p.productId} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1.5 font-bold text-indigo-600 dark:text-indigo-400">
                      <span className="w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] flex items-center justify-center font-sans font-black">
                        {index + 1}
                      </span>
                      {p.productId}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-sans font-semibold text-slate-900 dark:text-slate-100">
                    {p.name}
                  </td>
                  <td className="py-3 px-4 font-sans">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]">
                      {p.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-sans font-bold">
                    {p.unitsSold.toLocaleString()} units
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-900 dark:text-slate-100">
                    ${p.revenue.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-center font-sans">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                      <CheckCircle2 className="w-3 h-3" /> Flagship
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Underperforming SKUs Action Alert */}
      {lowProducts.length > 0 && (
        <div className="p-6 rounded-3xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                Low Velocity Merchandise Optimization Notice
              </h4>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
                Identified {lowProducts.length} low-velocity SKUs (e.g., {lowProducts.slice(0, 2).map(p => p.name).join(', ')}). Consider bundle deals or clearance discounts to release working capital.
              </p>
            </div>
          </div>
          <button className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs shrink-0 transition-colors">
            Generate Clearance Plan
          </button>
        </div>
      )}

    </div>
  );
};
