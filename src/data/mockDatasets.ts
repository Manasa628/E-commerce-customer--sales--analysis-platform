import {
  Customer,
  Product,
  Order,
  ShippingRecord,
  ReviewRecord,
  EnrichedOrderFact,
  DatasetQualitySummary,
  ProfilingKPIs,
  CategoryMetric,
  MonthlyTrendItem,
  CleaningDecision,
  SchemaTable
} from '../types/data';

export const PROFILING_KPIS: ProfilingKPIs = {
  total_customers: 5000,
  total_products: 500,
  total_orders: 29934,
  total_shipping_records: 29934,
  total_reviews: 14966,
  total_gross_revenue: 449096040.76,
  total_net_revenue: 414515048.79,
  total_profit: 84906035.14,
  total_discount_disbursed: 34580991.97,
  average_order_value: 13847.63,
  overall_profit_margin_pct: 20.48,
  average_product_rating: 4.07
};

export const DATASET_QUALITY_SUMMARIES: DatasetQualitySummary[] = [
  {
    dataset_name: "Customers",
    primary_key: "Customer_ID",
    raw_row_count: 5015,
    cleaned_row_count: 5000,
    rows_removed: 15,
    raw_duplicate_pk_count: 15,
    cleaned_duplicate_pk_count: 0,
    raw_null_summary: { Customer_ID: 0, Customer_Name: 0, Gender: 0, Age: 41, City: 0, State: 0, Registration_Date: 0 },
    cleaned_null_summary: { Customer_ID: 0, Customer_Name: 0, Gender: 0, Age: 0, City: 0, State: 0, Registration_Date: 0 },
    columns_before: ["Customer_ID", "Customer_Name", "Gender", "Age", "City", "State", "Registration_Date"],
    columns_after: ["Customer_ID", "Customer_Name", "Gender", "Age", "City", "State", "Registration_Date"],
    quality_status: "EXCELLENT (100% Validated)"
  },
  {
    dataset_name: "Products",
    primary_key: "Product_ID",
    raw_row_count: 505,
    cleaned_row_count: 500,
    rows_removed: 5,
    raw_duplicate_pk_count: 5,
    cleaned_duplicate_pk_count: 0,
    raw_null_summary: { Product_ID: 0, Product_Name: 0, Category: 0, Sub_Category: 0, Brand: 0, Cost_Price: 0, Selling_Price: 0 },
    cleaned_null_summary: { Product_ID: 0, Product_Name: 0, Category: 0, Sub_Category: 0, Brand: 0, Cost_Price: 0, Selling_Price: 0 },
    columns_before: ["Product_ID", "Product_Name", "Category", "Sub_Category", "Brand", "Cost_Price", "Selling_Price"],
    columns_after: ["Product_ID", "Product_Name", "Category", "Sub_Category", "Brand", "Cost_Price", "Selling_Price"],
    quality_status: "EXCELLENT (100% Validated)"
  },
  {
    dataset_name: "Orders",
    primary_key: "Order_ID",
    raw_row_count: 30025,
    cleaned_row_count: 29934,
    rows_removed: 91,
    raw_duplicate_pk_count: 25,
    cleaned_duplicate_pk_count: 0,
    raw_null_summary: { Order_ID: 0, Customer_ID: 0, Product_ID: 0, Order_Date: 0, Quantity: 0, Discount: 0, Payment_Method: 0, Order_Status: 0 },
    cleaned_null_summary: { Order_ID: 0, Customer_ID: 0, Product_ID: 0, Order_Date: 0, Quantity: 0, Discount: 0, Payment_Method: 0, Order_Status: 0, Gross_Revenue: 0, Discount_Amount: 0, Net_Revenue: 0, COGS: 0, Profit: 0, Profit_Margin_Pct: 0, Order_Month: 0, Order_Year: 0 },
    columns_before: ["Order_ID", "Customer_ID", "Product_ID", "Order_Date", "Quantity", "Discount", "Payment_Method", "Order_Status"],
    columns_after: ["Order_ID", "Customer_ID", "Product_ID", "Order_Date", "Quantity", "Discount", "Payment_Method", "Order_Status", "Gross_Revenue", "Discount_Amount", "Net_Revenue", "COGS", "Profit", "Profit_Margin_Pct", "Order_Month", "Order_Year"],
    quality_status: "EXCELLENT (100% Validated)"
  },
  {
    dataset_name: "Shipping",
    primary_key: "Shipping_ID",
    raw_row_count: 30025,
    cleaned_row_count: 29934,
    rows_removed: 91,
    raw_duplicate_pk_count: 25,
    cleaned_duplicate_pk_count: 0,
    raw_null_summary: { Shipping_ID: 0, Order_ID: 0, Shipping_Date: 2993, Delivery_Date: 5258, Shipping_Cost: 0, Delivery_Status: 0 },
    cleaned_null_summary: { Shipping_ID: 0, Order_ID: 0, Shipping_Date: 2982, Delivery_Date: 5243, Shipping_Cost: 0, Delivery_Status: 0, Shipping_Days: 2982, Delivery_Days: 5243 },
    columns_before: ["Shipping_ID", "Order_ID", "Shipping_Date", "Delivery_Date", "Shipping_Cost", "Delivery_Status"],
    columns_after: ["Shipping_ID", "Order_ID", "Shipping_Date", "Delivery_Date", "Shipping_Cost", "Delivery_Status", "Shipping_Days", "Delivery_Days"],
    quality_status: "EXCELLENT (100% Validated)"
  },
  {
    dataset_name: "Reviews",
    primary_key: "Review_ID",
    raw_row_count: 15000,
    cleaned_row_count: 14966,
    rows_removed: 34,
    raw_duplicate_pk_count: 0,
    cleaned_duplicate_pk_count: 0,
    raw_null_summary: { Review_ID: 0, Order_ID: 0, Rating: 0, Review_Date: 0, Review_Text: 127 },
    cleaned_null_summary: { Review_ID: 0, Order_ID: 0, Rating: 0, Sentiment: 0, Review_Date: 0, Review_Text: 0 },
    columns_before: ["Review_ID", "Order_ID", "Rating", "Review_Date", "Review_Text"],
    columns_after: ["Review_ID", "Order_ID", "Rating", "Sentiment", "Review_Date", "Review_Text"],
    quality_status: "EXCELLENT (100% Validated)"
  }
];

