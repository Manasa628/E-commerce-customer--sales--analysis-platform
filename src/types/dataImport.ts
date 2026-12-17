export type DatasetType = 
  | 'Sales Dataset' 
  | 'Customer Dataset' 
  | 'Product Dataset' 
  | 'Order Dataset' 
  | 'Inventory Dataset' 
  | 'Mixed E-Commerce Dataset' 
  | 'Unknown Dataset';

export type SemanticFieldType = 
  | 'customer_id'
  | 'customer_name'
  | 'email'
  | 'age'
  | 'gender'
  | 'location'
  | 'order_id'
  | 'order_date'
  | 'quantity'
  | 'order_status'
  | 'product_id'
  | 'product_name'
  | 'category'
  | 'brand'
  | 'price'
  | 'unit_price'
  | 'sales'
  | 'revenue'
  | 'discount'
  | 'profit'
  | 'cost'
  | 'rating'
  | 'payment_method'
  | 'shipping_cost'
  | 'delivery_status'
  | 'text'
  | 'unmapped';

export interface ColumnMapping {
  originalName: string;
  detectedType: SemanticFieldType;
  displayName: string;
  confidence: number; // 0 - 100
  sampleValues: any[];
  isIgnored?: boolean;
}

export interface DataQualityIssue {
  type: 'missing_values' | 'duplicate_records' | 'invalid_dates' | 'negative_numbers' | 'outliers' | 'orphan_keys';
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  count: number;
  affectedColumns: string[];
}

export interface CleaningSummary {
  beforeRows: number;
  afterRows: number;
  beforeColumns: number;
  afterColumns: number;
  duplicatesRemoved: number;
  nullsImputed: number;
  datesStandardized: number;
  negativeValuesFixed: number;
  operationsPerformed: string[];
}

export interface AIInsight {
  id: string;
  category: 'revenue' | 'product' | 'customer' | 'risk' | 'operational';
  type: 'positive' | 'warning' | 'customer' | 'product' | 'revenue';
  title: string;
  shortInsight: string;
  whatHappened: string;
  whyItMatters: string;
  recommendedAction: string;
  evidence: string;
  metricChange?: string;
  priority: 1 | 2 | 3 | 4 | 5;
}

export interface RFMCustomerRecord {
  customerId: string;
  customerName: string;
  recencyDays: number;
  frequencyOrders: number;
  monetarySpend: number;
  rScore: number;
  fScore: number;
  mScore: number;
  rfmScore: number;
  segment: 'Champions' | 'Loyal Customers' | 'Potential Loyalists' | 'New Customers' | 'Promising' | 'At Risk' | 'Cannot Lose Them' | 'Hibernating' | 'Lost';
  lastOrderDate?: string;
  city?: string;
  state?: string;
}

export interface UploadedDatasetState {
  id: string;
  sourceType: 'demo' | 'uploaded' | 'sample';
  fileName: string;
  fileSizeFormatted: string;
  uploadTime: string;
  fileType: 'csv' | 'xlsx' | 'xls' | 'json' | 'pdf' | 'demo';
  datasetType: DatasetType;
  rawRowCount: number;
  cleanedRowCount: number;
  columnCount: number;
  columns: ColumnMapping[];
  rawRows: any[];
  cleanedRows: any[];
  qualityScore: number; // 0 - 100
  qualityStatus: 'Good' | 'Needs Attention' | 'Critical';
  qualityIssues: DataQualityIssue[];
  cleaningSummary: CleaningSummary;
  
  // Computed Business Metrics
  computedKPIs: {
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalUnitsSold: number;
    averageOrderValue: number;
    repeatPurchaseRate: number;
    totalProfit: number;
    profitMarginPct: number;
    avgRating?: number;
  };
  
  trends: {
    monthly: { month: string; revenue: number; orders: number; profit?: number }[];
    daily?: { date: string; revenue: number }[];
  };

  categoryBreakdown: {
    category: string;
    revenue: number;
    orderCount: number;
    sharePct: number;
  }[];

  topProducts: {
    productId: string;
    name: string;
    category: string;
    revenue: number;
    unitsSold: number;
    marginPct: number;
  }[];

  lowPerformingProducts: {
    productId: string;
    name: string;
    category: string;
    revenue: number;
    unitsSold: number;
  }[];

  paymentBreakdown: {
    method: string;
    count: number;
    percentage: number;
  }[];

  stateBreakdown: {
    state: string;
    revenue: number;
    orderCount: number;
  }[];

  rfmSegments: {
    segment: string;
    count: number;
    revenue: number;
    avgSpend: number;
    color: string;
    description: string;
    action: string;
  }[];

  customerList: RFMCustomerRecord[];

  insights: AIInsight[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  evidence?: {
    label: string;
    value: string;
  }[];
  recommendation?: string;
  suggestedQuestions?: string[];
}
