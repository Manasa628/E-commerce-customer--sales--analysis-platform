import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  FileText, 
  Calculator, 
  Layers, 
  Table, 
  CheckCircle2, 
  Key, 
  Link2,
  GitBranch,
  FileCode2,
  Sparkles
} from 'lucide-react';
import { SCHEMA_TABLES } from '../data/mockDatasets';

export const DataDictionaryTab: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntity, setSelectedEntity] = useState<string>('ALL');
  const [activeDocSection, setActiveDocSection] = useState<'dictionary' | 'formulas' | 'roadmap'>('dictionary');

  const allFields = SCHEMA_TABLES.flatMap(table => 
    table.fields.map(field => ({
      ...field,
      tableName: table.name,
      tableRole: table.role
    }))
  );

  const filteredFields = allFields.filter(f => {
    const matchesSearch = !searchTerm || 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      f.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.tableName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEntity = selectedEntity === 'ALL' || f.tableName.toLowerCase() === selectedEntity.toLowerCase();

    return matchesSearch && matchesEntity;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Bento Tile */}
      <div className="bg-white dark:bg-slate-900/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Data Dictionary &amp; Engineering Specifications</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
              Technical Documentation
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete technical schema definitions, column constraints, business calculation formulas, and future phase architecture.
          </p>
        </div>

        {/* View Switcher */}
        <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveDocSection('dictionary')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeDocSection === 'dictionary'
                ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Column Dictionary
          </button>
          <button
            onClick={() => setActiveDocSection('formulas')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeDocSection === 'formulas'
                ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Business Formulas
          </button>
          <button
            onClick={() => setActiveDocSection('roadmap')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeDocSection === 'roadmap'
                ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Phase 2/3 Roadmap
          </button>
        </div>
      </div>

      {activeDocSection === 'dictionary' && (
        <div className="space-y-4">
          {/* Search & Table Filter Bento Tile */}
          <div className="flex flex-col sm:flex-row gap-3 bg-white dark:bg-slate-900/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search across all fields, data types, and business descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
              />
            </div>

            <select
              value={selectedEntity}
              onChange={(e) => setSelectedEntity(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <option value="ALL">All Tables ({allFields.length} fields)</option>
              <option value="Customers">Customers</option>
              <option value="Products">Products</option>
              <option value="Orders">Orders</option>
              <option value="Shipping">Shipping</option>
              <option value="Reviews">Reviews</option>
            </select>
          </div>

          {/* Dictionary Table Bento Tile */}
          <div className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3.5">Table Name</th>
                    <th className="px-4 py-3.5">Field Name</th>
                    <th className="px-4 py-3.5">Data Type</th>
                    <th className="px-4 py-3.5">Constraint</th>
                    <th className="px-4 py-3.5">Type / Logic</th>
                    <th className="px-4 py-3.5">Business Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {filteredFields.map((f, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                        {f.tableName}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {f.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-500 dark:text-slate-400">
                        {f.type}
                      </td>
                      <td className="px-4 py-3">
                        {f.isPk ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">
                            <Key className="w-3 h-3" /> PK
                          </span>
                        ) : f.isFk ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300">
                            <Link2 className="w-3 h-3" /> FK -&gt; {f.fkTarget}
                          </span>
                        ) : (
                          <span className="text-slate-400 dark:text-slate-500 font-mono text-[11px]">NOT NULL</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {f.isCalculated ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                            <Calculator className="w-3 h-3" /> Derived
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Direct Ingest</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {f.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeDocSection === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
              <Calculator className="w-4 h-4" /> Gross Revenue
            </div>
            <p className="text-xs font-mono bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
              Gross_Revenue = Quantity * Selling_Price
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total transaction value before any marketing discounts or coupon promotions are deducted.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
              <Calculator className="w-4 h-4" /> Net Realized Revenue
            </div>
            <p className="text-xs font-mono bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
              Net_Revenue = Gross_Revenue * (1 - Discount_Pct)
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The true top-line revenue collected from the customer after applying promotional discount percentages.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
              <Calculator className="w-4 h-4" /> Cost of Goods Sold (COGS)
            </div>
            <p className="text-xs font-mono bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
              COGS = Quantity * Cost_Price
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The baseline procurement and manufacturing cost incurred to produce and inventory the items sold.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-sm">
              <Calculator className="w-4 h-4" /> Gross Profit &amp; Margin %
            </div>
            <p className="text-xs font-mono bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
              Profit = Net_Revenue - COGS | Margin% = (Profit / Net_Revenue) * 100
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Net earnings retained after product acquisition costs, expressing business profitability efficiency.
            </p>
          </div>

        </div>
      )}

      {activeDocSection === 'roadmap' && (
        <div className="space-y-4">
          
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-xs">
                  ✓
                </span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  Phase 1: Enterprise Data Foundation (Current Phase)
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-500/20">
                Complete
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pl-8">
              5 Relational Datasets generated with controlled anomalies, automated 4-stage Python cleaning pipeline, 
              100% referential integrity validation, financial feature engineering, interactive ERD, and statistical profiling.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold text-xs">
                  2
                </span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  Phase 2: SQL Database Analytics &amp; RFM Customer Segmentation
                </h3>
              </div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-500/20">
                Up Next
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pl-8">
              MySQL schema migration, 20+ complex analytical SQL queries (window functions, CTEs), Python RFM scoring model (Recency, Frequency, Monetary), 
              K-Means customer clustering, and Churn Risk prediction algorithms.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold text-xs">
                  3
                </span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  Phase 3: Executive Power BI &amp; Predictive Forecasting
                </h3>
              </div>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2.5 py-1 rounded-lg border border-purple-200 dark:border-purple-500/20">
                Planned
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pl-8">
              Star Schema data modeling, advanced DAX time intelligence, interactive multi-page Power BI dashboard mockups, 
              and ARIMA/Prophet machine learning sales forecasting.
            </p>
          </div>

        </div>
      )}

    </div>
  );
};