export const CATEGORY_PERFORMANCE: CategoryMetric[] = [
  { category: "Electronics", order_volume: 5122, net_revenue: 297523144.09, product_catalog_count: 86 },
  { category: "Fashion & Apparel", order_volume: 4299, net_revenue: 39128197.16, product_catalog_count: 72 },
  { category: "Sports & Fitness", order_volume: 5236, net_revenue: 31152253.74, product_catalog_count: 88 },
  { category: "Home & Kitchen", order_volume: 4970, net_revenue: 26405843.94, product_catalog_count: 81 },
  { category: "Beauty & Personal Care", order_volume: 5775, net_revenue: 14043292.72, product_catalog_count: 98 },
  { category: "Books & Stationery", order_volume: 4532, net_revenue: 6262317.14, product_catalog_count: 75 }
];

export const MONTHLY_SALES_TREND: MonthlyTrendItem[] = [
  { month: "2023-01", net_revenue: 424936 },
  { month: "2023-02", net_revenue: 1167810 },
  { month: "2023-03", net_revenue: 1329240 },
  { month: "2023-04", net_revenue: 2972069 },
  { month: "2023-05", net_revenue: 2162510 },
  { month: "2023-06", net_revenue: 4296119 },
  { month: "2023-07", net_revenue: 4329199 },
  { month: "2023-08", net_revenue: 7748881 },
  { month: "2023-09", net_revenue: 5579420 },
  { month: "2023-10", net_revenue: 10422058 },
  { month: "2023-11", net_revenue: 11432526 },
  { month: "2023-12", net_revenue: 10744729 },
  { month: "2024-01", net_revenue: 14095050 },
  { month: "2024-02", net_revenue: 13685543 },
  { month: "2024-03", net_revenue: 13916108 },
  { month: "2024-04", net_revenue: 20644410 },
  { month: "2024-05", net_revenue: 22168444 },
  { month: "2024-06", net_revenue: 22565110 },
  { month: "2024-07", net_revenue: 28545960 },
  { month: "2024-08", net_revenue: 29216741 },
  { month: "2024-09", net_revenue: 31526166 },
  { month: "2024-10", net_revenue: 37737039 },
  { month: "2024-11", net_revenue: 45683759 },
  { month: "2024-12", net_revenue: 72121210 }
];

export const PAYMENT_METHOD_DIST = [
  { name: "UPI", value: 12488, pct: 41.7 },
  { name: "Credit Card", value: 6458, pct: 21.6 },
  { name: "Debit Card", value: 4311, pct: 14.4 },
  { name: "Net Banking", value: 2530, pct: 8.5 },
  { name: "Cash on Delivery", value: 2322, pct: 7.8 },
  { name: "EMI", value: 1226, pct: 4.1 },
  { name: "Digital Wallet", value: 599, pct: 2.0 }
];

export const ORDER_STATUS_DIST = [
  { name: "Delivered", value: 23439, color: "#10b981" },
  { name: "Shipped", value: 2261, color: "#3b82f6" },
  { name: "Cancelled", value: 1519, color: "#ef4444" },
  { name: "Processing", value: 1463, color: "#f59e0b" },
  { name: "Returned", value: 1252, color: "#8b5cf6" }
];

export const TOP_STATES_DIST = [
  { state: "Maharashtra", customers: 922, pct: 18.4 },
  { state: "Karnataka", customers: 662, pct: 13.2 },
  { state: "Delhi", customers: 643, pct: 12.9 },
  { state: "Telangana", customers: 474, pct: 9.5 },
  { state: "Tamil Nadu", customers: 446, pct: 8.9 },
  { state: "Gujarat", customers: 413, pct: 8.3 },
  { state: "West Bengal", customers: 339, pct: 6.8 },
  { state: "Uttar Pradesh", customers: 302, pct: 6.0 },
  { state: "Rajasthan", customers: 173, pct: 3.5 },
  { state: "Kerala", customers: 161, pct: 3.2 }
];

export const RATINGS_DIST = [
  { star: "5 Stars", count: 7196, pct: 48.1, color: "#10b981" },
  { star: "4 Stars", count: 4261, pct: 28.5, color: "#3b82f6" },
  { star: "3 Stars", count: 1757, pct: 11.7, color: "#f59e0b" },
  { star: "2 Stars", count: 853, pct: 5.7, color: "#fb923c" },
  { star: "1 Star", count: 899, pct: 6.0, color: "#ef4444" }
];

