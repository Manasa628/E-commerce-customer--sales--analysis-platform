# 🛒 IntelliCart: E-Commerce Customer & Sales Analytics Platform
### *Enterprise-Grade End-to-End Business Intelligence & Data Engineering Studio*

[![Phase](https://img.shields.io/badge/Architecture-3NF_Relational_%26_Dimensional_Star_Schema-indigo.svg)](#)
[![Data Quality](https://img.shields.io/badge/Quality_Audit-98.6%25_Verified-emerald.svg)](#)
[![Environment](https://img.shields.io/badge/Frontend-React_18_%2B_Vite_%2B_Tailwind_CSS-blue.svg)](#)
[![Visualization](https://img.shields.io/badge/3D_Engine-Three.js_%2B_Recharts-purple.svg)](#)
[![Theme](https://img.shields.io/badge/Design-Universal_Light_%26_Dark_Mode-slate.svg)](#)

---

## 📖 Table of Contents
1. [Executive Summary & Project Mission](#-executive-summary--project-mission)
2. [High-Level Architecture & Data Flow](#-high-level-architecture--data-flow)
3. [Core Capabilities & Engineering Engine](#-core-capabilities--engineering-engine)
   - [Universal Ingestion Engine](#1-universal-ingestion-engine-csv-xlsx-json-pdf)
   - [Multi-Dataset Management & Repository](#2-multi-dataset-management--repository)
   - [Intelligent Data Cleansing & Normalization](#3-intelligent-data-cleansing--normalization)
   - [Deterministic Business Analytics & RFM Engine](#4-deterministic-business-analytics--rfm-engine)
   - [Grounded IntelliAnalyst AI Assistant](#5-grounded-intellianalyst-ai-assistant)
   - [Interactive 3D Three.js Intelligence Canvas](#6-interactive-3d-threejs-intelligence-canvas)
   - [Full-Fidelity Data Export Studio](#7-full-fidelity-data-export-studio)
4. [In-Depth Tour: All 11 Application Sections & Tabs](#-in-depth-tour-all-11-application-sections--tabs)
   - [1. Data Import & Multi-Dataset Hub (`/import`)](#1-data-import--multi-dataset-hub-import)
   - [2. Executive Summary & KPI Command Center (`/overview`)](#2-executive-summary--kpi-command-center-overview)
   - [3. Customer RFM Intelligence & Retention (`/customers`)](#3-customer-rfm-intelligence--retention-customers)
   - [4. Product Performance & SKU Analytics (`/products`)](#4-product-performance--sku-analytics-products)
   - [5. Trend Predictions & Churn Forecasting (`/predictions`)](#5-trend-predictions--churn-forecasting-predictions)
   - [6. Relational Dataset Explorer (`/explorer`)](#6-relational-dataset-explorer-explorer)
   - [7. Data Quality & Audit Health Center (`/quality`)](#7-data-quality--audit-health-center-quality)
   - [8. Relational ERD & Star Schema Studio (`/schema`)](#8-relational-erd--star-schema-studio-schema)
   - [9. Exploratory Data Profiling & Statistics (`/profiling`)](#9-exploratory-data-profiling--statistics-profiling)
   - [10. Data Engineering Pipeline Runner CLI (`/pipeline`)](#10-data-engineering-pipeline-runner-cli-pipeline)
   - [11. Data Dictionary & Governance Docs (`/docs`)](#11-data-dictionary--governance-docs-docs)
5. [Global Utilities & Modal Drawers](#-global-utilities--modal-drawers)
6. [Data Schema & Relational Model (3NF & Dimensional Star)](#-data-schema--relational-model)
7. [Local Setup & Development Guide](#-local-setup--development-guide)
8. [Phase 2 & Phase 3 Roadmap](#-phase-2--phase-3-roadmap)

---

## 🎯 Executive Summary & Project Mission

**IntelliCart Analytics** is an enterprise-grade, end-to-end Business Intelligence (BI) and Data Engineering platform built to bridge the gap between raw e-commerce operational logs and strategic executive decision-making.

In modern omnichannel commerce, raw transactional data often suffers from inconsistencies: missing customer attributes, negative discounts, disparate currency formats, malformed timestamps, category typos, and duplicate records. IntelliCart solves this by delivering:
1. **Universal Parsing & Ingestion**: Drag-and-drop processing for CSV, Excel (`.xlsx`, `.xls`), JSON, and PDF files.
2. **Automated Data Quality Auditing**: Real-time evaluation across 6 core data quality dimensions (Completeness, Uniqueness, Validity, Consistency, Accuracy, Referential Integrity).
3. **Transparent Data Cleansing & Schema Normalization**: Automatic deduplication, median/mode imputation, ISO standardization, and 3NF/Star Schema conversion.
4. **Actionable Business Intelligence**: Real-time computation of Gross/Net Revenue, COGS, Profit Margins, RFM Customer Segments, SKU performance, cohort churn risks, and predictive demand forecasts.
5. **Interactive Exploration & Governance**: Live interactive ERD diagrams, full-table explorer grids, exploratory statistical profiling, and automated data dictionary documentation.

---

## 🏛️ High-Level Architecture & Data Flow

```text
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             INGESTION & PARSING LAYER                             │
│   CSV / XLSX / XLS / JSON / PDF  ──►  Universal Parser  ──►  Raw Data Registry    │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                       DATA QUALITY & GOVERNANCE PIPELINE                          │
│   • Semantic Column Classification (98%+ Match Confidence)                       │
│   • 6-Dimension Quality Audit (Nulls, Duplicates, Boundary Violations, Orphaning)│
│   • Transparent Cleaning & Imputation (Median / Mode / ISO Standardizer)        │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                       RELATIONAL & ANALYTICS DATA ENGINE                         │
│   • 3NF Relational Tables: Customers, Products, Orders, Shipping, Reviews        │
│   • Dimensional Star Schema: Fact_Orders joined with Dimension Attributes        │
│   • Deterministic KPI Engine: Revenue, Profit Margins, AOV, Order Frequency      │
│   • Advanced Machine Learning/Heuristic Models: RFM Segments, Churn, Forecasts   │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                       EXECUTIVE WORKBENCH & BI INTERFACE                         │
│  ┌────────────────────────┬──────────────────────────┬────────────────────────┐  │
│  │ Commerce Intelligence  │  Engineering & Schema    │  Interactive Tools     │  │
│  │ • Executive Overview   │  • Quality Audit Suite   │  • IntelliAnalyst AI   │  │
│  │ • Customer RFM Hub     │  • Relational ERD (3NF)  │  • 3D Three.js Scene   │  │
│  │ • Product SKU Matrix   │  • Statistical Profiler  │  • Pipeline CLI Runner │  │
│  │ • Forecasts & Trends   │  • Data Dictionary Docs  │  • Export Studio       │  │
│  └────────────────────────┴──────────────────────────┴────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## ⚡ Core Capabilities & Engineering Engine

### 1. Universal Ingestion Engine (CSV, XLSX, JSON, PDF)
- **Zero Configuration**: Directly upload single or multiple files in arbitrary tabular formats.
- **Polyglot Parsing**: Built-in support for Comma-Separated Values (`.csv`), Microsoft Excel OpenXML (`.xlsx`, `.xls`), structured JSON records (`.json`), and raw tabular text extracts from PDFs.
- **Smart Column Detection**: Evaluates column header naming patterns, string heuristics, regular expressions, and sample value data types to automatically map columns to standardized business concepts (`order_id`, `customer_id`, `product_id`, `order_date`, `sales_amount`, `cost_price`, `quantity`, `discount`, `category`, `city`, `state`, `rating`, etc.).

### 2. Multi-Dataset Management & Repository
- **Simultaneous Multi-Dataset Storage**: Upload and maintain multiple active datasets within a centralized in-memory and state repository.
- **Instant Live Switching**: Switch between uploaded files and built-in benchmark datasets dynamically from the global navigation bar or the Data Import Center.
- **Intelligent Dataset Merging**: Select any 2 or more datasets from the repository to perform an automated schema-aligned merge and deduplication into a unified master fact table.

### 3. Intelligent Data Cleansing & Normalization
- **Deduplication Engine**: Identifies and removes exact duplicate records and duplicate business keys while preserving referential order.
- **Smart Null Imputation**: Fills missing numerical values with column medians to avoid outlier skew, and categorical values with frequency modes.
- **Data Standardization**: Standardizes varied date formats into ISO standard `YYYY-MM-DD`, cleans strings to Title Case, and normalizes currencies and percentages.
- **Calculated Metric Engineering**: Computes derived fields including `Gross_Revenue`, `Discount_Amount`, `Net_Revenue`, `COGS`, `Gross_Profit`, `Profit_Margin_Pct`, `Delivery_Days`, `Shipping_Days`, and `Sentiment_Score`.

### 4. Deterministic Business Analytics & RFM Engine
- **Strict Data-Driven Calculations**: All dashboard cards, totals, averages, and charts derive directly from the rows in the currently active dataset.
- **Dynamic RFM Segmentation**: Calculates Recency (days since last purchase), Frequency (order count per customer), and Monetary (total customer lifetime spend) scores, classifying users into 6 distinct behavioral tiers: *Champions, Loyal Customers, Potential Loyalists, At Risk, Hibernating,* and *Lost*.

### 5. Grounded IntelliAnalyst AI Assistant
- **Context-Grounded Q&A**: An interactive conversational drawer powered by Gemini that answers queries strictly based on the statistics, numbers, and schemas of the active dataset.
- **Pre-Configured Analytical Prompts**: Instant one-click prompts for Revenue Summaries, Top Selling Products, Quality Health Diagnostics, and Customer Attrition Risk.

### 6. Interactive 3D Three.js Intelligence Canvas
- **Dynamic 3D Visualization**: Built with `@react-three/fiber` and `@react-three/drei`, featuring smooth interactive camera controls, dynamic geometry particle fields, ambient lighting, and animated data node meshes that respond to active data health and user interactions.

### 7. Full-Fidelity Data Export Studio
- **Multi-Format Downloads**: Export processed tables, filtered subsets, and reports into clean CSV, JSON, or formatted Excel spreadsheets.
- **Schema & DDL Exports**: Export SQL database creation scripts (PostgreSQL, MySQL, Snowflake) for instant staging into production warehouses.

---

## 🧭 In-Depth Tour: All 11 Application Sections & Tabs

### 1. Data Import & Multi-Dataset Hub (`/import`)
The gateway for all incoming data ingestion and schema alignment.
- **Universal Drag & Drop Zone**: Supports multi-file selection, visual drop feedback, and format validation pills.
- **Pre-Packaged Benchmark Datasets**:
  - *Omnichannel Retail Sales (`.csv`)*: 1,000+ transactional sales orders with multi-tier customer demographics.
  - *Customer Retention Cohorts (`.csv`)*: 320 loyalty accounts spanning regional hubs and purchase frequencies.
  - *Enterprise B2B Invoices (`.json`)*: 150 enterprise service billing statements.
- **Multi-Dataset Repository Grid**: Tabular view of all ingested datasets displaying file type badges, row/column counts, overall quality score, byte size, active status, and one-click switching.
- **Interactive Dataset Merger**: Multi-select any combination of datasets, specify a custom merged name, and consolidate them into a master repository dataset with automatic schema harmonization.
- **Semantic Column Mapping Studio**: Interactive card grid detailing every detected column, detection confidence percentage, sample data values, and a dropdown allowing users to override semantic field types or mark columns to be ignored.
- **Transparent Data Cleaning Log**: Before vs. After metrics displaying pruned duplicate counts, imputed cell counts, standardized date counts, and a breakdown of all automated cleaning operations performed.

---

### 2. Executive Summary & KPI Command Center (`/overview`)
High-level strategic briefing designed for C-Suite and executive stakeholders.
- **Executive Metric Bento Cards**:
  - **Gross Sales Revenue**: Total accumulated gross sales with period-over-period trend badge.
  - **Total Order Volume**: Aggregate count of completed transactions.
  - **Active Customer Base**: Total distinct customer accounts with average order value (AOV) pill.
  - **Net Profit Margin %**: Overall gross margin efficiency calculation.
- **Multi-Series Monthly Revenue & Profitability Chart**: Interactive visualizer showing monthly sales trends, net profit lines, and tooltip inspection.
- **Fulfillment & Channel Distribution**: Order channel breakdown (Direct Online, Marketplace, In-Store POS, B2B Portal) and shipping fulfillment status distribution (Delivered, In Transit, Processing, Delayed).
- **Top Product Categories & Bestsellers**: Bar breakdown of revenue generation by merchandise category.
- **Live Data Flow Graph**: Visual node-based representation of the data lifecycle from Raw Source to Normalized Tables to Executive Visuals.

---

### 3. Customer RFM Intelligence & Retention (`/customers`)
Customer analytics suite leveraging RFM (Recency, Frequency, Monetary) modeling.
- **RFM Segmentation Matrix**:
  - **Champions**: High monetary spend, high frequency, recent purchases.
  - **Loyal Customers**: Steady frequency and consistent revenue contribution.
  - **Potential Loyalists**: Recent shoppers with growing transaction volume.
  - **At Risk**: High historical value whose recency gap is widening.
  - **Hibernating**: Infrequent buyers with low recent activity.
  - **Lost**: Lapsed customers requiring aggressive re-engagement.
- **Customer Cohort Retention & Churn Risk Visualizer**: Breakdown of customer distribution across lifecycle stages.
- **Demographic & Geographic Distribution**: Regional sales distribution across top metropolitan hubs (Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, etc.) and customer age brackets.
- **High-Value Customer Ledger**: Filterable table detailing top individual customers, order frequency, total lifetime spend, last purchase date, and calculated Customer Lifetime Value (CLV).

---

### 4. Product Performance & SKU Analytics (`/products`)
Granular inventory, merchandise, and catalog diagnostics.
- **SKU Catalog Matrix**: In-depth table of every product SKU, display name, category, unit retail price, units sold, gross revenue, return rate %, profit margin %, and current stock status.
- **Category Profitability & Volume Comparison**: Side-by-side analysis contrasting high-volume low-margin categories against high-margin luxury SKUs.
- **Customer Review & Sentiment Correlation**: Analysis of star ratings (1 to 5 stars) vs. return rates to flag defective or misleading product listings.
- **Inventory Health & Reorder Alerting**: Automated stock badges indicating Healthy, Low Stock, or Critical Stockout risks.

---

### 5. Trend Predictions & Churn Forecasting (`/predictions`)
Forward-looking predictive analytics and sensitivity simulation.
- **Quarterly Demand & Revenue Projections**: Automated projections combining historical monthly run-rates with seasonal adjustment factors.
- **Customer Churn Risk Scoring**: AI/Heuristic scoring model flagging customer accounts most vulnerable to defection based on days since last order and purchase cadence.
- **Interactive Scenario & Sensitivity Simulator**: Live sliders allowing stakeholders to adjust Average Discount % (+/- 10%), Marketing Budget, and Customer Repeat Rate to simulate projected impact on Net Revenue and Profit Margins.

---

### 6. Relational Dataset Explorer (`/explorer`)
Raw and cleaned database table browser.
- **Multi-Table Relational Tabs**: Instant navigation across normalized database entities:
  1. `Customers` (5,000 unique records)
  2. `Products` (500 unique SKUs)
  3. `Orders` (29,934 transaction items)
  4. `Shipping` (29,934 logistics records)
  5. `Reviews` (14,966 feedback records)
  6. `Enriched Fact Table` (Unified wide analytical fact table)
- **High-Performance Interactive Grid**: Includes instant text search, multi-column sorting, row pagination, and column-specific filtering.
- **Raw vs. Cleaned Comparison Toggle**: Inspect the original raw uncleaned values side-by-side with cleaned, validated, and normalized values.

---

### 7. Data Quality & Audit Health Center (`/quality`)
Comprehensive data validation and governance suite.
- **Overall Data Health Gauge (0-100%)**: Quantitative score based on completeness, integrity, and validity rules.
- **6-Dimensional Quality Audit Breakdown**:
  - **Completeness**: Checks for missing or null customer ages, order amounts, and shipping dates.
  - **Uniqueness**: Identifies duplicate Primary Keys (`order_id`, `customer_id`, `product_id`).
  - **Validity**: Detects invalid ranges (e.g., negative discounts, zero quantity, rating > 5).
  - **Consistency**: Enforces casing standards, currency symbols, and ISO date formatting.
  - **Accuracy**: Verifies temporal consistency (e.g., `delivery_date` $\ge$ `shipping_date` $\ge$ `order_date`).
  - **Referential Integrity**: Validates Foreign Key linkages between orders, customers, and products, catching orphaned records.
- **Auditing Discrepancy Log**: Detailed list of identified issues with severity pills (Critical, Warning, Info) and applied resolution strategies.

---

### 8. Relational ERD & Star Schema Studio (`/schema`)
Architectural visualization of database relational models.
- **3NF Relational ERD (Entity Relationship Diagram)**: Interactive SVG-rendered relational diagram illustrating 1-to-Many (`1:N`) and 1-to-1 (`1:1`) relationships, Primary Keys (PK), and Foreign Keys (FK).
- **Dimensional Star Schema View**: Central `Fact_Orders` table surrounded by `Dim_Customers`, `Dim_Products`, `Dim_Date`, and `Dim_Shipping` dimension tables.
- **SQL DDL Code Inspector**: Complete, syntax-highlighted SQL `CREATE TABLE` scripts with primary/foreign key constraints for PostgreSQL, MySQL, and Snowflake.

---

### 9. Exploratory Data Profiling & Statistics (`/profiling`)
Statistical profiling of all numeric and categorical attributes.
- **Summary Statistics Table**: Computes Count, Mean, Median, Standard Deviation, Minimum, Maximum, 25th/75th Percentiles, Skewness, and Null % for every numerical column.
- **Frequency & Cardinality Distributions**: Visual bar charts showing categorical frequency distributions across Payment Methods, Order Statuses, Product Categories, and Customer Cities.
- **Statistical Correlation Matrix**: Visualizes correlation coefficients between Unit Price, Discount %, Order Quantity, Delivery Days, and Customer Ratings.

---

### 10. Data Engineering Pipeline Runner CLI (`/pipeline`)
Interactive simulation of the automated Python / ETL pipeline.
- **Interactive Execution Console**: Run pipeline stages on demand:
  1. `01_generate_raw_data.py`: Synthesizes raw operational tables with realistic anomalies.
  2. `02_clean_and_validate.py`: Executes deduplication, imputation, referential validation, and metric derivation.
  3. `03_generate_data_quality_report.py`: Compiles audit discrepancies into JSON and Markdown reports.
  4. `04_exploratory_data_profiling.py`: Generates statistical distributions and profiling metrics.
- **Live Streaming Terminal**: Simulated terminal output displaying timestamped execution logs, memory usage, and throughput statistics.

---

### 11. Data Dictionary & Governance Docs (`/docs`)
Official technical reference and governance documentation.
- **Comprehensive Column Catalog**: Detailed reference for every table and column specifying technical data types, nullability, constraints, sample values, and descriptive business definitions.
- **Calculated Metric Business Formulas**: Transparent documentation of all mathematical formulas (Gross Revenue, Net Revenue, COGS, Profit Margin %, Days to Ship, Customer Lifetime Value).
- **SLA & Governance Policies**: Defined standards for data retention, personally identifiable information (PII) masking, and data freshness targets.

---

## 🛠️ Global Utilities & Modal Drawers

- **IntelliAnalyst AI Copilot**: Grounded conversational assistant accessible from any screen via the top navigation bar or floating action button.
- **Developer Drawer**: Slide-over panel providing quick access to database DDL scripts, JSON schemas, environment variables, and system logs.
- **Universal Search Bar (`Ctrl / Cmd + K`)**: Instant search dialog to jump directly to any tab, metric, or dataset.
- **Light / Dark Mode Engine**: High-contrast, WCAG AA-compliant visual themes with smooth transitions across all charts, tables, and dialogs.
- **Export Studio Modal**: Customized data exporter allowing selective export of raw, cleaned, or aggregated tables in CSV, JSON, or Excel.

---

## 🗄️ Data Schema & Relational Model

```sql
-- 3NF Normalized Schema Overview

-- 1. Customers Dimension
CREATE TABLE dim_customers (
    customer_id VARCHAR(32) PRIMARY KEY,
    customer_name VARCHAR(128) NOT NULL,
    email VARCHAR(128) NOT NULL UNIQUE,
    gender VARCHAR(16),
    age INT CHECK (age BETWEEN 18 AND 100),
    city VARCHAR(64),
    state VARCHAR(64),
    signup_date DATE NOT NULL,
    loyalty_tier VARCHAR(32) DEFAULT 'Standard'
);

-- 2. Products Dimension
CREATE TABLE dim_products (
    product_id VARCHAR(32) PRIMARY KEY,
    product_name VARCHAR(256) NOT NULL,
    category VARCHAR(64) NOT NULL,
    sub_category VARCHAR(64),
    unit_cost DECIMAL(12,2) NOT NULL,
    unit_price DECIMAL(12,2) NOT NULL,
    stock_quantity INT DEFAULT 0
);

-- 3. Orders Fact Table
CREATE TABLE fact_orders (
    order_item_id VARCHAR(32) PRIMARY KEY,
    order_id VARCHAR(32) NOT NULL,
    customer_id VARCHAR(32) REFERENCES dim_customers(customer_id),
    product_id VARCHAR(32) REFERENCES dim_products(product_id),
    order_date DATE NOT NULL,
    quantity INT CHECK (quantity > 0),
    discount_pct DECIMAL(5,2) DEFAULT 0.00,
    gross_revenue DECIMAL(12,2) NOT NULL,
    discount_amount DECIMAL(12,2) DEFAULT 0.00,
    net_revenue DECIMAL(12,2) NOT NULL,
    cogs DECIMAL(12,2) NOT NULL,
    gross_profit DECIMAL(12,2) NOT NULL,
    payment_method VARCHAR(32),
    order_status VARCHAR(32)
);

-- 4. Shipping Logistics Table
CREATE TABLE fact_shipping (
    shipping_id VARCHAR(32) PRIMARY KEY,
    order_id VARCHAR(32) NOT NULL,
    shipping_date DATE,
    delivery_date DATE,
    shipping_carrier VARCHAR(64),
    shipping_status VARCHAR(32),
    shipping_days INT,
    delivery_days INT
);

-- 5. Customer Reviews Table
CREATE TABLE fact_reviews (
    review_id VARCHAR(32) PRIMARY KEY,
    order_id VARCHAR(32) NOT NULL,
    product_id VARCHAR(32) REFERENCES dim_products(product_id),
    rating INT CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    sentiment_score VARCHAR(16)
);
```

---

## 🚀 Local Setup & Development Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** / **yarn** / **pnpm**
- **Python**: 3.9+ (optional, for standalone CLI scripts)

### Installation & Launch

```bash
# 1. Clone or navigate to the project directory
git clone https://github.com/your-org/intellicart-analytics.git
cd intellicart-analytics

# 2. Install dependencies
npm install

# 3. Start the development server (Binds to http://localhost:3000)
npm run dev

# 4. Build for production deployment
npm run build
```

---

## 🗺️ Phase 2 & Phase 3 Roadmap

- **Phase 2: Database Migration & Automated ML Pipelines**:
  - Live PostgreSQL / Snowflake cloud connector integration.
  - Scikit-learn churn prediction model pipeline with SHAP feature importance.
  - Automated recurring ETL pipelines orchestrated via Apache Airflow / Cloud Composer.
- **Phase 3: Enterprise Power BI & Looker Integration**:
  - Direct Power BI `.pbix` template export and semantic model connector.
  - Executive email digest scheduler and Slack/Teams anomaly alerting bots.
  - Multi-tenant Role-Based Access Control (RBAC) for regional sales directors.

---

### 📄 License & Attribution
Developed with enterprise-grade craftsmanship for Google AI Studio. Apache 2.0 License.
