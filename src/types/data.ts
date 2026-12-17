export interface Customer {
  Customer_ID: string;
  Customer_Name: string;
  Gender: 'Male' | 'Female' | 'Other';
  Age: number | string;
  City: string;
  State: string;
  Registration_Date: string;
  _isAnomaly?: boolean;
  _anomalyReason?: string;
}

export interface Product {
  Product_ID: string;
  Product_Name: string;
  Category: string;
  Sub_Category: string;
  Brand: string;
  Cost_Price: number;
  Selling_Price: number;
  _isAnomaly?: boolean;
  _anomalyReason?: string;
}

export interface Order {
  Order_ID: string;
  Customer_ID: string;
  Product_ID: string;
  Order_Date: string;
  Quantity: number;
  Discount: number;
  Payment_Method: string;
  Order_Status: 'Delivered' | 'Shipped' | 'Processing' | 'Cancelled' | 'Returned';
  Gross_Revenue?: number;
  Discount_Amount?: number;
  Net_Revenue?: number;
  COGS?: number;
  Profit?: number;
  Profit_Margin_Pct?: number;
  Order_Month?: string;
  Order_Year?: number;
  _isAnomaly?: boolean;
  _anomalyReason?: string;
}

export interface ShippingRecord {
  Shipping_ID: string;
  Order_ID: string;
  Shipping_Date: string;
  Delivery_Date: string;
  Shipping_Cost: number;
  Delivery_Status: string;
  Shipping_Days?: number | string;
  Delivery_Days?: number | string;
  _isAnomaly?: boolean;
  _anomalyReason?: string;
}

export interface ReviewRecord {
  Review_ID: string;
  Order_ID: string;
  Rating: number;
  Sentiment?: 'Positive' | 'Neutral' | 'Negative';
  Review_Date: string;
  Review_Text: string;
  _isAnomaly?: boolean;
  _anomalyReason?: string;
}

export interface EnrichedOrderFact {
  Order_ID: string;
  Order_Date: string;
  Order_Month: string;
  Order_Year: number;
  Customer_ID: string;
  Customer_Name: string;
  Customer_State: string;
  Customer_City: string;
  Customer_Age: number;
  Product_ID: string;
  Product_Name: string;
  Category: string;
  Sub_Category: string;
  Brand: string;
  Quantity: number;
  Selling_Price: number;
  Cost_Price: number;
  Gross_Revenue: number;
  Discount_Pct: number;
  Discount_Amount: number;
  Net_Revenue: number;
  COGS: number;
  Profit: number;
  Profit_Margin_Pct: number;
  Payment_Method: string;
  Order_Status: string;
  Shipping_Status: string;
  Shipping_Days: number | string;
  Delivery_Days: number | string;
  Review_Rating: number | string;
  Review_Sentiment: string;
}

export interface DatasetQualitySummary {
  dataset_name: string;
  primary_key: string;
  raw_row_count: number;
  cleaned_row_count: number;
  rows_removed: number;
  raw_duplicate_pk_count: number;
  cleaned_duplicate_pk_count: number;
  raw_null_summary: Record<string, number>;
  cleaned_null_summary: Record<string, number>;
  columns_before: string[];
  columns_after: string[];
  quality_status: string;
}

export interface ProfilingKPIs {
  total_customers: number;
  total_products: number;
  total_orders: number;
  total_shipping_records: number;
  total_reviews: number;
  total_gross_revenue: number;
  total_net_revenue: number;
  total_profit: number;
  total_discount_disbursed: number;
  average_order_value: number;
  overall_profit_margin_pct: number;
  average_product_rating: number;
}

export interface CategoryMetric {
  category: string;
  order_volume: number;
  net_revenue: number;
  product_catalog_count: number;
}

export interface MonthlyTrendItem {
  month: string;
  net_revenue: number;
}

export interface CleaningDecision {
  dataset: string;
  issue: string;
  rule: string;
  action: string;
  businessImpact: string;
  severity: 'High' | 'Medium' | 'Low';
}

export interface SchemaTableField {
  name: string;
  type: string;
  isPk?: boolean;
  isFk?: boolean;
  fkTarget?: string;
  isCalculated?: boolean;
  description: string;
}

export interface SchemaTable {
  id: string;
  name: string;
  role: 'Fact' | 'Dimension' | 'Fulfillment' | 'Feedback';
  primaryKey: string;
  description: string;
  fields: SchemaTableField[];
}