export const CLEANING_DECISIONS: CleaningDecision[] = [
  {
    dataset: "Customers",
    issue: "Duplicate Customer Records",
    rule: "Exact primary key collisions (`Customer_ID`) in ingestion stream",
    action: "Retained earliest entry; pruned 15 redundant duplicate records",
    businessImpact: "Prevents customer count inflation and incorrect customer lifetime value (CLV)",
    severity: "High"
  },
  {
    dataset: "Customers",
    issue: "Missing Customer Age",
    rule: "`Age IS NULL` or invalid string characters",
    action: "Imputed missing values with demographic median (`32 years`)",
    businessImpact: "Preserves customer transaction history without breaking demographic cohort analysis",
    severity: "Medium"
  },
  {
    dataset: "Customers",
    issue: "City Casing Inconsistencies",
    rule: "Mixed lower/upper casing (`bengaluru`, `BENGALURU`, `Bangalore`)",
    action: "Normalized to canonical Title Case (`Bengaluru`)",
    businessImpact: "Eliminates duplicate regional clusters in Power BI and SQL GROUP BY queries",
    severity: "Low"
  },
  {
    dataset: "Products",
    issue: "Category Spacing & Casing Typos",
    rule: "Corrupted string tokens (`fashion&apparel`, `electronics`)",
    action: "Mapped to 6 canonical product taxonomies with standard title casing",
    businessImpact: "Guarantees 100% clean dimensional rollups for category sales reports",
    severity: "Medium"
  },
  {
    dataset: "Orders",
    issue: "Orphan Foreign Keys",
    rule: "`Customer_ID NOT IN Customers` or `Product_ID NOT IN Products`",
    action: "Purged 91 unresolvable orphan orders and corresponding fulfillment links",
    businessImpact: "Enforces strict referential integrity across MySQL tables and Star Schema joins",
    severity: "High"
  },
  {
    dataset: "Orders",
    issue: "Invalid Zero/Negative Quantities & Discounts",
    rule: "`Quantity <= 0` or `Discount < 0` or `Discount > 0.70`",
    action: "Enforced `Quantity = 1` minimum and clamped discounts to `[0.0, 0.70]`",
    businessImpact: "Prevents anomalous negative revenue or impossible profit artifacts",
    severity: "High"
  },
  {
    dataset: "Orders",
    issue: "Feature Engineering for BI Fact",
    rule: "Absence of derived financial and temporal keys",
    action: "Computed Gross_Revenue, Discount_Amount, Net_Revenue, COGS, Profit, Profit_Margin_Pct, Order_Month, Order_Year",
    businessImpact: "Pre-calculates heavy transactional arithmetic for lightning-fast SQL & DAX performance",
    severity: "Low"
  },
  {
    dataset: "Shipping",
    issue: "Temporal Timestamp Inversion",
    rule: "`Delivery_Date < Shipping_Date` or `Shipping_Date < Order_Date`",
    action: "Realigned chronological timestamps (`Order <= Shipping <= Delivery`)",
    businessImpact: "Fixes negative delivery durations for accurate logistics SLA analytics",
    severity: "High"
  },
  {
    dataset: "Reviews",
    issue: "Out-of-Bounds Ratings & Missing Feedback",
    rule: "`Rating < 1 OR Rating > 5` and empty text strings",
    action: "Clamped to integer range `[1, 5]` and tagged empty text with placeholder",
    businessImpact: "Protects CSAT metrics and customer sentiment classification models",
    severity: "Medium"
  }
];

