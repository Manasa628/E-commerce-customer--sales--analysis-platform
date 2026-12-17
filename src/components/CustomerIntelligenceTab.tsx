import React, { useState } from 'react';
import { 
  Users, 
  Crown, 
  AlertTriangle, 
  TrendingUp, 
  HeartHandshake, 
  Sparkles, 
  Search, 
  Filter, 
  Download, 
  ArrowUpRight, 
  ChevronRight,
  ShieldCheck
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
import { RFMCustomerRecord } from '../types/dataImport';

export const CustomerIntelligenceTab: React.FC = () => {
  const { activeDataset } = useData();
  const { isDark } = useTheme();
  const [selectedSegment, setSelectedSegment] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const rfmSegments = activeDataset.rfmSegments;
  const customers = activeDataset.customerList;
  const kpis = activeDataset.computedKPIs;

  const gridStroke = isDark ? '#334155' : '#E2E8F0';
  const textFill = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#111827' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';
  const tooltipText = isDark ? '#F8FAFC' : '#0F172A';

  const filteredCustomers = customers.filter(c => {
    const matchesSegment = selectedSegment === 'all' || c.segment === selectedSegment;
    const matchesSearch = c.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.customerId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (c.city && c.city.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSegment && matchesSearch;
  });

  const pieData = rfmSegments.map(s => ({
    name: s.segment,
    value: s.count,
    revenue: s.revenue,
    color: s.color
  }));

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Tab Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs transition-colors">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-blue-800/60 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                Customer Intelligence &amp; Value Segments (RFM)
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                Recency • Frequency • Monetary
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
              Automatic customer cohort analysis powered by transaction recency, purchase frequency, and monetary contribution.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
            {kpis.totalCustomers.toLocaleString()} Total Customers
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-xs font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            {kpis.repeatPurchaseRate}% Repeat Buyers
          </span>
        </div>
      </div>

      {/* Top 4 Executive Customer Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Total Active Customers</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1 block font-mono">
              {kpis.totalCustomers.toLocaleString()}
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 block">
              {activeDataset.fileName}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200 dark:border-indigo-800/60">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Average Spend / Customer</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1 block font-mono">
              ${Math.round(kpis.totalRevenue / (kpis.totalCustomers || 1)).toLocaleString()}
            </span>
            <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-0.5 block">
              ${kpis.averageOrderValue.toLocaleString()} Avg Order Value
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-blue-800/60">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Repeat Purchase Rate</span>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1 block font-mono">
              {kpis.repeatPurchaseRate}%
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block">
              Multi-order account cohort
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-200 dark:border-purple-800/60">
            <HeartHandshake className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Customer Retention Health</span>
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1 block">
              Strong
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 block">
              {rfmSegments.find(s => s.segment === 'Champions')?.count || 0} VIP Champions
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800/60">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* RFM Segment Visualizer: Distribution & Revenue Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pie Distribution of Customer Segments */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              RFM Customer Segment Distribution
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Relative population of customer value tiers
            </p>
          </div>

          <div className="h-64 w-full my-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                  animationDuration={600}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(val: any, name: any, item: any) => [
                    `${Number(val).toLocaleString()} customers ($${Number(item.payload.revenue).toLocaleString()})`,
                    name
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
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {rfmSegments.slice(0, 6).map(s => (
              <div key={s.segment} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <span className="truncate text-slate-600 dark:text-slate-300 font-medium">{s.segment}</span>
                <span className="text-slate-400 ml-auto font-mono text-[11px]">{s.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Contribution by Segment */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs flex flex-col justify-between transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-500" />
                Revenue Generated by RFM Segment
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Monetary value contributed by each customer segment
              </p>
            </div>
          </div>

          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rfmSegments} margin={{ top: 10, right: 10, left: 0, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} opacity={0.6} />
                <XAxis 
                  dataKey="segment" 
                  tick={{ fontSize: 10, fill: textFill }}
                  angle={-20}
                  textAnchor="end"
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
                  {rfmSegments.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              Key Takeaway:
            </span>
            <span>
              Top 2 segments (Champions + Loyal) generate {(( (rfmSegments[0]?.revenue || 0) + (rfmSegments[1]?.revenue || 0) ) / (kpis.totalRevenue || 1) * 100).toFixed(1)}% of total revenue.
            </span>
          </div>
        </div>

      </div>


      {/* Segment Cards & Recommended Action Playbook */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          Automated Action Playbook by Customer Segment
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rfmSegments.map(s => (
            <div 
              key={s.segment} 
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{s.segment}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {s.count} users
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {s.description}
                </p>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-300 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">Total Spend</span>
                    <span className="font-bold">${s.revenue.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">Avg / User</span>
                    <span className="font-bold">${s.avgSpend.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
                  Recommended Action:
                </span>
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  {s.action}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Record Explorer Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Customer Cohort Records &amp; RFM Scores
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Showing {filteredCustomers.length} out of {customers.length} mapped customer profiles
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search name, ID or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-slate-200"
              />
            </div>

            {/* Segment Filter */}
            <select
              value={selectedSegment}
              onChange={(e) => setSelectedSegment(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="all">All Segments</option>
              {rfmSegments.map(s => (
                <option key={s.segment} value={s.segment}>{s.segment}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-slate-200/80 dark:border-slate-800 rounded-2xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4">Customer ID</th>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Segment</th>
                <th className="py-3 px-4 text-center">R-Score</th>
                <th className="py-3 px-4 text-center">F-Score</th>
                <th className="py-3 px-4 text-center">M-Score</th>
                <th className="py-3 px-4 text-right">Orders</th>
                <th className="py-3 px-4 text-right">Total Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono text-slate-700 dark:text-slate-300">
              {filteredCustomers.slice(0, 20).map((c) => (
                <tr key={c.customerId} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-indigo-600 dark:text-indigo-400">
                    {c.customerId}
                  </td>
                  <td className="py-2.5 px-4 font-sans font-medium text-slate-900 dark:text-slate-100">
                    {c.customerName}
                    {c.city && <span className="text-[11px] text-slate-400 block font-normal">{c.city}</span>}
                  </td>
                  <td className="py-2.5 px-4 font-sans">
                    <span 
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{ 
                        backgroundColor: `${rfmSegments.find(s => s.segment === c.segment)?.color}20`,
                        color: rfmSegments.find(s => s.segment === c.segment)?.color || '#6366f1'
                      }}
                    >
                      {c.segment}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center">{c.rScore}/5</td>
                  <td className="py-2.5 px-4 text-center">{c.fScore}/5</td>
                  <td className="py-2.5 px-4 text-center">{c.mScore}/5</td>
                  <td className="py-2.5 px-4 text-right font-sans">{c.frequencyOrders}</td>
                  <td className="py-2.5 px-4 text-right font-bold text-slate-900 dark:text-slate-100">
                    ${c.monetarySpend.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length > 20 && (
          <p className="text-[11px] text-slate-400 text-center pt-2">
            Showing top 20 customer records. Filter or search above to inspect specific cohorts.
          </p>
        )}
      </div>

    </div>
  );
};
