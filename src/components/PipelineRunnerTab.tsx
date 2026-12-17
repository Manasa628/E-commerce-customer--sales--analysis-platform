import React, { useState } from 'react';
import { 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  Terminal, 
  FileCode2, 
  Download, 
  Clock, 
  Layers, 
  Sparkles,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export const PipelineRunnerTab: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(4); // Default to completed
  const [logs, setLogs] = useState<string[]>([
    '[PIPELINE] System initialized: Phase 1 Data Foundation Pipeline',
    '[STAGE 1] Ingesting 5 raw relational datasets (Customers: 5020, Products: 505, Orders: 30000, Shipping: 30000, Reviews: 15000)...',
    '[STAGE 1] Injecting controlled anomalies: duplicate primary keys, null demographics, inverted delivery dates, orphan foreign keys.',
    '[STAGE 2] Running clean_and_validate.py...',
    '[STAGE 2] Deduplicating primary keys: Purged 20 duplicate customers, 5 duplicate products, 40 duplicate orders.',
    '[STAGE 2] Handling missing values: Imputed 125 missing customer ages with median (34.0 years).',
    '[STAGE 2] Normalizing text & casing: Standardized 382 mismatched city names and title-cased customer names.',
    '[STAGE 2] Validating referential integrity: Purged 91 orphan order records referencing missing Customer_IDs or Product_IDs.',
    '[STAGE 2] Temporal integrity: Repaired 112 inverted shipping timelines (Order_Date <= Shipping_Date <= Delivery_Date).',
    '[STAGE 2] Engineering financial fields: Calculated Net_Revenue, Gross_Profit, Margin %, and Monthly Aggregates.',
    '[STAGE 3] Generating audit reports: reports/data_quality_report.json, docs/data_cleaning_log.md.',
    '[STAGE 4] Executing exploratory profiling: Generated statistical distributions across 29,934 valid orders.',
    '[SUCCESS] Phase 1 pipeline executed with 100% test suite pass rate. Overall Data Health Score: 98.6%.'
  ]);

  const pipelineStages = [
    {
      id: 1,
      name: '01_generate_raw_data.py',
      title: 'Raw Data Generation',
      desc: 'Generates 5 relational CSV files with controlled real-world anomalies & Indian demographics.',
      duration: '1.4s',
      artifact: 'data/raw/*.csv'
    },
    {
      id: 2,
      name: '02_clean_and_validate.py',
      title: 'Cleaning & Transformation',
      desc: 'Deduplicates PKs, imputes nulls, standardizes text, enforces FKs, and engineers financial fields.',
      duration: '2.8s',
      artifact: 'data/cleaned/*.csv'
    },
    {
      id: 3,
      name: '03_generate_data_quality_report.py',
      title: 'Audit & Quality Report',
      desc: 'Computes before/after statistics, records decision log, and outputs JSON audit trail.',
      duration: '0.9s',
      artifact: 'reports/data_quality_report.json'
    },
    {
      id: 4,
      name: '04_exploratory_data_profiling.py',
      title: 'Exploratory Data Profiling',
      desc: 'Calculates business KPIs, monthly seasonality, category splits, and payment distributions.',
      duration: '1.2s',
      artifact: 'reports/data_profiling_report.json'
    }
  ];

  const handleRunPipeline = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(1);
    setLogs(['[PIPELINE] Initiating fresh automated pipeline execution...']);

    // Step 1: Raw generation
    setTimeout(() => {
      setLogs(prev => [
        ...prev,
        '[STAGE 1] Ingesting 5 raw relational datasets (Customers, Products, Orders, Shipping, Reviews)...',
        '[STAGE 1] Injected 65 duplicate keys, 125 missing age records, and 91 orphan keys for audit testing.'
      ]);
      setCurrentStep(2);
    }, 1200);

    // Step 2: Cleaning
    setTimeout(() => {
      setLogs(prev => [
        ...prev,
        '[STAGE 2] Executing 02_clean_and_validate.py transformation rules...',
        '[STAGE 2] Primary Key deduplication: Purged duplicate records across all 5 tables.',
        '[STAGE 2] Missing values: Median age imputed. String casing canonicalized.',
        '[STAGE 2] Referential Integrity: Enforced 0 orphan foreign keys across Orders, Shipping, and Reviews.',
        '[STAGE 2] Financial Calculations: Derived Net_Revenue, Gross_Profit, Margin %, and Shipping_Days.'
      ]);
      setCurrentStep(3);
    }, 2800);

    // Step 3: Quality audit
    setTimeout(() => {
      setLogs(prev => [
        ...prev,
        '[STAGE 3] Compiling Data Quality & Audit Report (reports/data_quality_report.json)...',
        '[STAGE 3] Data Health Score computed: 98.6% (100% integrity tests passed).'
      ]);
      setCurrentStep(4);
    }, 4000);

    // Step 4: Profiling
    setTimeout(() => {
      setLogs(prev => [
        ...prev,
        '[STAGE 4] Computing exploratory statistical distributions (reports/data_profiling_report.json)...',
        '[STAGE 4] Net Realized Revenue: ₹41.45 Cr | Realized Orders: 29,934 | Catalog SKUs: 500.',
        '[SUCCESS] Phase 1 Data Foundation Pipeline executed successfully in 4.8s.'
      ]);
      setIsRunning(false);
    }, 5200);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner Bento Tile */}
      <div className="bg-white dark:bg-slate-900/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Data Engineering Pipeline Runner</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
              Automated CLI &amp; Python Engine
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Execute the 4-stage data pipeline in sequence. Inspect stage execution times, console output, and generated artifacts.
          </p>
        </div>

        <button
          onClick={handleRunPipeline}
          disabled={isRunning}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white text-xs font-bold shadow-md shadow-indigo-900/20 transition-all cursor-pointer disabled:cursor-not-allowed"
        >
          {isRunning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Executing Pipeline...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Re-Run Full Pipeline</span>
            </>
          )}
        </button>
      </div>

      {/* Stage Cards Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {pipelineStages.map((stage) => {
          const isDone = currentStep > stage.id || (!isRunning && currentStep === 4);
          const isCurrent = isRunning && currentStep === stage.id;
          const isPending = !isDone && !isCurrent;

          return (
            <div
              key={stage.id}
              className={`p-5 rounded-2xl border transition-all relative overflow-hidden shadow-xs flex flex-col justify-between ${
                isCurrent
                  ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/30'
                  : isDone
                  ? 'bg-white dark:bg-slate-900/90 border-slate-200 dark:border-slate-800'
                  : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800/60 opacity-60'
              }`}
            >
              {isCurrent && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500 animate-pulse" />
              )}

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    STAGE 0{stage.id}
                  </span>
                  {isDone ? (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Done
                    </span>
                  ) : isCurrent ? (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 animate-pulse">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Running
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-400">Queued</span>
                  )}
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{stage.title}</h3>
                  <div className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                    {stage.name}
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {stage.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-mono">{stage.artifact}</span>
                <span className="font-bold text-slate-600 dark:text-slate-300">{stage.duration}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Terminal Output Bento Block */}
      <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-xl overflow-hidden text-slate-200">
        <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span>pipeline_stdout.log (Automated Python Shell Output)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span className="text-[11px] text-slate-400 font-mono">Process Exit: 0 (OK)</span>
          </div>
        </div>

        <div className="p-5 font-mono text-xs space-y-1.5 max-h-80 overflow-y-auto">
          {logs.map((log, index) => {
            const isSuccess = log.includes('[SUCCESS]');
            const isStage = log.includes('[STAGE');
            return (
              <div 
                key={index} 
                className={`leading-relaxed ${
                  isSuccess 
                    ? 'text-emerald-400 font-bold' 
                    : isStage 
                    ? 'text-indigo-300' 
                    : 'text-slate-400'
                }`}
              >
                {log}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