export const SCHEMA_TABLES: SchemaTable[] = [
  {
    id: "customers",
    name: "Customers",
    role: "Dimension",
    primaryKey: "Customer_ID",
    description: "Master registry of registered customers with demographics and geographic locations.",
    fields: [
      { name: "Customer_ID", type: "VARCHAR(10)", isPk: true, description: "Unique primary identifier for each customer." },
      { name: "Customer_Name", type: "VARCHAR(100)", description: "Full customer name (title case)." },
      { name: "Gender", type: "VARCHAR(10)", description: "Customer demographic gender (Male, Female, Other)." },
      { name: "Age", type: "INTEGER", description: "Customer age (median-imputed if missing)." },
      { name: "City", type: "VARCHAR(50)", description: "Standardized residential city." },
      { name: "State", type: "VARCHAR(50)", description: "Standardized Indian state." },
      { name: "Registration_Date", type: "DATE", description: "Account creation date in ISO YYYY-MM-DD format." }
    ]
  },
  {
    id: "products",
    name: "Products",
    role: "Dimension",
    primaryKey: "Product_ID",
    description: "Product catalog hierarchy containing category taxonomy, brand, cost price, and list price.",
    fields: [
      { name: "Product_ID", type: "VARCHAR(10)", isPk: true, description: "Unique primary identifier for each catalog SKU." },
      { name: "Product_Name", type: "VARCHAR(150)", description: "Full commercial title and model name." },
      { name: "Category", type: "VARCHAR(50)", description: "High-level department (Electronics, Fashion, etc.)." },
      { name: "Sub_Category", type: "VARCHAR(50)", description: "Granular sub-category classification." },
      { name: "Brand", type: "VARCHAR(50)", description: "Manufacturer / Brand name." },
      { name: "Cost_Price", type: "DECIMAL(10,2)", description: "Base inventory unit cost (INR)." },
      { name: "Selling_Price", type: "DECIMAL(10,2)", description: "Listed retail price (INR)." }
    ]
  },
  {
    id: "orders",
    name: "Orders",
    role: "Fact",
    primaryKey: "Order_ID",
    description: "Central transactional fact table capturing purchasing volume, discounts, payment channels, and financial metrics.",
    fields: [
      { name: "Order_ID", type: "VARCHAR(12)", isPk: true, description: "Unique identifier for the order line item." },
      { name: "Customer_ID", type: "VARCHAR(10)", isFk: true, fkTarget: "Customers.Customer_ID", description: "Foreign key referencing buyer." },
      { name: "Product_ID", type: "VARCHAR(10)", isFk: true, fkTarget: "Products.Product_ID", description: "Foreign key referencing product." },
      { name: "Order_Date", type: "DATE", description: "Order placement date (YYYY-MM-DD)." },
      { name: "Quantity", type: "INTEGER", description: "Units purchased (minimum 1)." },
      { name: "Discount", type: "DECIMAL(3,2)", description: "Promotional discount rate (0.00 to 0.70)." },
      { name: "Payment_Method", type: "VARCHAR(30)", description: "Payment channel (UPI, Credit Card, etc.)." },
      { name: "Order_Status", type: "VARCHAR(20)", description: "Delivered, Shipped, Processing, Cancelled, Returned." },
      { name: "Gross_Revenue", type: "DECIMAL(12,2)", isCalculated: true, description: "Quantity * Selling_Price" },
      { name: "Discount_Amount", type: "DECIMAL(12,2)", isCalculated: true, description: "Gross_Revenue * Discount" },
      { name: "Net_Revenue", type: "DECIMAL(12,2)", isCalculated: true, description: "Gross_Revenue - Discount_Amount" },
      { name: "COGS", type: "DECIMAL(12,2)", isCalculated: true, description: "Quantity * Cost_Price" },
      { name: "Profit", type: "DECIMAL(12,2)", isCalculated: true, description: "Net_Revenue - COGS" },
      { name: "Profit_Margin_Pct", type: "DECIMAL(5,2)", isCalculated: true, description: "(Profit / Net_Revenue) * 100" },
      { name: "Order_Month", type: "VARCHAR(7)", isCalculated: true, description: "Partitioning month (YYYY-MM)" },
      { name: "Order_Year", type: "INTEGER", isCalculated: true, description: "Calendar year (e.g. 2024)" }
    ]
  },
  {
    id: "shipping",
    name: "Shipping",
    role: "Fulfillment",
    primaryKey: "Shipping_ID",
    description: "Fulfillment and delivery logistics tracking table linked 1:1 with Orders.",
    fields: [
      { name: "Shipping_ID", type: "VARCHAR(12)", isPk: true, description: "Unique fulfillment tracking identifier." },
      { name: "Order_ID", type: "VARCHAR(12)", isFk: true, fkTarget: "Orders.Order_ID", description: "Foreign key referencing target order." },
      { name: "Shipping_Date", type: "DATE", description: "Warehouse dispatch date." },
      { name: "Delivery_Date", type: "DATE", description: "Customer receipt date." },
      { name: "Shipping_Cost", type: "DECIMAL(8,2)", description: "Courier freight fee (INR)." },
      { name: "Delivery_Status", type: "VARCHAR(30)", description: "Delivered, In Transit, Pending Dispatch, Cancelled." },
      { name: "Shipping_Days", type: "INTEGER", isCalculated: true, description: "Warehouse dispatch latency in days." },
      { name: "Delivery_Days", type: "INTEGER", isCalculated: true, description: "In-transit delivery latency in days." }
    ]
  },
  {
    id: "reviews",
    name: "Reviews",
    role: "Feedback",
    primaryKey: "Review_ID",
    description: "Customer ratings, qualitative feedback, and sentiment classification table.",
    fields: [
      { name: "Review_ID", type: "VARCHAR(10)", isPk: true, description: "Unique review submission identifier." },
      { name: "Order_ID", type: "VARCHAR(12)", isFk: true, fkTarget: "Orders.Order_ID", description: "Foreign key referencing verified order." },
      { name: "Rating", type: "INTEGER", description: "Customer star rating (1 to 5)." },
      { name: "Sentiment", type: "VARCHAR(10)", isCalculated: true, description: "Positive (4-5), Neutral (3), Negative (1-2)." },
      { name: "Review_Date", type: "DATE", description: "Feedback submission date." },
      { name: "Review_Text", type: "TEXT", description: "Qualitative customer review commentary." }
    ]
  }
];

