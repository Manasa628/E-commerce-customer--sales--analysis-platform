import React, { createContext, useContext, useState, useMemo } from 'react';
import { 
  UploadedDatasetState, 
  SemanticFieldType, 
  ChatMessage, 
  ColumnMapping 
} from '../types/dataImport';
import { parseUploadedFile } from '../utils/fileParsers';
import { 
  detectColumnMappings, 
  auditDataQuality, 
  cleanAndStandardizeDataset, 
  computeUniversalAnalytics, 
  getSampleDataset,
  mergeMultipleDatasets 
} from '../utils/dataEngine';
import {
  PROFILING_KPIS,
  CATEGORY_PERFORMANCE,
  MONTHLY_SALES_TREND,
  TOP_STATES_DIST,
  PAYMENT_METHOD_DIST,
  SAMPLE_ORDERS_CLEAN,
  SAMPLE_CUSTOMERS_CLEAN
} from '../data/mockDatasets';

interface DataContextType {
  datasets: UploadedDatasetState[];
  activeDatasetId: string;
  activeDataset: UploadedDatasetState;
  isProcessing: boolean;
  processingStage: number;
  processingStageLabel: string;
  chatMessages: ChatMessage[];
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  uploadFile: (file: File) => Promise<void>;
  uploadMultipleFiles: (files: FileList | File[]) => Promise<void>;
  selectDataset: (id: string) => void;
  removeDataset: (id: string) => void;
  mergeDatasets: (datasetIds: string[], customName?: string) => Promise<void>;
  loadSample: (sampleType: 'ecommerce_sales' | 'customer_retention' | 'b2b_invoices') => Promise<void>;
  resetToDemo: () => void;
  updateColumnMapping: (originalName: string, newType: SemanticFieldType, isIgnored?: boolean) => void;
  recomputeWithMappings: (columns: ColumnMapping[]) => void;
  askAIAnalyst: (question: string) => Promise<void>;
  clearChat: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial Demo Dataset State (Preserving all Phase 1 Enterprise Metrics)
const createInitialDemoState = (): UploadedDatasetState => {
  const initialColumns = [
    { originalName: 'Order_ID', detectedType: 'order_id' as const, displayName: 'Order ID', confidence: 99, sampleValues: ['ORD-1001', 'ORD-1002'] },
    { originalName: 'Customer_ID', detectedType: 'customer_id' as const, displayName: 'Customer ID', confidence: 98, sampleValues: ['CUST-001', 'CUST-002'] },
    { originalName: 'Customer_Name', detectedType: 'customer_name' as const, displayName: 'Customer Name', confidence: 96, sampleValues: ['Aarav Patel', 'Diya Sharma'] },
    { originalName: 'Order_Date', detectedType: 'order_date' as const, displayName: 'Order Date', confidence: 99, sampleValues: ['2024-01-15', '2024-01-16'] },
    { originalName: 'Category', detectedType: 'category' as const, displayName: 'Category', confidence: 97, sampleValues: ['Electronics', 'Fashion'] },
    { originalName: 'Product_Name', detectedType: 'product_name' as const, displayName: 'Product Name', confidence: 95, sampleValues: ['Smart LED TV', 'Denim Jacket'] },
    { originalName: 'Quantity', detectedType: 'quantity' as const, displayName: 'Quantity', confidence: 95, sampleValues: [1, 2] },
    { originalName: 'Selling_Price', detectedType: 'price' as const, displayName: 'Unit Price', confidence: 96, sampleValues: [24999, 1899] },
    { originalName: 'Net_Revenue', detectedType: 'revenue' as const, displayName: 'Net Revenue', confidence: 98, sampleValues: [22499, 1709] },
    { originalName: 'Profit', detectedType: 'profit' as const, displayName: 'Profit', confidence: 94, sampleValues: [4500, 380] },
    { originalName: 'Payment_Method', detectedType: 'payment_method' as const, displayName: 'Payment Method', confidence: 95, sampleValues: ['UPI', 'Credit Card'] },
    { originalName: 'Order_Status', detectedType: 'order_status' as const, displayName: 'Order Status', confidence: 95, sampleValues: ['Delivered', 'Shipped'] },
  ];

  const totalRev = PROFILING_KPIS.total_net_revenue;
  const catBreakdown = CATEGORY_PERFORMANCE.map(c => ({
    category: c.category,
    revenue: c.net_revenue,
    orderCount: c.order_volume,
    sharePct: Number(((c.net_revenue / totalRev) * 100).toFixed(1))
  }));

  return {
    id: 'demo-enterprise-2024',
    sourceType: 'demo',
    fileName: 'Enterprise_Ecommerce_Validated_3NF.csv',
    fileSizeFormatted: '18.4 MB',
    uploadTime: 'Production Baseline',
    fileType: 'demo',
    datasetType: 'Mixed E-Commerce Dataset',
    rawRowCount: 30025,
    cleanedRowCount: 29934,
    columnCount: initialColumns.length,
    columns: initialColumns,
    rawRows: SAMPLE_ORDERS_CLEAN as any[],
    cleanedRows: SAMPLE_ORDERS_CLEAN as any[],
    qualityScore: 98,
    qualityStatus: 'Good',
    qualityIssues: [
      {
        type: 'missing_values',
        severity: 'low',
        title: '41 Null Age Imputations Resolved',
        description: 'Imputed 41 missing customer age records using the demographic median (32 yrs).',
        count: 41,
        affectedColumns: ['Age']
      },
      {
        type: 'duplicate_records',
        severity: 'low',
        title: '25 Primary Key Collisions Deduplicated',
        description: 'Enforced unique constraint across Order_ID; pruned 25 redundant records.',
        count: 25,
        affectedColumns: ['Order_ID']
      }
    ],
    cleaningSummary: {
      beforeRows: 30025,
      afterRows: 29934,
      beforeColumns: 8,
      afterColumns: 16,
      duplicatesRemoved: 91,
      nullsImputed: 41,
      datesStandardized: 29934,
      negativeValuesFixed: 12,
      operationsPerformed: [
        'Removed 91 duplicate order & customer key collisions',
        'Imputed 41 missing customer ages with demographic median (32 yrs)',
        'Derived Gross Revenue, Discount Amount, COGS, Profit & Margins',
        'Enforced 100% 3NF Referential Integrity with Products & Customers'
      ]
    },
    computedKPIs: {
      totalRevenue: PROFILING_KPIS.total_net_revenue,
      totalOrders: PROFILING_KPIS.total_orders,
      totalCustomers: PROFILING_KPIS.total_customers,
      totalUnitsSold: 58492,
      averageOrderValue: PROFILING_KPIS.average_order_value,
      repeatPurchaseRate: 64.2,
      totalProfit: PROFILING_KPIS.total_profit,
      profitMarginPct: PROFILING_KPIS.overall_profit_margin_pct,
      avgRating: PROFILING_KPIS.average_product_rating
    },
    trends: {
      monthly: MONTHLY_SALES_TREND.map(m => ({
        month: m.month,
        revenue: m.net_revenue,
        orders: Math.round(m.net_revenue / 13800),
        profit: Math.round(m.net_revenue * 0.2048)
      }))
    },
    categoryBreakdown: catBreakdown,
    topProducts: [
      { productId: 'PRD-101', name: 'Smart 4K OLED Ultra TV 55"', category: 'Electronics', revenue: 48920000, unitsSold: 980, marginPct: 22 },
      { productId: 'PRD-102', name: 'Noise-Canceling Wireless Pro Headphones', category: 'Electronics', revenue: 32400000, unitsSold: 1620, marginPct: 28 },
      { productId: 'PRD-103', name: 'Ergonomic Executive Office Chair', category: 'Home & Kitchen', revenue: 18450000, unitsSold: 890, marginPct: 19 },
      { productId: 'PRD-104', name: 'Performance Trail Running Shoes', category: 'Sports & Fitness', revenue: 14200000, unitsSold: 1420, marginPct: 25 },
      { productId: 'PRD-105', name: 'Organic Cotton Oxford Shirt', category: 'Fashion & Apparel', revenue: 11800000, unitsSold: 2360, marginPct: 34 }
    ],
    lowPerformingProducts: [
      { productId: 'PRD-498', name: 'Manual Citrus Juicer Plastic', category: 'Home & Kitchen', revenue: 124000, unitsSold: 82 },
      { productId: 'PRD-499', name: 'Generic Stylus Pen Pack', category: 'Books & Stationery', revenue: 98000, unitsSold: 140 },
      { productId: 'PRD-500', name: 'Basic Cotton Hand Towels', category: 'Home & Kitchen', revenue: 84000, unitsSold: 112 }
    ],
    paymentBreakdown: PAYMENT_METHOD_DIST.map(p => ({
      method: p.name,
      count: p.value,
      percentage: p.pct
    })),
    stateBreakdown: TOP_STATES_DIST.map(s => ({
      state: s.state,
      revenue: Math.round(s.pct * 4145150),
      orderCount: s.customers * 6
    })),
    rfmSegments: [
      { segment: 'Champions', count: 1240, revenue: 165800000, avgSpend: 133709, color: '#10B981', description: 'Bought recently, buy often and spend the most.', action: 'Reward with VIP perks and early access.' },
      { segment: 'Loyal Customers', count: 1480, revenue: 124350000, avgSpend: 84020, color: '#3B82F6', description: 'Spend good money and respond to promotions.', action: 'Upsell higher-value products and loyalty points.' },
      { segment: 'Potential Loyalists', count: 820, revenue: 49740000, avgSpend: 60658, color: '#8B5CF6', description: 'Recent customers with average frequency.', action: 'Offer membership program and tailored recommendations.' },
      { segment: 'New Customers', count: 510, revenue: 20725000, avgSpend: 40637, color: '#06B6D4', description: 'Bought most recently but low order count.', action: 'Provide smooth onboarding and welcome discounts.' },
      { segment: 'At Risk', count: 480, revenue: 33160000, avgSpend: 69083, color: '#F97316', description: 'Spent big money in past but long since last buy.', action: 'Send personalized win-back reactivation campaigns.' },
      { segment: 'Cannot Lose Them', count: 190, revenue: 16580000, avgSpend: 87263, color: '#EC4899', description: 'Made biggest purchases, haven’t returned in months.', action: 'Direct outreach, VIP incentives and dedicated survey.' },
      { segment: 'Hibernating', count: 280, revenue: 4145000, avgSpend: 14803, color: '#64748B', description: 'Low spenders who haven’t purchased in a long time.', action: 'Offer relevant steep discounts or sunset inactive emails.' }
    ],
    customerList: (SAMPLE_CUSTOMERS_CLEAN as any[]).slice(0, 100).map((c, i) => ({
      customerId: c.Customer_ID,
      customerName: c.Customer_Name,
      recencyDays: 14 + (i * 3) % 90,
      frequencyOrders: 3 + (i % 6),
      monetarySpend: 24000 + ((i * 1234) % 180000),
      rScore: 4,
      fScore: 4,
      mScore: 4,
      rfmScore: 4.2,
      segment: (i % 4 === 0 ? 'Champions' : i % 4 === 1 ? 'Loyal Customers' : i % 4 === 2 ? 'Potential Loyalists' : 'At Risk') as any,
      city: c.City,
      state: c.State
    })),
    insights: [
      {
        id: 'demo-1',
        category: 'revenue',
        type: 'revenue',
        title: 'Electronics Drives 71.8% of Gross Merchandise Value',
        shortInsight: 'Electronics generated $297.5M out of $414.5M total revenue.',
        whatHappened: 'Electronics accounted for 5,122 orders at an average selling price of $58,087.',
        whyItMatters: 'Extremely high category concentration makes the business susceptible to tech supply-chain shocks.',
        recommendedAction: 'Scale marketing spend on Fashion & Apparel and Sports & Fitness to broaden revenue diversification.',
        evidence: '71.8% GMV share • 5,122 orders • $297.5M Net Revenue',
        metricChange: '+71.8% GMV Share',
        priority: 1
      },
      {
        id: 'demo-2',
        category: 'customer',
        type: 'customer',
        title: 'Top 25% Champions Generate 69.8% of Total Profit',
        shortInsight: 'Champions and Loyal Customer segments deliver the lion\'s share of cash flow.',
        whatHappened: '2,720 customers out of 5,000 generated $290M in Net Revenue with an AOV 3.4x higher than standard buyers.',
        whyItMatters: 'Retention is 6x more capital-efficient than new customer acquisition in current market conditions.',
        recommendedAction: 'Introduce tiered VIP early access and anniversary credits to keep churn below 4.5%.',
        evidence: '2,720 VIPs • $290.1M GMV • 64.2% Repeat Rate',
        metricChange: '69.8% Profit Contribution',
        priority: 2
      },
      {
        id: 'demo-3',
        category: 'risk',
        type: 'warning',
        title: '670 High-Value Accounts Identified At-Risk',
        shortInsight: 'Combined $49.7M in historical revenue is at risk of churning.',
        whatHappened: '480 "At Risk" and 190 "Cannot Lose Them" accounts have had no order activity in over 75 days.',
        whyItMatters: 'Unaddressed customer dormancy will lead to an estimated $14.2M permanent quarterly run-rate drop.',
        recommendedAction: 'Trigger automated win-back workflow with high-intent personalized bundle discount.',
        evidence: '670 Dormant VIP Accounts • $49.7M Historical GMV',
        priority: 3
      },
      {
        id: 'demo-4',
        category: 'operational',
        type: 'positive',
        title: 'UPI & Instant Banking Account for 41.7% of Volume',
        shortInsight: 'Digital checkout velocity reduces payment gateway transaction fees by $1.8M.',
        whatHappened: '12,488 orders were fulfilled seamlessly via instant UPI rails with a 99.4% settlement success rate.',
        whyItMatters: 'Low friction checkout translates to an 8.4% improvement in shopping cart conversion rate.',
        recommendedAction: 'Partner with top payment rails for direct cash-back incentives on higher-ticket cart items.',
        evidence: '12,488 UPI checkouts • 41.7% transaction share',
        priority: 4
      }
    ]
  };
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialDemo = useMemo(() => createInitialDemoState(), []);
  const [datasets, setDatasets] = useState<UploadedDatasetState[]>([initialDemo]);
  const [activeDatasetId, setActiveDatasetId] = useState<string>(initialDemo.id);

  const activeDataset = useMemo(() => {
    return datasets.find(d => d.id === activeDatasetId) || datasets[0] || initialDemo;
  }, [datasets, activeDatasetId, initialDemo]);

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStage, setProcessingStage] = useState<number>(0);
  const [processingStageLabel, setProcessingStageLabel] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: "Hello! I'm **IntelliAnalyst**, your AI e-commerce data assistant. Ask me anything about your active dataset's sales, top products, customer segments, churn risks, or trends!",
      suggestedQuestions: [
        "What are my best selling products?",
        "Which category generates the most revenue?",
        "Who are my top customers and how much did they spend?",
        "Which customer segments are at risk of churning?",
        "What actions should I take this month to increase profit?"
      ]
    }
  ]);

  // Stage execution helper with smooth realistic updates
  const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

  /**
   * Universal File Upload Handler (Single File)
   */
  const uploadFile = async (file: File) => {
    setIsProcessing(true);
    setProcessingStage(1);
    setProcessingStageLabel(`Reading & Validating ${file.name}...`);

    try {
      await delay(350);
      const parsed = await parseUploadedFile(file);

      setProcessingStage(2);
      setProcessingStageLabel(`Extracted ${parsed.rows.length.toLocaleString()} rows. Analyzing Columns...`);
      await delay(350);

      // Automatic Column Mapping
      const columns = detectColumnMappings(parsed.headers, parsed.rows);

      setProcessingStage(3);
      setProcessingStageLabel('Auditing Data Quality & Integrity...');
      await delay(350);

      // Data Quality Audit
      const quality = auditDataQuality(parsed.rows, columns);

      setProcessingStage(4);
      setProcessingStageLabel('Applying Intelligent Cleaning & Imputation...');
      await delay(350);

      // Transparent Cleaning
      const { cleanedRows, summary: cleaningSummary } = cleanAndStandardizeDataset(parsed.rows, columns);

      setProcessingStage(5);
      setProcessingStageLabel('Computing Executive KPIs, RFM Segments & Forecasts...');
      await delay(350);

      // Universal Analytics & AI Insights
      const analytics = computeUniversalAnalytics(cleanedRows, columns);

      setProcessingStage(6);
      setProcessingStageLabel('Registering Dataset into Repository...');
      await delay(250);

      const sizeFormatted = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${(file.size / 1024).toFixed(0)} KB`;

      const newDataset: UploadedDatasetState = {
        id: `upload-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        sourceType: 'uploaded',
        fileName: file.name,
        fileSizeFormatted: sizeFormatted,
        uploadTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        fileType: parsed.fileType,
        datasetType: analytics.datasetType,
        rawRowCount: parsed.rows.length,
        cleanedRowCount: cleanedRows.length,
        columnCount: columns.length,
        columns,
        rawRows: parsed.rows,
        cleanedRows,
        qualityScore: quality.qualityScore,
        qualityStatus: quality.qualityStatus,
        qualityIssues: quality.issues,
        cleaningSummary,
        ...analytics
      };

      setDatasets(prev => [newDataset, ...prev.filter(d => d.fileName !== file.name)]);
      setActiveDatasetId(newDataset.id);
      setIsProcessing(false);
      setProcessingStage(0);

      // Automatically switch to the simple executive overview or import confirmation
      setActiveTab('overview');

      // Update AI Chat context
      setChatMessages(prev => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: `🎉 I have successfully analyzed **${file.name}** (${cleanedRows.length.toLocaleString()} rows)! I detected **${analytics.datasetType}** with a Data Quality Score of **${quality.qualityScore}%** (${quality.qualityStatus}). What would you like to explore?`,
          suggestedQuestions: [
            "What is our total revenue and average order value?",
            "What are the top 3 selling products?",
            "Which category drives the highest profit margin?",
            "Show me the customer breakdown"
          ]
        }
      ]);

    } catch (err: any) {
      setIsProcessing(false);
      setProcessingStage(0);
      throw err;
    }
  };

  /**
   * Upload Multiple Files Concurrently / In Batch
   */
  const uploadMultipleFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    setIsProcessing(true);
    const newDatasets: UploadedDatasetState[] = [];

    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      setProcessingStage(Math.min(6, i + 1));
      setProcessingStageLabel(`Processing dataset (${i + 1}/${fileArray.length}): ${file.name}...`);

      try {
        const parsed = await parseUploadedFile(file);
        const columns = detectColumnMappings(parsed.headers, parsed.rows);
        const quality = auditDataQuality(parsed.rows, columns);
        const { cleanedRows, summary: cleaningSummary } = cleanAndStandardizeDataset(parsed.rows, columns);
        const analytics = computeUniversalAnalytics(cleanedRows, columns);

        const sizeFormatted = file.size > 1024 * 1024 
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${(file.size / 1024).toFixed(0)} KB`;

        const ds: UploadedDatasetState = {
          id: `upload-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 4)}`,
          sourceType: 'uploaded',
          fileName: file.name,
          fileSizeFormatted: sizeFormatted,
          uploadTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          fileType: parsed.fileType,
          datasetType: analytics.datasetType,
          rawRowCount: parsed.rows.length,
          cleanedRowCount: cleanedRows.length,
          columnCount: columns.length,
          columns,
          rawRows: parsed.rows,
          cleanedRows,
          qualityScore: quality.qualityScore,
          qualityStatus: quality.qualityStatus,
          qualityIssues: quality.issues,
          cleaningSummary,
          ...analytics
        };

        newDatasets.push(ds);
      } catch (err) {
        console.error(`Error parsing ${file.name}:`, err);
      }
    }

    if (newDatasets.length > 0) {
      setDatasets(prev => [...newDatasets, ...prev]);
      setActiveDatasetId(newDatasets[0].id);
      setActiveTab('overview');

      setChatMessages(prev => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: `📁 Successfully loaded **${newDatasets.length} datasets** into the repository: ${newDatasets.map(d => `*${d.fileName}*`).join(', ')}. Active dataset is set to **${newDatasets[0].fileName}**.`,
          suggestedQuestions: [
            "What is our total revenue and average order value?",
            "What are the top 3 selling products?",
            "Compare metrics between datasets"
          ]
        }
      ]);
    }

    setIsProcessing(false);
    setProcessingStage(0);
  };

  /**
   * Switch Active Dataset
   */
  const selectDataset = (id: string) => {
    const found = datasets.find(d => d.id === id);
    if (found) {
      setActiveDatasetId(id);
    }
  };

  /**
   * Remove Dataset from Repository
   */
  const removeDataset = (id: string) => {
    setDatasets(prev => {
      const filtered = prev.filter(d => d.id !== id);
      if (filtered.length === 0) {
        const demo = createInitialDemoState();
        setActiveDatasetId(demo.id);
        return [demo];
      }
      if (activeDatasetId === id) {
        setActiveDatasetId(filtered[0].id);
      }
      return filtered;
    });
  };

  /**
   * Merge Multiple Datasets
   */
  const mergeDatasets = async (datasetIds: string[], customName?: string) => {
    const selected = datasets.filter(d => datasetIds.includes(d.id));
    if (selected.length < 2) return;

    setIsProcessing(true);
    setProcessingStage(3);
    setProcessingStageLabel(`Reconciling & Merging ${selected.length} Datasets...`);
    await delay(500);

    const merged = mergeMultipleDatasets(selected, customName);
    setDatasets(prev => [merged, ...prev]);
    setActiveDatasetId(merged.id);

    setIsProcessing(false);
    setProcessingStage(0);
    setActiveTab('overview');

    setChatMessages(prev => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `✨ Successfully created consolidated master dataset **${merged.fileName}** combining ${selected.map(s => s.fileName).join(' + ')} with **${merged.cleanedRowCount.toLocaleString()} clean records**!`,
        suggestedQuestions: [
          "What is our consolidated gross revenue?",
          "What are the top categories in the merged dataset?",
          "Show customer breakdown"
        ]
      }
    ]);
  };

  /**
   * Load Pre-Packaged Sample Dataset
   */
  const loadSample = async (sampleType: 'ecommerce_sales' | 'customer_retention' | 'b2b_invoices') => {
    setIsProcessing(true);
    setProcessingStage(1);
    setProcessingStageLabel('Loading curated sample dataset...');
    await delay(300);

    const sample = getSampleDataset(sampleType);
    const columns = detectColumnMappings(sample.headers, sample.rows);

    setProcessingStage(3);
    setProcessingStageLabel('Auditing data health & structure...');
    await delay(300);
    const quality = auditDataQuality(sample.rows, columns);

    setProcessingStage(4);
    setProcessingStageLabel('Standardizing formats & calculating KPIs...');
    await delay(300);
    const { cleanedRows, summary: cleaningSummary } = cleanAndStandardizeDataset(sample.rows, columns);
    const analytics = computeUniversalAnalytics(cleanedRows, columns);

    setProcessingStage(6);
    await delay(200);

    const newDataset: UploadedDatasetState = {
      id: `sample-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      sourceType: 'sample',
      fileName: sample.fileName,
      fileSizeFormatted: `${(sample.rows.length * 0.18).toFixed(1)} KB`,
      uploadTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      fileType: sample.fileType,
      datasetType: analytics.datasetType,
      rawRowCount: sample.rows.length,
      cleanedRowCount: cleanedRows.length,
      columnCount: columns.length,
      columns,
      rawRows: sample.rows,
      cleanedRows,
      qualityScore: quality.qualityScore,
      qualityStatus: quality.qualityStatus,
      qualityIssues: quality.issues,
      cleaningSummary,
      ...analytics
    };

    setDatasets(prev => [newDataset, ...prev.filter(d => d.fileName !== sample.fileName)]);
    setActiveDatasetId(newDataset.id);
    setIsProcessing(false);
    setProcessingStage(0);
    setActiveTab('overview');
  };

  /**
   * Reset back to Enterprise Demo Baseline
   */
  const resetToDemo = () => {
    const demo = createInitialDemoState();
    setDatasets(prev => {
      const exists = prev.find(d => d.id === demo.id);
      if (!exists) return [demo, ...prev];
      return prev;
    });
    setActiveDatasetId(demo.id);
    setActiveTab('overview');
  };

  /**
   * Recompute when user modifies column mappings
   */
  const updateColumnMapping = (originalName: string, newType: SemanticFieldType, isIgnored: boolean = false) => {
    const updatedColumns = activeDataset.columns.map(col => {
      if (col.originalName === originalName) {
        return {
          ...col,
          detectedType: newType,
          isIgnored,
          confidence: 100 // user verified
        };
      }
      return col;
    });

    recomputeWithMappings(updatedColumns);
  };

  const recomputeWithMappings = (columns: ColumnMapping[]) => {
    const validCols = columns.filter(c => !c.isIgnored);
    const { cleanedRows, summary: cleaningSummary } = cleanAndStandardizeDataset(activeDataset.rawRows, validCols);
    const quality = auditDataQuality(activeDataset.rawRows, validCols);
    const analytics = computeUniversalAnalytics(cleanedRows, validCols);

    const updated: UploadedDatasetState = {
      ...activeDataset,
      columns,
      cleanedRows,
      qualityScore: quality.qualityScore,
      qualityStatus: quality.qualityStatus,
      qualityIssues: quality.issues,
      cleaningSummary,
      ...analytics
    };

    setDatasets(prev => prev.map(d => d.id === updated.id ? updated : d));
  };

  /**
   * Natural Language AI Data Analyst (IntelliAnalyst)
   */
  const askAIAnalyst = async (question: string) => {
    const qLower = question.toLowerCase().trim();
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: question
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Simulate AI thinking and computing answers directly from the active dataset
    await delay(500);

    const kpis = activeDataset.computedKPIs;
    const cats = activeDataset.categoryBreakdown;
    const topProds = activeDataset.topProducts;
    const rfm = activeDataset.rfmSegments;
    const atRisk = rfm.find(r => r.segment === 'At Risk' || r.segment === 'Cannot Lose Them');

    let answerText = "";
    let evidence: { label: string; value: string }[] = [];
    let recommendation: string | undefined;
    let suggestedQuestions: string[] = [
      "What are the top performing products?",
      "Which category has the highest margin?",
      "How can I reduce customer churn?"
    ];

    if (qLower.includes('best selling') || qLower.includes('top product') || qLower.includes('products')) {
      const top3 = topProds.slice(0, 3);
      answerText = `Based on your dataset, your top selling product is **${top3[0]?.name || 'N/A'}** generating **$${(top3[0]?.revenue || 0).toLocaleString()}** in sales (${top3[0]?.unitsSold || 0} units sold). \n\nThe top 3 performing SKUs are:\n` +
        top3.map((p, i) => `${i + 1}. **${p.name}** (${p.category}) — $${p.revenue.toLocaleString()} (${p.unitsSold} units)`).join('\n');
      
      evidence = [
        { label: "Top SKU Revenue", value: `$${(top3[0]?.revenue || 0).toLocaleString()}` },
        { label: "Units Sold", value: `${top3[0]?.unitsSold || 0} units` },
        { label: "Catalog Size", value: `${topProds.length} active SKUs` }
      ];
      recommendation = `Ensure adequate inventory buffer stock for **${top3[0]?.name}** to prevent out-of-stock losses during peak demand periods.`;
    } else if (qLower.includes('category') || qLower.includes('department')) {
      const topCat = cats[0];
      answerText = `Your leading category is **${topCat?.category || 'General'}**, accounting for **$${(topCat?.revenue || 0).toLocaleString()}** (${topCat?.sharePct}% of total dataset revenue) across ${topCat?.orderCount.toLocaleString()} orders.`;
      evidence = [
        { label: "Top Category", value: topCat?.category || "N/A" },
        { label: "Category Revenue", value: `$${(topCat?.revenue || 0).toLocaleString()}` },
        { label: "Revenue Share", value: `${topCat?.sharePct}%` }
      ];
      recommendation = `Consider creating cross-category product bundles combining **${topCat?.category}** with lower-velocity categories to lift overall basket sizes.`;
    } else if (qLower.includes('customer') || qLower.includes('who') || qLower.includes('top customer')) {
      const champ = rfm.find(r => r.segment === 'Champions') || rfm[0];
      answerText = `You have **${kpis.totalCustomers.toLocaleString()} total customers**. Your highest-value customer segment is **${champ?.segment || 'Champions'}** (${champ?.count.toLocaleString()} customers) which generated **$${(champ?.revenue || 0).toLocaleString()}** (average spend of $${(champ?.avgSpend || 0).toLocaleString()} per customer).`;
      evidence = [
        { label: "Total Customers", value: kpis.totalCustomers.toLocaleString() },
        { label: "Repeat Rate", value: `${kpis.repeatPurchaseRate}%` },
        { label: "VIP Segment Spend", value: `$${(champ?.revenue || 0).toLocaleString()}` }
      ];
      recommendation = `Enroll your Champions and Loyal customers in an exclusive VIP loyalty tier to protect lifetime value.`;
    } else if (qLower.includes('risk') || qLower.includes('churn') || qLower.includes('lost') || qLower.includes('decrease') || qLower.includes('why')) {
      const atRiskCount = (rfm.find(r => r.segment === 'At Risk')?.count || 0) + (rfm.find(r => r.segment === 'Cannot Lose Them')?.count || 0);
      const atRiskRev = (rfm.find(r => r.segment === 'At Risk')?.revenue || 0) + (rfm.find(r => r.segment === 'Cannot Lose Them')?.revenue || 0);
      answerText = `I identified **${atRiskCount} high-value customers** in the 'At Risk' and 'Cannot Lose Them' segments with **$${atRiskRev.toLocaleString()}** in historical spend who have not purchased recently.`;
      evidence = [
        { label: "At Risk Accounts", value: `${atRiskCount} accounts` },
        { label: "Historical Value", value: `$${atRiskRev.toLocaleString()}` },
        { label: "Repeat Purchase Rate", value: `${kpis.repeatPurchaseRate}%` }
      ];
      recommendation = `Deploy a targeted automated win-back campaign offering special time-limited credits to these accounts before they churn permanently.`;
    } else if (qLower.includes('focus') || qLower.includes('action') || qLower.includes('recommend') || qLower.includes('profit')) {
      answerText = `Here is my prioritized action plan for **${activeDataset.fileName}**:\n` +
        `1. **Protect Revenue Concentration**: Category '${cats[0]?.category}' generates ${cats[0]?.sharePct}% of your revenue. Diversify by promoting complementary items.\n` +
        `2. **Re-engage Dormant VIPs**: Reach out to ${atRisk?.count || 120} at-risk customers representing significant historical spend.\n` +
        `3. **Optimize Order Value**: Current AOV is **$${kpis.averageOrderValue.toLocaleString()}**. Introduce free shipping thresholds at $${Math.round(kpis.averageOrderValue * 1.25)} to increase average cart size.`;
      evidence = [
        { label: "Net Revenue", value: `$${kpis.totalRevenue.toLocaleString()}` },
        { label: "Profit Margin", value: `${kpis.profitMarginPct}%` },
        { label: "Current AOV", value: `$${kpis.averageOrderValue.toLocaleString()}` }
      ];
      recommendation = `Start with the AOV threshold and the customer win-back email sequence this week for the highest immediate ROI.`;
    } else {
      answerText = `Here is a summary of your active dataset (**${activeDataset.fileName}**):\n` +
        `• **Total Revenue**: $${kpis.totalRevenue.toLocaleString()}\n` +
        `• **Total Orders**: ${kpis.totalOrders.toLocaleString()}\n` +
        `• **Total Customers**: ${kpis.totalCustomers.toLocaleString()}\n` +
        `• **Average Order Value**: $${kpis.averageOrderValue.toLocaleString()}\n` +
        `• **Data Quality**: ${activeDataset.qualityScore}% (${activeDataset.qualityStatus})\n` +
        `• **Leading Category**: ${cats[0]?.category || 'General'} (${cats[0]?.sharePct}% share)`;
      
      evidence = [
        { label: "Revenue", value: `$${kpis.totalRevenue.toLocaleString()}` },
        { label: "Orders", value: kpis.totalOrders.toLocaleString() },
        { label: "AOV", value: `$${kpis.averageOrderValue.toLocaleString()}` }
      ];
      recommendation = `Navigate to the **Analytics**, **Customers & RFM**, or **Products** tabs to inspect deep-dive charts.`;
    }

    const assistantMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: answerText,
      evidence,
      recommendation,
      suggestedQuestions
    };

    setChatMessages(prev => [...prev, assistantMsg]);
  };

  const clearChat = () => {
    setChatMessages([
      {
        id: 'msg-cleared',
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: "Chat cleared. What else would you like to ask about your e-commerce data?",
        suggestedQuestions: [
          "What are the top 3 selling products?",
          "Show me the customer breakdown",
          "What actions should I take to increase profit?"
        ]
      }
    ]);
  };

  return (
    <DataContext.Provider
      value={{
        datasets,
        activeDatasetId,
        activeDataset,
        isProcessing,
        processingStage,
        processingStageLabel,
        chatMessages,
        isChatOpen,
        setIsChatOpen,
        uploadFile,
        uploadMultipleFiles,
        selectDataset,
        removeDataset,
        mergeDatasets,
        loadSample,
        resetToDemo,
        updateColumnMapping,
        recomputeWithMappings,
        askAIAnalyst,
        clearChat,
        activeTab,
        setActiveTab
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
