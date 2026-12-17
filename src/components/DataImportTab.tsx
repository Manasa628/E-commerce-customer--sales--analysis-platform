import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileSpreadsheet, 
  FileText, 
  FileCode, 
  FileCheck2, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowRight, 
  RefreshCw, 
  Database, 
  HelpCircle, 
  Check, 
  Sliders, 
  Eye, 
  Layers, 
  Zap,
  Info,
  ChevronDown,
  Trash2,
  GitMerge,
  Plus,
  Radio
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { ThreeMetricBadge } from './ThreeMetricBadge';
import { SemanticFieldType } from '../types/dataImport';

export const DataImportTab: React.FC = () => {
  const { 
    datasets,
    activeDatasetId,
    activeDataset, 
    isProcessing, 
    processingStage, 
    processingStageLabel, 
    uploadFile, 
    uploadMultipleFiles,
    selectDataset,
    removeDataset,
    mergeDatasets,
    loadSample, 
    resetToDemo,
    updateColumnMapping,
    setActiveTab 
  } = useData();

  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedMappingCol, setSelectedMappingCol] = useState<string | null>(null);
  const [selectedForMerge, setSelectedForMerge] = useState<string[]>([]);
  const [customMergeName, setCustomMergeName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const semanticOptions: { value: SemanticFieldType; label: string }[] = [
    { value: 'order_id', label: 'Order ID' },
    { value: 'order_date', label: 'Order Date' },
    { value: 'customer_id', label: 'Customer ID' },
    { value: 'customer_name', label: 'Customer Name' },
    { value: 'email', label: 'Customer Email' },
    { value: 'age', label: 'Age' },
    { value: 'gender', label: 'Gender' },
    { value: 'location', label: 'Location / State / City' },
    { value: 'product_id', label: 'Product ID / SKU' },
    { value: 'product_name', label: 'Product Name' },
    { value: 'category', label: 'Category' },
    { value: 'brand', label: 'Brand' },
    { value: 'quantity', label: 'Quantity Sold' },
    { value: 'price', label: 'Unit Price' },
    { value: 'revenue', label: 'Revenue / Gross Sales' },
    { value: 'discount', label: 'Discount Amount / %' },
    { value: 'profit', label: 'Profit / Margin' },
    { value: 'cost', label: 'Cost / COGS' },
    { value: 'payment_method', label: 'Payment Method' },
    { value: 'order_status', label: 'Order Status' },
    { value: 'rating', label: 'Rating / Review Stars' },
    { value: 'shipping_cost', label: 'Shipping Cost' },
    { value: 'text', label: 'General Text / Notes' },
    { value: 'unmapped', label: 'Unmapped / Ignore' },
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setErrorMessage(null);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      if (files.length === 1) {
        await processSelectedFile(files[0]);
      } else {
        await processMultipleFiles(files);
      }
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    const files = e.target.files;
    if (files && files.length > 0) {
      if (files.length === 1) {
        await processSelectedFile(files[0]);
      } else {
        await processMultipleFiles(files);
      }
    }
  };

  const processSelectedFile = async (file: File) => {
    try {
      await uploadFile(file);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to read file. Please ensure it is a valid CSV, Excel, JSON or PDF.');
    }
  };

  const processMultipleFiles = async (files: FileList | File[]) => {
    try {
      await uploadMultipleFiles(files);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to process files.');
    }
  };

  const toggleMergeSelect = (id: string) => {
    setSelectedForMerge(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleExecuteMerge = async () => {
    if (selectedForMerge.length < 2) return;
    try {
      await mergeDatasets(selectedForMerge, customMergeName || undefined);
      setSelectedForMerge([]);
      setCustomMergeName('');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to merge datasets.');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Top Header & Page Intro */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-2xl shadow-xs">
        <div className="flex items-center gap-4">
          <ThreeMetricBadge type="upload" size="lg" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                Data Import &amp; Multi-Dataset Hub
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                Multi-Dataset Ready
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
              Upload single or multiple CSV, Excel, JSON, and PDF files. Switch between active datasets, merge multiple files into a single unified schema, and audit data health.
            </p>
          </div>
        </div>

        {/* Current Active Dataset Summary Badge */}
        <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 px-4 py-2.5 rounded-xl text-xs">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <span className="text-slate-400 font-medium block">Active Source ({datasets.length} Loaded)</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[180px] inline-block">
              {activeDataset.fileName}
            </span>
          </div>
          {activeDataset.sourceType !== 'demo' && (
            <button
              onClick={resetToDemo}
              className="ml-2 px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-medium text-[11px] transition-colors cursor-pointer"
            >
              Reset to Demo
            </button>
          )}
        </div>
      </div>

      {/* Error Alert if any */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 flex items-start gap-3 text-sm animate-shake">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
          <div className="flex-1">
            <h4 className="font-bold">We couldn't process this request</h4>
            <p className="mt-0.5 text-rose-600 dark:text-rose-400">{errorMessage}</p>
          </div>
          <button 
            onClick={() => setErrorMessage(null)} 
            className="text-rose-400 hover:text-rose-600 text-xs font-bold px-2 py-1 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Processing Animated Stepper */}
      {isProcessing && (
        <div className="bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/60 p-8 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 animate-pulse" />
          
          <div className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto space-y-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/30 animate-bounce">
                <RefreshCw className="w-8 h-8 animate-spin" />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                IntelliCart is analyzing your data...
              </h3>
              <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                {processingStageLabel || 'Processing dataset...'}
              </p>
            </div>

            {/* 6-Stage Progress Indicator */}
            <div className="w-full grid grid-cols-6 gap-2 pt-2">
              {[
                { stage: 1, label: 'Upload' },
                { stage: 2, label: 'Schema' },
                { stage: 3, label: 'Quality' },
                { stage: 4, label: 'Cleaning' },
                { stage: 5, label: 'Analytics' },
                { stage: 6, label: 'Ready' }
              ].map(s => {
                const isComplete = processingStage > s.stage;
                const isCurrent = processingStage === s.stage;
                return (
                  <div key={s.stage} className="flex flex-col items-center gap-1.5">
                    <div 
                      className={`w-full h-1.5 rounded-full transition-all duration-300 ${
                        isComplete ? 'bg-emerald-500' : isCurrent ? 'bg-indigo-600 animate-pulse' : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                    <span className={`text-[10px] font-semibold ${isCurrent ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-400'}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Primary Central Upload Bento Card */}
      {!isProcessing && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Drag & Drop Zone (Supports Multi-File) */}
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`lg:col-span-2 relative group cursor-pointer border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center text-center transition-all duration-300 ${
              isDragging 
                ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 scale-[1.01]' 
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500/80 hover:bg-slate-50/60 dark:hover:bg-slate-900/80 shadow-xs'
            }`}
          >
            <input 
              ref={fileInputRef}
              type="file" 
              multiple
              accept=".csv,.xlsx,.xls,.json,.pdf" 
              className="hidden" 
              onChange={handleFileChange}
            />

            {/* Visual Icon Mesh */}
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 p-0.5 shadow-xl shadow-indigo-500/25 flex items-center justify-center transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300 mb-6">
              <div className="w-full h-full rounded-[22px] bg-white dark:bg-slate-950 flex items-center justify-center">
                <UploadCloud className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              Upload Single or Multiple Datasets
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mt-2 leading-relaxed">
              Drag &amp; drop one or more files here. Select multiple CSV, Excel, JSON or PDF files simultaneously to store them in your repository and switch between them anytime.
            </p>

            {/* Supported Formats Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <FileSpreadsheet className="w-3.5 h-3.5" /> CSV (.csv)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                <FileSpreadsheet className="w-3.5 h-3.5" /> Excel (.xlsx, .xls)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                <FileCode className="w-3.5 h-3.5" /> JSON (.json)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                <FileText className="w-3.5 h-3.5" /> PDF (.pdf)
              </span>
            </div>

            <button 
              type="button"
              className="mt-8 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/25 flex items-center gap-2 group-hover:scale-105 transition-all cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              Choose File(s) from Device
            </button>
          </div>

          {/* Quick 1-Click Sample Datasets Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-3xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" /> Ready-to-Test Datasets
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Or explore sample data
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Load sample datasets into your repository to test multi-dataset switching and comparison:
              </p>

              <div className="space-y-3 mt-5">
                
                {/* Sample 1: Omnichannel Sales */}
                <button
                  onClick={() => loadSample('ecommerce_sales')}
                  className="w-full text-left p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          Omnichannel Retail Q1–Q4 (.xlsx)
                        </h4>
                        <span className="text-[11px] text-slate-400">650 transactions • 5 categories</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>

                {/* Sample 2: Customer Retention Cohorts */}
                <button
                  onClick={() => loadSample('customer_retention')}
                  className="w-full text-left p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 flex items-center justify-center">
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          Customer Retention Cohorts (.csv)
                        </h4>
                        <span className="text-[11px] text-slate-400">320 loyalty accounts • Demographics</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>

                {/* Sample 3: B2B Invoices */}
                <button
                  onClick={() => loadSample('b2b_invoices')}
                  className="w-full text-left p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300 flex items-center justify-center">
                        <FileCode className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          Enterprise B2B Invoices (.json)
                        </h4>
                        <span className="text-[11px] text-slate-400">150 service bills • Billing ledger</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>

              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 flex items-center justify-between text-xs text-slate-500">
              <span>Auto-converts to 3NF schema</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Multi-Dataset Engine
              </span>
            </div>
          </div>

        </div>
      )}

      {/* MULTI-DATASET REPOSITORY & MERGE CONTROL PANEL */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Dataset Repository ({datasets.length} Loaded)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select an active dataset to drive your dashboard analytics, or select multiple datasets to merge them together.
              </p>
            </div>
          </div>

          {/* Merge Button Action */}
          {selectedForMerge.length >= 2 && (
            <div className="flex items-center gap-2 animate-fadeIn">
              <input
                type="text"
                placeholder="Merged dataset name (optional)"
                value={customMergeName}
                onChange={(e) => setCustomMergeName(e.target.value)}
                className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                onClick={handleExecuteMerge}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
              >
                <GitMerge className="w-3.5 h-3.5" />
                Merge {selectedForMerge.length} Datasets
              </button>
            </div>
          )}
        </div>

        {/* Datasets Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-3 w-10 text-center">Merge</th>
                <th className="py-3 px-3">Dataset Name</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3 text-right">Rows</th>
                <th className="py-3 px-3 text-right">Columns</th>
                <th className="py-3 px-3 text-center">Health</th>
                <th className="py-3 px-3 text-right">Size</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {datasets.map((ds) => {
                const isActive = ds.id === activeDatasetId;
                const isSelectedMerge = selectedForMerge.includes(ds.id);
                return (
                  <tr 
                    key={ds.id} 
                    className={`transition-colors ${
                      isActive 
                        ? 'bg-indigo-50/50 dark:bg-indigo-950/30 font-semibold' 
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={isSelectedMerge}
                        onChange={() => toggleMergeSelect(ds.id)}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        title="Select to merge"
                      />
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span className="truncate max-w-[200px] text-slate-900 dark:text-slate-100 font-medium">
                          {ds.fileName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="uppercase text-[10px] px-2 py-0.5 rounded-md font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {ds.fileType || 'csv'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-700 dark:text-slate-300">
                      {ds.cleanedRowCount.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-700 dark:text-slate-300">
                      {ds.columns.length}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        ds.qualityScore >= 90
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                      }`}>
                        {ds.qualityScore}%
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right text-slate-400 font-mono">
                      {ds.fileSizeFormatted}
                    </td>
                    <td className="py-3 px-3 text-center">
                      {isActive ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500 text-white shadow-2xs">
                          <CheckCircle2 className="w-3 h-3" /> Active
                        </span>
                      ) : (
                        <button
                          onClick={() => selectDataset(ds.id)}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                        >
                          Switch
                        </button>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            selectDataset(ds.id);
                            setActiveTab('overview');
                          }}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                          title="Open in Executive Overview"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {datasets.length > 1 && (
                          <button
                            onClick={() => removeDataset(ds.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-950/60 text-rose-500 transition-colors cursor-pointer"
                            title="Remove from Repository"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active Dataset Inspection & Interactive Column Mapping */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Understood Schema for: {activeDataset.fileName}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              IntelliCart automatically mapped {activeDataset.columns.length} columns to business entities with high confidence. You can modify or ignore any column below:
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Quality Score: {activeDataset.qualityScore}%
            </span>
            <button
              onClick={() => setActiveTab('overview')}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              Open Dashboard <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Column Mapping Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeDataset.columns.map((col) => {
            const isSelected = selectedMappingCol === col.originalName;
            return (
              <div 
                key={col.originalName}
                className={`p-4 rounded-2xl border transition-all ${
                  col.isIgnored 
                    ? 'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 opacity-60'
                    : isSelected 
                      ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-700 shadow-sm'
                      : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 block truncate">
                      {col.originalName}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5 truncate">
                      {col.displayName}
                    </h4>
                  </div>
                  
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    {col.confidence}% match
                  </span>
                </div>

                {/* Dropdown Selector for Semantic Type */}
                <div className="mt-3">
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Mapped As:
                  </label>
                  <div className="relative">
                    <select
                      value={col.isIgnored ? 'unmapped' : col.detectedType}
                      onChange={(e) => {
                        const val = e.target.value as SemanticFieldType;
                        if (val === 'unmapped') {
                          updateColumnMapping(col.originalName, 'unmapped', true);
                        } else {
                          updateColumnMapping(col.originalName, val, false);
                        }
                      }}
                      className="w-full text-xs font-medium bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 appearance-none pr-8 cursor-pointer"
                    >
                      {semanticOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>
                </div>

                {/* Sample Values Preview */}
                {col.sampleValues && col.sampleValues.length > 0 && (
                  <div className="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Samples: </span>
                    <span className="font-mono text-slate-600 dark:text-slate-300">
                      {col.sampleValues.slice(0, 2).map(v => String(v)).join(', ')}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Transparent Cleaning Summary Before vs After */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Data Cleaning &amp; Health Summary ({activeDataset.fileName})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Full transparency: here is what IntelliCart standardized to prepare reliable analytics.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-xs text-slate-400 block font-medium">Rows Before / After</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-1 block">
              {activeDataset.cleaningSummary.beforeRows.toLocaleString()} → {activeDataset.cleaningSummary.afterRows.toLocaleString()}
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 block">
              {activeDataset.cleaningSummary.duplicatesRemoved} duplicates pruned
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-xs text-slate-400 block font-medium">Null Values Imputed</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-1 block">
              {activeDataset.cleaningSummary.nullsImputed} Cells
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block">
              Median / Mode replacement
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-xs text-slate-400 block font-medium">Dates Standardized</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-1 block">
              {activeDataset.cleaningSummary.datesStandardized.toLocaleString()} Records
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block">
              ISO YYYY-MM-DD standard
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-xs text-slate-400 block font-medium">Data Health Score</span>
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1 block">
              {activeDataset.qualityScore} / 100
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 block">
              {activeDataset.qualityStatus}
            </span>
          </div>
        </div>

        {/* Operations Performed List */}
        {activeDataset.cleaningSummary.operationsPerformed.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
              Transformations applied automatically:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
              {activeDataset.cleaningSummary.operationsPerformed.map((op, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{op}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

    </div>
  );
};