// Rich Sample Data for Interactive Explorer & Inspection
export const SAMPLE_CUSTOMERS_CLEAN: Customer[] = [
  { Customer_ID: "CUST-00001", Customer_Name: "Aarav Sharma", Gender: "Male", Age: 34, City: "Mumbai", State: "Maharashtra", Registration_Date: "2023-01-14" },
  { Customer_ID: "CUST-00002", Customer_Name: "Diya Patel", Gender: "Female", Age: 28, City: "Ahmedabad", State: "Gujarat", Registration_Date: "2023-01-19" },
  { Customer_ID: "CUST-00003", Customer_Name: "Vihaan Reddy", Gender: "Male", Age: 31, City: "Hyderabad", State: "Telangana", Registration_Date: "2023-02-03" },
  { Customer_ID: "CUST-00004", Customer_Name: "Ananya Iyer", Gender: "Female", Age: 26, City: "Bengaluru", State: "Karnataka", Registration_Date: "2023-02-15" },
  { Customer_ID: "CUST-00005", Customer_Name: "Arjun Verma", Gender: "Male", Age: 42, City: "New Delhi", State: "Delhi", Registration_Date: "2023-03-01" },
  { Customer_ID: "CUST-00006", Customer_Name: "Saanvi Nair", Gender: "Female", Age: 29, City: "Kochi", State: "Kerala", Registration_Date: "2023-03-12" },
  { Customer_ID: "CUST-00007", Customer_Name: "Rohan Mukherjee", Gender: "Male", Age: 38, City: "Kolkata", State: "West Bengal", Registration_Date: "2023-03-24" },
  { Customer_ID: "CUST-00008", Customer_Name: "Pooja Gupta", Gender: "Female", Age: 32, City: "Jaipur", State: "Rajasthan", Registration_Date: "2023-04-05" },
  { Customer_ID: "CUST-00009", Customer_Name: "Kabir Mehta", Gender: "Male", Age: 45, City: "Pune", State: "Maharashtra", Registration_Date: "2023-04-18" },
  { Customer_ID: "CUST-00010", Customer_Name: "Sneha Choudhury", Gender: "Female", Age: 27, City: "Lucknow", State: "Uttar Pradesh", Registration_Date: "2023-05-02" },
  { Customer_ID: "CUST-00011", Customer_Name: "Dhruv Deshmukh", Gender: "Male", Age: 33, City: "Nagpur", State: "Maharashtra", Registration_Date: "2023-05-14" },
  { Customer_ID: "CUST-00012", Customer_Name: "Kavya Pillai", Gender: "Female", Age: 30, City: "Chennai", State: "Tamil Nadu", Registration_Date: "2023-05-29" },
  { Customer_ID: "CUST-00013", Customer_Name: "Aditya Joshi", Gender: "Male", Age: 36, City: "Indore", State: "Madhya Pradesh", Registration_Date: "2023-06-11" },
  { Customer_ID: "CUST-00014", Customer_Name: "Tanvi Saxena", Gender: "Female", Age: 25, City: "Noida", State: "Uttar Pradesh", Registration_Date: "2023-06-25" },
  { Customer_ID: "CUST-00015", Customer_Name: "Siddharth Rao", Gender: "Male", Age: 39, City: "Visakhapatnam", State: "Andhra Pradesh", Registration_Date: "2023-07-09" }
];

export const SAMPLE_CUSTOMERS_RAW: Customer[] = [
  { Customer_ID: "CUST-00001", Customer_Name: "aarav  sharma", Gender: "Male", Age: 34, City: "mumbai", State: "Maharashtra", Registration_Date: "2023-01-14", _isAnomaly: true, _anomalyReason: "Inconsistent casing in name and city" },
  { Customer_ID: "CUST-00002", Customer_Name: "Diya Patel", Gender: "Female", Age: "", City: "Ahmedabad", State: "Gujarat", Registration_Date: "19/01/2023", _isAnomaly: true, _anomalyReason: "Missing Age; non-standard date format" },
  { Customer_ID: "CUST-00003", Customer_Name: "Vihaan Reddy", Gender: "Male", Age: 31, City: "HYDERABAD", State: "Telangana", Registration_Date: "2023-02-03", _isAnomaly: true, _anomalyReason: "Uppercase City format" },
  { Customer_ID: "CUST-00004", Customer_Name: "Ananya Iyer", Gender: "Female", Age: 26, City: "Bengaluru", State: "Karnataka", Registration_Date: "2023-02-15" },
  { Customer_ID: "CUST-00004", Customer_Name: "Ananya Iyer", Gender: "Female", Age: 26, City: "Bengaluru", State: "Karnataka", Registration_Date: "2023-02-15", _isAnomaly: true, _anomalyReason: "Duplicate Customer_ID record" },
  { Customer_ID: "CUST-00005", Customer_Name: "Arjun Verma", Gender: "Male", Age: 42, City: "New Delhi", State: "Delhi", Registration_Date: "2023-03-01" },
  { Customer_ID: "CUST-00006", Customer_Name: "Saanvi Nair", Gender: "Female", Age: "", City: "kochi", State: "Kerala", Registration_Date: "2023-03-12", _isAnomaly: true, _anomalyReason: "Missing Age; lowercase city" }
];

export const SAMPLE_PRODUCTS_CLEAN: Product[] = [
  { Product_ID: "PROD-0001", Product_Name: "Samsung Ultra Smartphone 921", Category: "Electronics", Sub_Category: "Smartphones", Brand: "Samsung", Cost_Price: 38500.00, Selling_Price: 52999.00 },
  { Product_ID: "PROD-0002", Product_Name: "Apple Pro Laptop 814", Category: "Electronics", Sub_Category: "Laptops", Brand: "Apple", Cost_Price: 72000.00, Selling_Price: 94900.00 },
  { Product_ID: "PROD-0003", Product_Name: "boAt Wireless Audio & Headphones 305", Category: "Electronics", Sub_Category: "Audio & Headphones", Brand: "boAt", Cost_Price: 1299.00, Selling_Price: 2499.00 },
  { Product_ID: "PROD-0004", Product_Name: "Levis Classic Men's Casual Wear 112", Category: "Fashion & Apparel", Sub_Category: "Men's Casual Wear", Brand: "Levis", Cost_Price: 1100.00, Selling_Price: 1999.00 },
  { Product_ID: "PROD-0005", Product_Name: "FabIndia Deluxe Women's Ethnic Wear 408", Category: "Fashion & Apparel", Sub_Category: "Women's Ethnic Wear", Brand: "FabIndia", Cost_Price: 1650.00, Selling_Price: 2899.00 },
  { Product_ID: "PROD-0006", Product_Name: "Nike Dynamic Footwear 550", Category: "Fashion & Apparel", Sub_Category: "Footwear", Brand: "Nike", Cost_Price: 2800.00, Selling_Price: 4995.00 },
  { Product_ID: "PROD-0007", Product_Name: "Prestige Prime Cookware & Dinnerware 711", Category: "Home & Kitchen", Sub_Category: "Cookware & Dinnerware", Brand: "Prestige", Cost_Price: 1750.00, Selling_Price: 2890.00 },
  { Product_ID: "PROD-0008", Product_Name: "Philips Smart Small Appliances 230", Category: "Home & Kitchen", Sub_Category: "Small Appliances", Brand: "Philips", Cost_Price: 3100.00, Selling_Price: 4699.00 },
  { Product_ID: "PROD-0009", Product_Name: "Mamaearth Essential Skincare 901", Category: "Beauty & Personal Care", Sub_Category: "Skincare", Brand: "Mamaearth", Cost_Price: 240.00, Selling_Price: 499.00 },
  { Product_ID: "PROD-0010", Product_Name: "Decathlon Pro Gym & Fitness Equipment 640", Category: "Sports & Fitness", Sub_Category: "Gym & Fitness Equipment", Brand: "Decathlon", Cost_Price: 1800.00, Selling_Price: 2999.00 },
  { Product_ID: "PROD-0011", Product_Name: "Penguin Classic Fiction & Non-Fiction 102", Category: "Books & Stationery", Sub_Category: "Fiction & Non-Fiction", Brand: "Penguin", Cost_Price: 180.00, Selling_Price: 399.00 }
];

