import React from 'react';
import { 
  X, 
  Download, 
  FileSpreadsheet, 
  FileCode2, 
  BookOpen, 
  CheckCircle2, 
  Database, 
  Layers,
  Sparkles
} from 'lucide-react';
import { 
  SAMPLE_CUSTOMERS_CLEAN, 
  SAMPLE_PRODUCTS_CLEAN, 
  SAMPLE_ORDERS_CLEAN, 
  SAMPLE_SHIPPING_CLEAN, 
  SAMPLE_REVIEWS_CLEAN, 
  SAMPLE_ENRICHED_FACT,
  DATASET_QUALITY_SUMMARIES,
  PROFILING_KPIS,
  MONTHLY_SALES_TREND
} from '../data/mockDatasets';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const downloadJson = (filename: string, data: any) => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadCsv = (filename: string, data: any[]) => {
    if (!data || data.length === 0) return;
    const headers = Object.keys(data[0]).filter(k => !k.startsWith('_'));
    const csvRows = [
      headers.join(','),
      ...data.map((row: any) =>
        headers.map(h => {
          const val = row[h] ?? '';
          return `"${String(val).replace(/"/g, '""')}"`;
        }).join(',')
      )
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Export Phase 1 Artifacts &amp; Datasets</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Download clean relational tables, audit reports, and BI ready facts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Relational Clean Datasets */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Database className="w-4 h-4 text-indigo-500" />
              Cleaned Relational Datasets (CSV)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              
              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-200">customers_cleaned.csv</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">5,000 customers • Deduplicated</div>
                </div>
                <button
                  onClick={() => downloadCsv('customers_cleaned.csv', SAMPLE_CUSTOMERS_CLEAN)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold cursor-pointer"
                >
                  CSV
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-200">products_cleaned.csv</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">500 catalog SKUs • Pricing intact</div>
                </div>
                <button
                  onClick={() => downloadCsv('products_cleaned.csv', SAMPLE_PRODUCTS_CLEAN)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold cursor-pointer"
                >
                  CSV
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-200">orders_cleaned.csv</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">29,934 transactions • Derived metrics</div>
                </div>
                <button
                  onClick={() => downloadCsv('orders_cleaned.csv', SAMPLE_ORDERS_CLEAN)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold cursor-pointer"
                >
                  CSV
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-200">shipping_cleaned.csv</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">29,934 deliveries • Normalized</div>
                </div>
                <button
                  onClick={() => downloadCsv('shipping_cleaned.csv', SAMPLE_SHIPPING_CLEAN)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold cursor-pointer"
                >
                  CSV
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-200">reviews_cleaned.csv</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">14,966 reviews • Sentiment tagged</div>
                </div>
                <button
                  onClick={() => downloadCsv('reviews_cleaned.csv', SAMPLE_REVIEWS_CLEAN)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold cursor-pointer"
                >
                  CSV
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-950/30 text-xs">
                <div>
                  <div className="font-bold text-indigo-700 dark:text-indigo-300">fact_orders_enriched.csv</div>
                  <div className="text-[11px] text-indigo-600/70 dark:text-indigo-300/70">Unified BI Star Schema Master</div>
                </div>
                <button
                  onClick={() => downloadCsv('fact_orders_enriched.csv', SAMPLE_ENRICHED_FACT)}
                  className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer shadow-xs"
                >
                  CSV
                </button>
              </div>

            </div>
          </div>

          {/* Audit & Profiling Reports */}
          <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <FileCode2 className="w-4 h-4 text-emerald-500" />
              Machine-Readable Audit &amp; Profiling Reports (JSON)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              
              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-200">data_quality_report.json</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Nulls, duplicates, test suite</div>
                </div>
                <button
                  onClick={() => downloadJson('data_quality_report.json', DATASET_QUALITY_SUMMARIES)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 font-semibold cursor-pointer"
                >
                  JSON
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-200">data_profiling_report.json</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">KPIs, monthly sales, distributions</div>
                </div>
                <button
                  onClick={() => downloadJson('data_profiling_report.json', { kpis: PROFILING_KPIS, trends: MONTHLY_SALES_TREND })}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 font-semibold cursor-pointer"
                >
                  JSON
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Ready for Phase 2 MySQL / Phase 3 Power BI Ingestion</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
