import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Layers, 
  FileCheck2, 
  ArrowRight, 
  Sparkles,
  HelpCircle,
  FileSpreadsheet,
  Filter,
  CheckCircle
} from 'lucide-react';
import { DATASET_QUALITY_SUMMARIES, CLEANING_DECISIONS } from '../data/mockDatasets';

export const DataQualityAuditTab: React.FC = () => {
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');

  const filteredDecisions = CLEANING_DECISIONS.filter(
    d => selectedSeverity === 'ALL' || d.severity === selectedSeverity
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner Bento Tile: Quality Score & Integrity Badge */}
      <div className="bg-white dark:bg-slate-900/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Data Quality &amp; Integrity Assurance</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                100% Pipeline Verified
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              Automated audit trail quantifying controlled raw anomalies, deduplication, statistical imputation, 
              referential integrity validation, and business field enrichment across all 5 e-commerce datasets.
            </p>
          </div>
        </div>

        {/* Quality Score Breakdown Bento Block */}
        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0 flex items-center gap-6">
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Dataset Health</div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">98.6%</div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Orphan FKs Purged</div>
            <div className="text-2xl font-black text-slate-900 dark:text-slate-100">91</div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Duplicates Pruned</div>
            <div className="text-2xl font-black text-amber-600 dark:text-amber-400">65</div>
          </div>
        </div>
      </div>

      {/* Dataset Audit Summary Table Bento Card */}
      <div className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Entity Audit &amp; Remediation Matrix</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Before-and-after row counts, duplicate resolutions, and missing value imputations</p>
          </div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Artifact: <span className="text-indigo-600 dark:text-indigo-300">reports/data_quality_report.json</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-5 py-3.5">Dataset</th>
                <th className="px-5 py-3.5 text-right">Raw Ingest</th>
                <th className="px-5 py-3.5 text-right">Duplicates Pruned</th>
                <th className="px-5 py-3.5 text-right">Nulls Imputed / Resolved</th>
                <th className="px-5 py-3.5 text-right">Cleaned Count</th>
                <th className="px-5 py-3.5 text-center">PK Uniqueness</th>
                <th className="px-5 py-3.5 text-center">FK Referential Integrity</th>
                <th className="px-5 py-3.5">Final Audit Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {DATASET_QUALITY_SUMMARIES.map((ds) => {
                const totalNulls = Object.values(ds.raw_null_summary).reduce((a, b) => a + b, 0);
                return (
                  <tr key={ds.dataset_name} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-slate-100">
                      {ds.dataset_name}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-slate-600 dark:text-slate-300">
                      {ds.raw_row_count.toLocaleString()}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-amber-600 dark:text-amber-400 font-semibold">
                      {ds.raw_duplicate_pk_count > 0 ? `-${ds.raw_duplicate_pk_count}` : '0'}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                      {totalNulls > 0 ? `${totalNulls} resolved` : '0 nulls'}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-bold text-slate-900 dark:text-slate-100">
                      {ds.cleaned_row_count.toLocaleString()}
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> 100% Unique
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Validated
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                        {ds.quality_status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Six Validation Gate Checks Bento Grid */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Automated Data Validation Test Suite</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Primary Key Constraint
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">PASSED</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Every table (Customers, Products, Orders, Shipping, Reviews) has strict uniqueness on its primary key with zero collisions.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Foreign Key Integrity
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">PASSED</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Every child record references a confirmed parent key in dimensional lookup tables. All 91 orphan records were safely purged.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Price &amp; Margin Validity
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">PASSED</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Selling price &gt; cost price across all 500 SKUs. Positive margins guaranteed with zero negative or zero price anomalies.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Chronological Ordering
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">PASSED</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Strict timeline consistency verified: Order Date &lt;= Shipping Date &lt;= Delivery Date across all completed shipments.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Discount Ceiling Clamping
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">PASSED</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              No discounts exceed corporate limit (70%). All erroneous percentage entries &gt; 1.0 were scaled back to valid decimal bounds.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Missing Demographics Imputed
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">PASSED</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Customer age nulls replaced with distribution median (32) preserving demographic curve for Phase 2 RFM segmentation.
            </p>
          </div>

        </div>
      </div>

      {/* Cleaning Decisions & Business Justifications */}
      <div className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Cleaning Rules &amp; Business Impact Log</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Formal decisions taken by the data engineering team with documented business rationale</p>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              <option value="ALL">All Severities</option>
              <option value="High">High Severity</option>
              <option value="Medium">Medium Severity</option>
              <option value="Low">Low Severity</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filteredDecisions.map((dec, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/80 space-y-2 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-indigo-700 dark:text-indigo-400">{dec.dataset}</span>
                  <span className="text-slate-400">•</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{dec.issue}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold self-start sm:self-auto ${
                  dec.severity === 'High' 
                    ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300'
                    : dec.severity === 'Medium'
                    ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                    : 'bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300'
                }`}>
                  {dec.severity} Impact
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-600 dark:text-slate-400 pt-1">
                <div>
                  <strong className="text-slate-700 dark:text-slate-300">Action:</strong> {dec.action}
                </div>
                <div>
                  <strong className="text-slate-700 dark:text-slate-300">Business Rationale:</strong> {dec.businessImpact}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