export const SAMPLE_ORDERS_CLEAN: Order[] = [
  { Order_ID: "ORD-000001", Customer_ID: "CUST-00001", Product_ID: "PROD-0001", Order_Date: "2023-04-12", Quantity: 1, Discount: 0.10, Payment_Method: "UPI", Order_Status: "Delivered", Gross_Revenue: 52999.00, Discount_Amount: 5299.90, Net_Revenue: 47699.10, COGS: 38500.00, Profit: 9199.10, Profit_Margin_Pct: 19.29, Order_Month: "2023-04", Order_Year: 2023 },
  { Order_ID: "ORD-000002", Customer_ID: "CUST-00003", Product_ID: "PROD-0003", Order_Date: "2023-05-18", Quantity: 2, Discount: 0.15, Payment_Method: "Credit Card", Order_Status: "Delivered", Gross_Revenue: 4998.00, Discount_Amount: 749.70, Net_Revenue: 4248.30, COGS: 2598.00, Profit: 1650.30, Profit_Margin_Pct: 38.85, Order_Month: "2023-05", Order_Year: 2023 },
  { Order_ID: "ORD-000003", Customer_ID: "CUST-00004", Product_ID: "PROD-0006", Order_Date: "2023-06-22", Quantity: 1, Discount: 0.00, Payment_Method: "UPI", Order_Status: "Delivered", Gross_Revenue: 4995.00, Discount_Amount: 0.00, Net_Revenue: 4995.00, COGS: 2800.00, Profit: 2195.00, Profit_Margin_Pct: 43.94, Order_Month: "2023-06", Order_Year: 2023 },
  { Order_ID: "ORD-000004", Customer_ID: "CUST-00002", Product_ID: "PROD-0005", Order_Date: "2023-08-10", Quantity: 2, Discount: 0.20, Payment_Method: "Debit Card", Order_Status: "Delivered", Gross_Revenue: 5798.00, Discount_Amount: 1159.60, Net_Revenue: 4638.40, COGS: 3300.00, Profit: 1338.40, Profit_Margin_Pct: 28.85, Order_Month: "2023-08", Order_Year: 2023 },
  { Order_ID: "ORD-000005", Customer_ID: "CUST-00007", Product_ID: "PROD-0008", Order_Date: "2023-10-24", Quantity: 1, Discount: 0.25, Payment_Method: "Net Banking", Order_Status: "Delivered", Gross_Revenue: 4699.00, Discount_Amount: 1174.75, Net_Revenue: 3524.25, COGS: 3100.00, Profit: 424.25, Profit_Margin_Pct: 12.04, Order_Month: "2023-10", Order_Year: 2023 },
  { Order_ID: "ORD-000006", Customer_ID: "CUST-00005", Product_ID: "PROD-0002", Order_Date: "2023-11-15", Quantity: 1, Discount: 0.05, Payment_Method: "Credit Card", Order_Status: "Delivered", Gross_Revenue: 94900.00, Discount_Amount: 4745.00, Net_Revenue: 90155.00, COGS: 72000.00, Profit: 18155.00, Profit_Margin_Pct: 20.14, Order_Month: "2023-11", Order_Year: 2023 },
  { Order_ID: "ORD-000007", Customer_ID: "CUST-00009", Product_ID: "PROD-0007", Order_Date: "2024-01-08", Quantity: 1, Discount: 0.10, Payment_Method: "UPI", Order_Status: "Shipped", Gross_Revenue: 2890.00, Discount_Amount: 289.00, Net_Revenue: 2601.00, COGS: 1750.00, Profit: 851.00, Profit_Margin_Pct: 32.72, Order_Month: "2024-01", Order_Year: 2024 },
  { Order_ID: "ORD-000008", Customer_ID: "CUST-00011", Product_ID: "PROD-0009", Order_Date: "2024-03-14", Quantity: 3, Discount: 0.15, Payment_Method: "UPI", Order_Status: "Delivered", Gross_Revenue: 1497.00, Discount_Amount: 224.55, Net_Revenue: 1272.45, COGS: 720.00, Profit: 552.45, Profit_Margin_Pct: 43.42, Order_Month: "2024-03", Order_Year: 2024 },
  { Order_ID: "ORD-000009", Customer_ID: "CUST-00006", Product_ID: "PROD-0010", Order_Date: "2024-05-20", Quantity: 1, Discount: 0.00, Payment_Method: "Cash on Delivery", Order_Status: "Cancelled", Gross_Revenue: 2999.00, Discount_Amount: 0.00, Net_Revenue: 2999.00, COGS: 1800.00, Profit: 1199.00, Profit_Margin_Pct: 39.98, Order_Month: "2024-05", Order_Year: 2024 },
  { Order_ID: "ORD-000010", Customer_ID: "CUST-00008", Product_ID: "PROD-0004", Order_Date: "2024-10-18", Quantity: 2, Discount: 0.20, Payment_Method: "UPI", Order_Status: "Delivered", Gross_Revenue: 3998.00, Discount_Amount: 799.60, Net_Revenue: 3198.40, COGS: 2200.00, Profit: 998.40, Profit_Margin_Pct: 31.22, Order_Month: "2024-10", Order_Year: 2024 }
];

