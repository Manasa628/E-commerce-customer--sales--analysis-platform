import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Layers, 
  ExternalLink,
  Info,
  Database,
  Users,
  Package,
  ShoppingCart,
  Truck,
  Star,
  Sparkles
} from 'lucide-react';
import { 
  SAMPLE_CUSTOMERS_CLEAN, 
  SAMPLE_CUSTOMERS_RAW, 
  SAMPLE_PRODUCTS_CLEAN, 
  SAMPLE_ORDERS_CLEAN, 
  SAMPLE_SHIPPING_CLEAN, 
  SAMPLE_REVIEWS_CLEAN, 
  SAMPLE_ENRICHED_FACT 
} from '../data/mockDatasets';

export const DatasetExplorerTab: React.FC = () => {
  const [activeDataset, setActiveDataset] = useState<'customers' | 'products' | 'orders' | 'shipping' | 'reviews' | 'enriched'>('orders');
  const [viewMode, setViewMode] = useState<'clean' | 'raw'>('clean');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Selected row for detail drawer
  const [selectedRow, setSelectedRow] = useState<any | null>(null);

  // Source data resolution
  const currentData = useMemo(() => {
    switch (activeDataset) {
      case 'customers':
        return viewMode === 'raw' ? SAMPLE_CUSTOMERS_RAW : SAMPLE_CUSTOMERS_CLEAN;
      case 'products':
        return SAMPLE_PRODUCTS_CLEAN;
      case 'orders':
        return SAMPLE_ORDERS_CLEAN;
      case 'shipping':
        return SAMPLE_SHIPPING_CLEAN;
      case 'reviews':
        return SAMPLE_REVIEWS_CLEAN;
      case 'enriched':
        return SAMPLE_ENRICHED_FACT;
      default:
        return [];
    }
  }, [activeDataset, viewMode]);

  // Filtered data
  const filteredData = useMemo(() => {
    return currentData.filter((row: any) => {
      // Search term matching across all string fields
      const searchMatch = !searchTerm || Object.values(row).some(
        (val) => val && String(val).toLowerCase().includes(searchTerm.toLowerCase())
      );

      // Category filter (if applicable)
      const categoryMatch = selectedCategory === 'ALL' || row.Category === selectedCategory;

      // Status filter (if applicable)
      const statusMatch = selectedStatus === 'ALL' || 
        row.Order_Status === selectedStatus || 
        row.Delivery_Status === selectedStatus;

      return searchMatch && categoryMatch && statusMatch;
    });
  }, [currentData, searchTerm, selectedCategory, selectedStatus]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  // Handle CSV export of the active filtered dataset
  const handleExportCSV = () => {
    if (filteredData.length === 0) return;
    const headers = Object.keys(filteredData[0]).filter(k => !k.startsWith('_'));
    const csvRows = [
      headers.join(','),
      ...filteredData.map((row: any) => 
        headers.map(h => {
          const val = row[h] ?? '';
          return `"${String(val).replace(/"/g, '""')}"`;
        }).join(',')
      )
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${activeDataset}_${viewMode}_data.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Get table columns
  const columns = useMemo(() => {
    if (!currentData || currentData.length === 0) return [];
    return Object.keys(currentData[0]).filter(k => !k.startsWith('_'));
  }, [currentData]);

  // Resolve related records for detail drawer
  const relatedContext = useMemo(() => {
    if (!selectedRow) return null;

    if (activeDataset === 'orders' || activeDataset === 'enriched') {
      const custId = selectedRow.Customer_ID;
      const prodId = selectedRow.Product_ID;
      const orderId = selectedRow.Order_ID;

      const customer = SAMPLE_CUSTOMERS_CLEAN.find(c => c.Customer_ID === custId);
      const product = SAMPLE_PRODUCTS_CLEAN.find(p => p.Product_ID === prodId);
      const shipping = SAMPLE_SHIPPING_CLEAN.find(s => s.Order_ID === orderId);
      const review = SAMPLE_REVIEWS_CLEAN.find(r => r.Order_ID === orderId);

      return { customer, product, shipping, review };
    }
    return null;
  }, [selectedRow, activeDataset]);

  const datasetIcons: Record<string, any> = {
    orders: ShoppingCart,
    customers: Users,
    products: Package,
    shipping: Truck,
    reviews: Star,
    enriched: Sparkles
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Controls Bento Bar */}
      <div className="bg-white dark:bg-slate-900/90 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Relational Dataset Explorer</h2>
            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 px-2 py-0.5 rounded-full">
              {filteredData.length} records
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Inspect raw vs cleaned entities, audit deliberate simulated quality flaws, and explore derived metrics.
          </p>
        </div>

        {/* Mode Toggle: Clean vs Raw */}
        <div className="flex items-center gap-3">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
            <button
              onClick={() => { setViewMode('clean'); setCurrentPage(1); }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                viewMode === 'clean'
                  ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Cleaned (Production)
            </button>
            <button
              onClick={() => { setViewMode('raw'); setCurrentPage(1); }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                viewMode === 'raw'
                  ? 'bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-xs border border-slate-200 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Raw (Pre-Cleaning)
            </button>
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
            title="Download CSV of current view"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Dataset Selector Tabs */}
      <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'orders', label: 'Fact_Orders', count: '29,934 rows' },
          { id: 'customers', label: 'Dim_Customers', count: '5,000 rows' },
          { id: 'products', label: 'Dim_Products', count: '500 SKUs' },
          { id: 'shipping', label: 'Fulfillment_Shipping', count: '29,934 rows' },
          { id: 'reviews', label: 'Feedback_Reviews', count: '14,967 rows' },
          { id: 'enriched', label: 'Enriched_Fact_360', count: 'Unified BI' }
        ].map((ds) => {
          const Icon = datasetIcons[ds.id] || Database;
          const isActive = activeDataset === ds.id;
          return (
            <button
              key={ds.id}
              onClick={() => {
                setActiveDataset(ds.id as any);
                setCurrentPage(1);
                setSelectedCategory('ALL');
                setSelectedStatus('ALL');
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-900/20 border border-indigo-400/30'
                  : 'bg-white dark:bg-slate-900/90 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
              <span>{ds.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded ${isActive ? 'bg-indigo-700/80 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                {ds.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search records, IDs, names, cities..."
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dynamic Category/Status Filters */}
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {(activeDataset === 'products' || activeDataset === 'enriched') && (
            <select
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <option value="ALL">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home & Kitchen">Home &amp; Kitchen</option>
              <option value="Beauty & Personal Care">Beauty &amp; Care</option>
              <option value="Sports & Fitness">Sports &amp; Fitness</option>
            </select>
          )}

          {(activeDataset === 'orders' || activeDataset === 'shipping' || activeDataset === 'enriched') && (
            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <option value="ALL">All Statuses</option>
              <option value="Delivered">Delivered</option>
              <option value="Shipped">Shipped</option>
              <option value="Processing">Processing</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Returned">Returned</option>
            </select>
          )}
        </div>
      </div>

      {/* Main Table Bento Container */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3.5 text-center w-10">#</th>
                {columns.map((col) => (
                  <th key={col} className="px-4 py-3.5 whitespace-nowrap">
                    {col.replace(/_/g, ' ')}
                  </th>
                ))}
                <th className="px-4 py-3.5 text-center">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 2} className="py-12 text-center text-slate-400">
                    No matching records found for query "{searchTerm}".
                  </td>
                </tr>
              ) : (
                paginatedData.map((row: any, idx: number) => {
                  const isAnomaly = row._isAnomaly;
                  return (
                    <tr 
                      key={idx} 
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                        isAnomaly ? 'bg-amber-50/50 dark:bg-amber-950/20' : ''
                      }`}
                    >
                      <td className="px-4 py-3 text-center text-slate-400 font-mono text-[11px]">
                        {(currentPage - 1) * itemsPerPage + idx + 1}
                      </td>

                      {columns.map((col) => {
                        const val = row[col];
                        const isPk = col.endsWith('_ID') && !col.includes('Customer') && !col.includes('Product');
                        const isFk = col === 'Customer_ID' || col === 'Product_ID';
                        const isRevenue = col.includes('Revenue') || col.includes('Price') || col.includes('Profit') || col.includes('Cost');
                        const isStatus = col.includes('Status');

                        return (
                          <td key={col} className="px-4 py-3 whitespace-nowrap">
                            {isStatus ? (
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                val === 'Delivered'
                                  ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                                  : val === 'Shipped' || val === 'In Transit'
                                  ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300'
                                  : val === 'Cancelled' || val === 'Returned'
                                  ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300'
                                  : 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                              }`}>
                                {val}
                              </span>
                            ) : isPk ? (
                              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                                {val}
                              </span>
                            ) : isFk ? (
                              <span className="font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[11px]">
                                {val}
                              </span>
                            ) : isRevenue && typeof val === 'number' ? (
                              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                                ₹{val.toLocaleString()}
                              </span>
                            ) : val === null || val === undefined ? (
                              <span className="text-rose-500 italic font-mono">NULL</span>
                            ) : (
                              <span>{String(val)}</span>
                            )}
                          </td>
                        );
                      })}

                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => setSelectedRow(row)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          title="View 360 Detail Drawer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div>
            Showing <strong className="text-slate-900 dark:text-slate-100">
              {filteredData.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
            </strong> to <strong className="text-slate-900 dark:text-slate-100">
              {Math.min(currentPage * itemsPerPage, filteredData.length)}
            </strong> of <strong className="text-slate-900 dark:text-slate-100">{filteredData.length}</strong> records
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 font-semibold text-slate-700 dark:text-slate-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Row Detail 360 Slide-Over Drawer */}
      {selectedRow && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
            
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    Record 360 Detail View
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    Entity: {activeDataset} • ID: {selectedRow.Order_ID || selectedRow.Customer_ID || selectedRow.Product_ID || selectedRow.Shipping_ID || selectedRow.Review_ID}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedRow(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
              
              {/* Anomaly Callout if flagged */}
              {selectedRow._isAnomaly && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 space-y-1 text-amber-900 dark:text-amber-300">
                  <div className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Simulated Ingestion Flaw Flagged
                  </div>
                  <p className="text-[11px] text-amber-800 dark:text-amber-400">
                    {selectedRow._anomalyReason || 'Deliberate quality flaw injected in raw simulation for ETL testing.'}
                  </p>
                </div>
              )}

              {/* Entity Fields Grid */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-[11px] text-slate-400">
                  Entity Attributes &amp; Metrics
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(selectedRow)
                    .filter(([k]) => !k.startsWith('_'))
                    .map(([key, val]) => (
                      <div key={key} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/80">
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{key.replace(/_/g, ' ')}</div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate font-mono">
                          {typeof val === 'number' && key.includes('Revenue') ? `₹${val.toLocaleString()}` : String(val)}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Related Dimensional Records (Orders 360) */}
              {relatedContext && (
                <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-[11px] text-slate-400">
                    Linked Relational Entities (Foreign Key Joins)
                  </h4>

                  {relatedContext.customer && (
                    <div className="p-3.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/20 space-y-1">
                      <div className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" /> Customer Dimension
                      </div>
                      <div className="text-slate-600 dark:text-slate-300">
                        {relatedContext.customer.Customer_Name} ({relatedContext.customer.Gender}, {relatedContext.customer.Age} yrs) • {relatedContext.customer.City}, {relatedContext.customer.State}
                      </div>
                    </div>
                  )}

                  {relatedContext.product && (
                    <div className="p-3.5 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-500/20 space-y-1">
                      <div className="font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5" /> Product Dimension
                      </div>
                      <div className="text-slate-600 dark:text-slate-300">
                        {relatedContext.product.Product_Name} • {relatedContext.product.Category} ({relatedContext.product.Brand})
                      </div>
                    </div>
                  )}

                  {relatedContext.shipping && (
                    <div className="p-3.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-500/20 space-y-1">
                      <div className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5" /> Fulfillment Record
                      </div>
                      <div className="text-slate-600 dark:text-slate-300">
                        Status: {relatedContext.shipping.Delivery_Status} • Cost: ₹{relatedContext.shipping.Shipping_Cost}
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-end">
              <button
                onClick={() => setSelectedRow(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold cursor-pointer"
              >
                Close Drawer
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
