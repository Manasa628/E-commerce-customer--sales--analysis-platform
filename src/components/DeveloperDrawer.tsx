import React, { useState } from 'react';
import { 
  X, 
  Code2, 
  Database, 
  FileText, 
  Check, 
  Copy, 
  Terminal, 
  Layers, 
  ShieldCheck, 
  Cpu 
} from 'lucide-react';
import { SCHEMA_TABLES, DATASET_QUALITY_SUMMARIES, PROFILING_KPIS } from '../data/mockDatasets';

interface DeveloperDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'sql' | 'json' | 'schema' | 'rules';
}

export const DeveloperDrawer: React.FC<DeveloperDrawerProps> = ({
  isOpen,
  onClose,
  initialTab = 'sql'
}) => {
  const [activeTab, setActiveTab] = useState<'sql' | 'json' | 'schema' | 'rules'>(initialTab);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sqlDDL = `-- ============================================================
-- IntelliCart E-Commerce Relational Schema (MySQL 8.0+)
-- Phase 1 Foundation -> Phase 2 DDL Migration
-- ============================================================

CREATE DATABASE IF NOT EXISTS intellicart_analytics;
USE intellicart_analytics;

-- 1. Dim_Customers
CREATE TABLE IF NOT EXISTS Dim_Customers (
    Customer_ID VARCHAR(10) PRIMARY KEY,
    Customer_Name VARCHAR(100) NOT NULL,
    Gender ENUM('Male', 'Female', 'Other') NOT NULL,
    Age INT NOT NULL CHECK (Age BETWEEN 18 AND 100),
    City VARCHAR(50) NOT NULL,
    State VARCHAR(50) NOT NULL,
    Registration_Date DATE NOT NULL,
    INDEX idx_cust_state (State),
    INDEX idx_cust_reg (Registration_Date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Dim_Products
CREATE TABLE IF NOT EXISTS Dim_Products (
    Product_ID VARCHAR(10) PRIMARY KEY,
    Product_Name VARCHAR(150) NOT NULL,
    Category VARCHAR(50) NOT NULL,
    Sub_Category VARCHAR(50) NOT NULL,
    Brand VARCHAR(50) NOT NULL,
    Cost_Price DECIMAL(10,2) NOT NULL CHECK (Cost_Price > 0),
    Selling_Price DECIMAL(10,2) NOT NULL CHECK (Selling_Price > 0),
    INDEX idx_prod_cat (Category),
    INDEX idx_prod_brand (Brand)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Fact_Orders
CREATE TABLE IF NOT EXISTS Fact_Orders (
    Order_ID VARCHAR(12) PRIMARY KEY,
    Customer_ID VARCHAR(10) NOT NULL,
    Product_ID VARCHAR(10) NOT NULL,
    Order_Date DATE NOT NULL,
    Quantity INT NOT NULL CHECK (Quantity >= 1),
    Discount DECIMAL(3,2) NOT NULL DEFAULT 0.00 CHECK (Discount BETWEEN 0.00 AND 0.70),
    Payment_Method VARCHAR(30) NOT NULL,
    Order_Status VARCHAR(20) NOT NULL,
    Gross_Revenue DECIMAL(12,2) GENERATED ALWAYS AS (Quantity * Selling_Price) STORED,
    Discount_Amount DECIMAL(12,2) GENERATED ALWAYS AS ((Quantity * Selling_Price) * Discount) STORED,
    Net_Revenue DECIMAL(12,2) GENERATED ALWAYS AS ((Quantity * Selling_Price) * (1 - Discount)) STORED,
    FOREIGN KEY (Customer_ID) REFERENCES Dim_Customers(Customer_ID) ON DELETE RESTRICT,
    FOREIGN KEY (Product_ID) REFERENCES Dim_Products(Product_ID) ON DELETE RESTRICT,
    INDEX idx_order_date (Order_Date),
    INDEX idx_order_status (Order_Status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Fulfillment_Shipping
CREATE TABLE IF NOT EXISTS Fulfillment_Shipping (
    Shipping_ID VARCHAR(12) PRIMARY KEY,
    Order_ID VARCHAR(12) NOT NULL UNIQUE,
    Shipping_Date DATE NULL,
    Delivery_Date DATE NULL,
    Shipping_Cost DECIMAL(8,2) NOT NULL DEFAULT 0.00,
    Delivery_Status VARCHAR(30) NOT NULL,
    FOREIGN KEY (Order_ID) REFERENCES Fact_Orders(Order_ID) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Feedback_Reviews
CREATE TABLE IF NOT EXISTS Feedback_Reviews (
    Review_ID VARCHAR(10) PRIMARY KEY,
    Order_ID VARCHAR(12) NOT NULL,
    Rating INT NOT NULL CHECK (Rating BETWEEN 1 AND 5),
    Sentiment ENUM('Positive', 'Neutral', 'Negative') NOT NULL,
    Review_Date DATE NOT NULL,
    Review_Text TEXT NULL,
    FOREIGN KEY (Order_ID) REFERENCES Fact_Orders(Order_ID) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`;

  const sampleJson = JSON.stringify({
    platform: "IntelliCart",
    version: "1.0.0",
    dataset_health_score: 0.986,
    kpis: PROFILING_KPIS,
    quality_audit: DATASET_QUALITY_SUMMARIES,
    database_manifest: {
      total_tables: 5,
      fact_tables: ["Fact_Orders"],
      dimension_tables: ["Dim_Customers", "Dim_Products"],
      satellite_tables: ["Fulfillment_Shipping", "Feedback_Reviews"],
      referential_integrity: "100% Validated (0 Orphan Foreign Keys)"
    }
  }, null, 2);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Developer &amp; Architecture Inspector</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Technical DDL schemas, API contracts, JSON manifests &amp; quality rules</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="px-5 py-2.5 bg-slate-100/70 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('sql')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'sql'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" /> MySQL DDL (3NF)
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'json'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> JSON Data Contract
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'rules'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Integrity Rules
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 text-xs font-mono relative bg-slate-950 text-slate-200">
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={() => handleCopy(activeTab === 'sql' ? sqlDDL : sampleJson)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors shadow-sm cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {activeTab === 'sql' && (
            <pre className="whitespace-pre-wrap leading-relaxed text-indigo-200 font-mono text-[11px]">
              {sqlDDL}
            </pre>
          )}

          {activeTab === 'json' && (
            <pre className="whitespace-pre-wrap leading-relaxed text-emerald-300 font-mono text-[11px]">
              {sampleJson}
            </pre>
          )}

          {activeTab === 'rules' && (
            <div className="space-y-4 font-sans text-slate-300">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 text-xs">1. Referential Integrity Enforcement</div>
                <p className="text-xs text-slate-400 font-normal">
                  All foreign keys (`Orders.Customer_ID`, `Orders.Product_ID`, `Shipping.Order_ID`, `Reviews.Order_ID`) 
                  must resolve to registered primary keys. In Phase 1 cleaning, 91 unresolvable orphan records were pruned.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 text-xs">2. Financial Boundary Clamping</div>
                <p className="text-xs text-slate-400 font-normal">
                  Discounts are bounded to range `[0.00, 0.70]`. Quantities are constrained to `Quantity &gt;= 1`.
                  Net Revenue is calculated as `Gross_Revenue - (Gross_Revenue * Discount)`.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 text-xs">3. Chronological Consistency</div>
                <p className="text-xs text-slate-400 font-normal">
                  Order Date &lt;= Shipping Date &lt;= Delivery Date. Any timestamp inversions are automatically realigned.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 text-xs">4. Missing Value Imputation</div>
                <p className="text-xs text-slate-400 font-normal">
                  Missing demographic customer age values were imputed with the statistical median (`32 years`) without data distortion.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-sans">
          <span>IntelliCart Data Engineering Foundation (Phase 1)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