export const SAMPLE_SHIPPING_CLEAN: ShippingRecord[] = [
  { Shipping_ID: "SHIP-000001", Order_ID: "ORD-000001", Shipping_Date: "2023-04-14", Delivery_Date: "2023-04-18", Shipping_Cost: 0.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 4 },
  { Shipping_ID: "SHIP-000002", Order_ID: "ORD-000002", Shipping_Date: "2023-05-20", Delivery_Date: "2023-05-24", Shipping_Cost: 49.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 4 },
  { Shipping_ID: "SHIP-000003", Order_ID: "ORD-000003", Shipping_Date: "2023-06-24", Delivery_Date: "2023-06-27", Shipping_Cost: 0.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 3 },
  { Shipping_ID: "SHIP-000004", Order_ID: "ORD-000004", Shipping_Date: "2023-08-12", Delivery_Date: "2023-08-17", Shipping_Cost: 79.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 5 },
  { Shipping_ID: "SHIP-000005", Order_ID: "ORD-000005", Shipping_Date: "2023-10-26", Delivery_Date: "2023-10-31", Shipping_Cost: 0.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 5 },
  { Shipping_ID: "SHIP-000006", Order_ID: "ORD-000006", Shipping_Date: "2023-11-17", Delivery_Date: "2023-11-20", Shipping_Cost: 0.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 3 },
  { Shipping_ID: "SHIP-000007", Order_ID: "ORD-000007", Shipping_Date: "2024-01-10", Delivery_Date: "", Shipping_Cost: 49.00, Delivery_Status: "In Transit", Shipping_Days: 2, Delivery_Days: "" },
  { Shipping_ID: "SHIP-000008", Order_ID: "ORD-000008", Shipping_Date: "2024-03-16", Delivery_Date: "2024-03-21", Shipping_Cost: 49.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 5 },
  { Shipping_ID: "SHIP-000009", Order_ID: "ORD-000009", Shipping_Date: "", Delivery_Date: "", Shipping_Cost: 0.00, Delivery_Status: "Cancelled", Shipping_Days: "", Delivery_Days: "" },
  { Shipping_ID: "SHIP-000010", Order_ID: "ORD-000010", Shipping_Date: "2024-10-20", Delivery_Date: "2024-10-23", Shipping_Cost: 0.00, Delivery_Status: "Delivered", Shipping_Days: 2, Delivery_Days: 3 }
];

export const SAMPLE_REVIEWS_CLEAN: ReviewRecord[] = [
  { Review_ID: "REV-00001", Order_ID: "ORD-000001", Rating: 5, Sentiment: "Positive", Review_Date: "2023-04-22", Review_Text: "Excellent product! Exceeded my expectations in quality and build." },
  { Review_ID: "REV-00002", Order_ID: "ORD-000002", Rating: 4, Sentiment: "Positive", Review_Date: "2023-05-28", Review_Text: "Great sound quality and battery life. Worth every rupee spent." },
  { Review_ID: "REV-00003", Order_ID: "ORD-000003", Rating: 5, Sentiment: "Positive", Review_Date: "2023-07-02", Review_Text: "Fits comfortably and looks stylish. Will surely buy again." },
  { Review_ID: "REV-00004", Order_ID: "ORD-000004", Rating: 3, Sentiment: "Neutral", Review_Date: "2023-08-25", Review_Text: "Decent product for the price. Not extraordinary but gets the job done." },
  { Review_ID: "REV-00005", Order_ID: "ORD-000005", Rating: 4, Sentiment: "Positive", Review_Date: "2023-11-06", Review_Text: "Super fast delivery and the product is genuine and brand new. 5 stars!" },
  { Review_ID: "REV-00006", Order_ID: "ORD-000006", Rating: 5, Sentiment: "Positive", Review_Date: "2023-11-25", Review_Text: "One of the best purchases I have made this year! Fantastic customer support." },
  { Review_ID: "REV-00007", Order_ID: "ORD-000008", Rating: 4, Sentiment: "Positive", Review_Date: "2024-03-26", Review_Text: "Works perfectly as described. Delivery was prompt and packaging was secure." },
  { Review_ID: "REV-00008", Order_ID: "ORD-000010", Rating: 5, Sentiment: "Positive", Review_Date: "2024-10-28", Review_Text: "Top quality material and finish. Definitely recommending to friends and family." }
];

