import React, { useState } from 'react';
import { 
  Layers, 
  Key, 
  Link2, 
  Calculator, 
  ArrowRight, 
  Database, 
  Table, 
  CheckCircle2, 
  Sparkles,
  Info,
  Copy,
  Check,
  Code2
} from 'lucide-react';
import { SCHEMA_TABLES } from '../data/mockDatasets';

export const SchemaERDTab: React.FC = () => {
  const [selectedTableId, setSelectedTableId] = useState<string>('orders');
  const [viewMode, setViewMode] = useState<'relational' | 'dimensional'>('relational');
  const [copied, setCopied] = useState(false);

  const selectedTable = SCHEMA_TABLES.find(t => t.id === selectedTableId) || SCHEMA_TABLES[2];

  const handleCopySQL = () => {
    navigator.clipboard.writeText(`-- SQL Schema for ${selectedTable.name}\n-- Role: ${selectedTable.role}\n-- Primary Key: ${selectedTable.primaryKey}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Bento Tile */}
      <div className="bg-white dark:bg-slate-900/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Relational Schema Architecture &amp; ERD</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
              3rd Normal Form (3NF)
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Normalized relational database structure designed for strict referential integrity in MySQL (Phase 2) 
            and seamless translation to Star Schema in Power BI (Phase 3).
          </p>
        </div>

        {/* View Switcher: Relational ERD vs Dimensional Star Schema */}
        <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setViewMode('relational')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              viewMode === 'relational'
                ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Relational Model (3NF)
          </button>
          <button
            onClick={() => setViewMode('dimensional')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              viewMode === 'dimensional'
                ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Star Schema (BI Ready)
          </button>
        </div>
      </div>

      {viewMode === 'relational' ? (
        <>
          {/* Interactive ERD Visual Diagram Bento Tile */}
          <div className="bg-white dark:bg-slate-900/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <Database className="w-4 h-4 text-indigo-500" />
                <span>Interactive ERD Visualizer (Click any entity card to inspect columns &amp; foreign keys)</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                <span className="flex items-center gap-1.5"><Key className="w-3 h-3 text-amber-500" /> Primary Key (PK)</span>
                <span className="flex items-center gap-1.5"><Link2 className="w-3 h-3 text-blue-500" /> Foreign Key (FK)</span>
                <span className="flex items-center gap-1.5"><Calculator className="w-3 h-3 text-emerald-500" /> Derived Field</span>
              </div>
            </div>

            {/* Visual Schema Graph Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              
              {/* Left Column: Dimensions (Customers & Products) */}
              <div className="md:col-span-4 space-y-4">
                
                {/* Customers Table Card */}
                <div
                  onClick={() => setSelectedTableId('customers')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedTableId === 'customers'
                      ? 'bg-indigo-50/60 dark:bg-slate-950 border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                      : 'bg-slate-50/70 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-sm text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Table className="w-4 h-4 text-indigo-500" /> Dim_Customers
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                      5,000 rows
                    </span>
                  </div>
                  <div className="mt-2.5 text-xs space-y-1 font-mono text-slate-600 dark:text-slate-300">
                    <div className="text-amber-600 dark:text-amber-400 font-bold">PK: Customer_ID</div>
                    <div className="text-slate-500 dark:text-slate-400">Customer_Name, Gender, Age</div>
                    <div className="text-slate-500 dark:text-slate-400">City, State, Registration_Date</div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                    <span>1 : N to Orders</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Products Table Card */}
                <div
                  onClick={() => setSelectedTableId('products')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedTableId === 'products'
                      ? 'bg-indigo-50/60 dark:bg-slate-950 border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                      : 'bg-slate-50/70 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-sm text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Table className="w-4 h-4 text-indigo-500" /> Dim_Products
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                      500 SKUs
                    </span>
                  </div>
                  <div className="mt-2.5 text-xs space-y-1 font-mono text-slate-600 dark:text-slate-300">
                    <div className="text-amber-600 dark:text-amber-400 font-bold">PK: Product_ID</div>
                    <div className="text-slate-500 dark:text-slate-400">Product_Name, Category, Sub_Cat</div>
                    <div className="text-slate-500 dark:text-slate-400">Brand, Cost_Price, Selling_Price</div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                    <span>1 : N to Orders</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>

              {/* Center Column: Core Transaction Fact (Orders) */}
              <div className="md:col-span-4">
                <div
                  onClick={() => setSelectedTableId('orders')}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    selectedTableId === 'orders'
                      ? 'bg-indigo-50 dark:bg-slate-950 border-indigo-500 ring-2 ring-indigo-500/30 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-indigo-500" /> Fact_Orders
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                      Central Fact
                    </span>
                  </div>

                  <div className="mt-3 text-xs space-y-1.5 font-mono text-slate-600 dark:text-slate-300">
                    <div className="text-amber-600 dark:text-amber-400 font-bold">PK: Order_ID</div>
                    <div className="text-blue-600 dark:text-blue-400 font-semibold">FK: Customer_ID → Dim_Customers</div>
                    <div className="text-blue-600 dark:text-blue-400 font-semibold">FK: Product_ID → Dim_Products</div>
                    <div className="text-slate-500 dark:text-slate-400">Order_Date, Quantity, Discount</div>
                    <div className="text-slate-500 dark:text-slate-400">Payment_Method, Order_Status</div>
                    <div className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      ⚡ Gross_Rev, Net_Rev, Profit, COGS
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                    29,934 Validated Transactions
                  </div>
                </div>
              </div>

              {/* Right Column: Satellites (Shipping & Reviews) */}
              <div className="md:col-span-4 space-y-4">
                
                {/* Shipping Table Card */}
                <div
                  onClick={() => setSelectedTableId('shipping')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedTableId === 'shipping'
                      ? 'bg-indigo-50/60 dark:bg-slate-950 border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                      : 'bg-slate-50/70 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-sm text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Table className="w-4 h-4 text-indigo-500" /> Fulfillment_Shipping
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                      1 : 1
                    </span>
                  </div>
                  <div className="mt-2.5 text-xs space-y-1 font-mono text-slate-600 dark:text-slate-300">
                    <div className="text-amber-600 dark:text-amber-400 font-bold">PK: Shipping_ID</div>
                    <div className="text-blue-600 dark:text-blue-400 font-semibold">FK: Order_ID → Fact_Orders</div>
                    <div className="text-slate-500 dark:text-slate-400">Shipping_Date, Delivery_Date</div>
                    <div className="text-slate-500 dark:text-slate-400">Shipping_Cost, Delivery_Status</div>
                  </div>
                </div>

                {/* Reviews Table Card */}
                <div
                  onClick={() => setSelectedTableId('reviews')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedTableId === 'reviews'
                      ? 'bg-indigo-50/60 dark:bg-slate-950 border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                      : 'bg-slate-50/70 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-sm text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Table className="w-4 h-4 text-indigo-500" /> Feedback_Reviews
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                      14,967 rows
                    </span>
                  </div>
                  <div className="mt-2.5 text-xs space-y-1 font-mono text-slate-600 dark:text-slate-300">
                    <div className="text-amber-600 dark:text-amber-400 font-bold">PK: Review_ID</div>
                    <div className="text-blue-600 dark:text-blue-400 font-semibold">FK: Order_ID → Fact_Orders</div>
                    <div className="text-slate-500 dark:text-slate-400">Rating (1-5), Sentiment</div>
                    <div className="text-slate-500 dark:text-slate-400">Review_Date, Review_Text</div>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Selected Table Detailed Column Specification Card */}
          <div className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{selectedTable.name} Schema Specification</h3>
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-100 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                    {selectedTable.role}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{selectedTable.description}</p>
              </div>

              <button
                onClick={handleCopySQL}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Table DDL'}</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-5 py-3.5">Field Name</th>
                    <th className="px-5 py-3.5">Data Type</th>
                    <th className="px-5 py-3.5">Key Type</th>
                    <th className="px-5 py-3.5">Foreign Key Target</th>
                    <th className="px-5 py-3.5">Business &amp; Technical Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {selectedTable.fields.map((field) => (
                    <tr key={field.name} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="px-5 py-3.5 font-mono font-bold text-slate-900 dark:text-slate-100">
                        {field.name}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-slate-500 dark:text-slate-400">
                        {field.type}
                      </td>
                      <td className="px-5 py-3.5">
                        {field.isPk && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">
                            <Key className="w-3 h-3" /> Primary Key (PK)
                          </span>
                        )}
                        {field.isFk && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300">
                            <Link2 className="w-3 h-3" /> Foreign Key (FK)
                          </span>
                        )}
                        {field.isCalculated && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                            <Calculator className="w-3 h-3" /> Derived Field
                          </span>
                        )}
                        {!field.isPk && !field.isFk && !field.isCalculated && (
                          <span className="text-slate-400 dark:text-slate-500 font-mono text-[11px]">Standard Column</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-slate-500 dark:text-slate-400 text-[11px]">
                        {field.fkTarget || '—'}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                        {field.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Dimensional Star Schema (BI Ready) */
        <div className="bg-white dark:bg-slate-900/90 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Power BI &amp; Analytics Star Schema (Phase 3)</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Denormalized analytical data model optimized for sub-second DAX slicing, RFM segmentation, and executive dashboards.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center space-y-6">
            <div className="p-6 rounded-2xl bg-indigo-600 text-white font-bold text-center shadow-lg w-72">
              <div className="text-xs uppercase tracking-wider text-indigo-200">Fact Table</div>
              <div className="text-lg mt-1">Fact_Enriched_Orders</div>
              <div className="text-xs text-indigo-200 mt-1 font-mono">29,934 records • 22 measures</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">Dim_Customer</div>
                <div className="text-xs text-slate-700 dark:text-slate-300">Demographics, State, RFM Segment</div>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">Dim_Product</div>
                <div className="text-xs text-slate-700 dark:text-slate-300">Category, Sub-Category, Brand, Margin</div>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">Dim_Date</div>
                <div className="text-xs text-slate-700 dark:text-slate-300">Year, Month, Festive Seasonality Flag</div>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">Dim_Logistics</div>
                <div className="text-xs text-slate-700 dark:text-slate-300">Delivery Velocity, Courier Status</div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