export const SAMPLE_ENRICHED_FACT: EnrichedOrderFact[] = [
  {
    Order_ID: "ORD-000001",
    Order_Date: "2023-04-12",
    Order_Month: "2023-04",
    Order_Year: 2023,
    Customer_ID: "CUST-00001",
    Customer_Name: "Aarav Sharma",
    Customer_State: "Maharashtra",
    Customer_City: "Mumbai",
    Customer_Age: 34,
    Product_ID: "PROD-0001",
    Product_Name: "Samsung Ultra Smartphone 921",
    Category: "Electronics",
    Sub_Category: "Smartphones",
    Brand: "Samsung",
    Quantity: 1,
    Selling_Price: 52999.00,
    Cost_Price: 38500.00,
    Gross_Revenue: 52999.00,
    Discount_Pct: 0.10,
    Discount_Amount: 5299.90,
    Net_Revenue: 47699.10,
    COGS: 38500.00,
    Profit: 9199.10,
    Profit_Margin_Pct: 19.29,
    Payment_Method: "UPI",
    Order_Status: "Delivered",
    Shipping_Status: "Delivered",
    Shipping_Days: 2,
    Delivery_Days: 4,
    Review_Rating: 5,
    Review_Sentiment: "Positive"
  },
  {
    Order_ID: "ORD-000002",
    Order_Date: "2023-05-18",
    Order_Month: "2023-05",
    Order_Year: 2023,
    Customer_ID: "CUST-00003",
    Customer_Name: "Vihaan Reddy",
    Customer_State: "Telangana",
    Customer_City: "Hyderabad",
    Customer_Age: 31,
    Product_ID: "PROD-0003",
    Product_Name: "boAt Wireless Audio & Headphones 305",
    Category: "Electronics",
    Sub_Category: "Audio & Headphones",
    Brand: "boAt",
    Quantity: 2,
    Selling_Price: 2499.00,
    Cost_Price: 1299.00,
    Gross_Revenue: 4998.00,
    Discount_Pct: 0.15,
    Discount_Amount: 749.70,
    Net_Revenue: 4248.30,
    COGS: 2598.00,
    Profit: 1650.30,
    Profit_Margin_Pct: 38.85,
    Payment_Method: "Credit Card",
    Order_Status: "Delivered",
    Shipping_Status: "Delivered",
    Shipping_Days: 2,
    Delivery_Days: 4,
    Review_Rating: 4,
    Review_Sentiment: "Positive"
  },
  {
    Order_ID: "ORD-000003",
    Order_Date: "2023-06-22",
    Order_Month: "2023-06",
    Order_Year: 2023,
    Customer_ID: "CUST-00004",
    Customer_Name: "Ananya Iyer",
    Customer_State: "Karnataka",
    Customer_City: "Bengaluru",
    Customer_Age: 26,
    Product_ID: "PROD-0006",
    Product_Name: "Nike Dynamic Footwear 550",
    Category: "Fashion & Apparel",
    Sub_Category: "Footwear",
    Brand: "Nike",
    Quantity: 1,
    Selling_Price: 4995.00,
    Cost_Price: 2800.00,
    Gross_Revenue: 4995.00,
    Discount_Pct: 0.00,
    Discount_Amount: 0.00,
    Net_Revenue: 4995.00,
    COGS: 2800.00,
    Profit: 2195.00,
    Profit_Margin_Pct: 43.94,
    Payment_Method: "UPI",
    Order_Status: "Delivered",
    Shipping_Status: "Delivered",
    Shipping_Days: 2,
    Delivery_Days: 3,
    Review_Rating: 5,
    Review_Sentiment: "Positive"
  },
  {
    Order_ID: "ORD-000006",
    Order_Date: "2023-11-15",
    Order_Month: "2023-11",
    Order_Year: 2023,
    Customer_ID: "CUST-00005",
    Customer_Name: "Arjun Verma",
    Customer_State: "Delhi",
    Customer_City: "New Delhi",
    Customer_Age: 42,
    Product_ID: "PROD-0002",
    Product_Name: "Apple Pro Laptop 814",
    Category: "Electronics",
    Sub_Category: "Laptops",
    Brand: "Apple",
    Quantity: 1,
    Selling_Price: 94900.00,
    Cost_Price: 72000.00,
    Gross_Revenue: 94900.00,
    Discount_Pct: 0.05,
    Discount_Amount: 4745.00,
    Net_Revenue: 90155.00,
    COGS: 72000.00,
    Profit: 18155.00,
    Profit_Margin_Pct: 20.14,
    Payment_Method: "Credit Card",
    Order_Status: "Delivered",
    Shipping_Status: "Delivered",
    Shipping_Days: 2,
    Delivery_Days: 3,
    Review_Rating: 5,
    Review_Sentiment: "Positive"
  },
  {
    Order_ID: "ORD-000010",
    Order_Date: "2024-10-18",
    Order_Month: "2024-10",
    Order_Year: 2024,
    Customer_ID: "CUST-00008",
    Customer_Name: "Pooja Gupta",
    Customer_State: "Rajasthan",
    Customer_City: "Jaipur",
    Customer_Age: 32,
    Product_ID: "PROD-0004",
    Product_Name: "Levis Classic Men's Casual Wear 112",
    Category: "Fashion & Apparel",
    Sub_Category: "Men's Casual Wear",
    Brand: "Levis",
    Quantity: 2,
    Selling_Price: 1999.00,
    Cost_Price: 1100.00,
    Gross_Revenue: 3998.00,
    Discount_Pct: 0.20,
    Discount_Amount: 799.60,
    Net_Revenue: 3198.40,
    COGS: 2200.00,
    Profit: 998.40,
    Profit_Margin_Pct: 31.22,
    Payment_Method: "UPI",
    Order_Status: "Delivered",
    Shipping_Status: "Delivered",
    Shipping_Days: 2,
    Delivery_Days: 3,
    Review_Rating: 5,
    Review_Sentiment: "Positive"
  }
];
