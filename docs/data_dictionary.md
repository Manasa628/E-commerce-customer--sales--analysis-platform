# E-Commerce Analytics Data Dictionary (Phase 1)

This data dictionary outlines the relational schema, attributes, constraints, business logic, and derived calculated metrics for the E-Commerce Customer & Sales Analytics platform.

---

## 1. Customers Table (`Customers`)
*Target Granularity: One row per registered customer.*

| Column Name | Data Type | Constraint | Description | Example |
|:---|:---|:---|:---|:---|
| `Customer_ID` | VARCHAR(10) | PRIMARY KEY, NOT NULL | Unique customer identifier | `CUST-00042` |
| `Customer_Name` | VARCHAR(100) | NOT NULL | Full name of the customer | `Aarav Sharma` |
| `Gender` | VARCHAR(10) | CHECK (Male, Female, Other) | Demographic gender | `Male` |
| `Age` | INTEGER | CHECK (18 <= Age <= 100) | Customer age (imputed with median if missing) | `32` |
| `City` | VARCHAR(50) | NOT NULL | Residential city (standardized title case) | `Bengaluru` |
| `State` | VARCHAR(50) | NOT NULL | State in India | `Karnataka` |
| `Registration_Date` | DATE | Format: `YYYY-MM-DD` | Account creation date | `2023-04-15` |

---

## 2. Products Table (`Products`)
*Target Granularity: One row per unique catalog SKU.*

| Column Name | Data Type | Constraint | Description | Example |
|:---|:---|:---|:---|:---|
| `Product_ID` | VARCHAR(10) | PRIMARY KEY, NOT NULL | Unique product identifier | `PROD-0105` |
| `Product_Name` | VARCHAR(150) | NOT NULL | Full commercial product name | `Samsung Pro Smartphone 402` |
| `Category` | VARCHAR(50) | NOT NULL | High-level taxonomy category | `Electronics` |
| `Sub_Category` | VARCHAR(50) | NOT NULL | Granular sub-category | `Smartphones` |
| `Brand` | VARCHAR(50) | NOT NULL | Manufacturer / Brand name | `Samsung` |
| `Cost_Price` | DECIMAL(10,2)| > 0 | Cost of Goods Sold (COGS) base unit price (INR) | `14500.00` |
| `Selling_Price` | DECIMAL(10,2)| > Cost_Price | Listed retail price (INR) | `19999.00` |

---

## 3. Orders Table (`Orders`)
*Target Granularity: One row per purchased line item.*

| Column Name | Data Type | Constraint | Description | Business Formula / Source |
|:---|:---|:---|:---|:---|
| `Order_ID` | VARCHAR(12) | PRIMARY KEY, NOT NULL | Unique order line item ID | Source: `ORD-000101` |
| `Customer_ID` | VARCHAR(10) | FOREIGN KEY -> Customers | Buyer reference | Source |
| `Product_ID` | VARCHAR(10) | FOREIGN KEY -> Products | Product reference | Source |
| `Order_Date` | DATE | Format: `YYYY-MM-DD` | Date order was placed | Source (>= Cust Reg Date) |
| `Quantity` | INTEGER | CHECK (Quantity >= 1) | Units purchased | Source |
| `Discount` | DECIMAL(3,2) | CHECK (0.00 <= Discount <= 0.70) | Promotional discount rate | Source (e.g. 0.15 for 15%) |
| `Payment_Method` | VARCHAR(30) | NOT NULL | Payment channel used | `UPI`, `Credit Card`, `Debit Card`, `COD`, `Net Banking` |
| `Order_Status` | VARCHAR(20) | CHECK (Delivered, Shipped, Processing, Cancelled, Returned) | Order fulfillment state | Source |
| `Gross_Revenue` | DECIMAL(12,2)| >= 0 | Total undiscounted price | `Quantity * Selling_Price` |
| `Discount_Amount`| DECIMAL(12,2)| >= 0 | Discount savings in INR | `Gross_Revenue * Discount` |
| `Net_Revenue` | DECIMAL(12,2)| >= 0 | Actual top-line revenue collected | `Gross_Revenue - Discount_Amount` |
| `COGS` | DECIMAL(12,2)| >= 0 | Cost of goods sold | `Quantity * Cost_Price` |
| `Profit` | DECIMAL(12,2)| | Net bottom-line profit | `Net_Revenue - COGS` |
| `Profit_Margin_Pct`| DECIMAL(5,2)| | Percentage profit margin | `(Profit / Net_Revenue) * 100` |
| `Order_Month` | VARCHAR(7) | Format: `YYYY-MM` | Partition / Grouping month | `SUBSTRING(Order_Date, 1, 7)` |
| `Order_Year` | INTEGER | NOT NULL | Order calendar year | `EXTRACT(YEAR FROM Order_Date)` |

---

## 4. Shipping Table (`Shipping`)
*Target Granularity: One row per order fulfillment record (1:1 with Orders).*

| Column Name | Data Type | Constraint | Description | Business Formula / Source |
|:---|:---|:---|:---|:---|
| `Shipping_ID` | VARCHAR(12) | PRIMARY KEY, NOT NULL | Unique shipping record ID | `SHIP-000101` |
| `Order_ID` | VARCHAR(12) | FOREIGN KEY -> Orders | Target order reference | Source |
| `Shipping_Date` | DATE | NULLABLE | Date package left warehouse | `YYYY-MM-DD` (>= Order_Date) |
| `Delivery_Date` | DATE | NULLABLE | Date customer received order | `YYYY-MM-DD` (>= Shipping_Date) |
| `Shipping_Cost` | DECIMAL(8,2) | >= 0 | Courier freight cost in INR | `0.00` to `149.00` |
| `Delivery_Status`| VARCHAR(30) | NOT NULL | Status (Delivered, In Transit, etc.) | Source |
| `Shipping_Days` | INTEGER | NULLABLE | Warehouse dispatch latency | `DATEDIFF(Shipping_Date, Order_Date)` |
| `Delivery_Days` | INTEGER | NULLABLE | Transit duration | `DATEDIFF(Delivery_Date, Shipping_Date)` |

---

## 5. Reviews Table (`Reviews`)
*Target Granularity: One review per delivered order.*

| Column Name | Data Type | Constraint | Description | Example |
|:---|:---|:---|:---|:---|
| `Review_ID` | VARCHAR(10) | PRIMARY KEY, NOT NULL | Unique customer review ID | `REV-00015` |
| `Order_ID` | VARCHAR(12) | FOREIGN KEY -> Orders | Order being reviewed | `ORD-000101` |
| `Rating` | INTEGER | CHECK (1 <= Rating <= 5) | Customer satisfaction score | `5` |
| `Sentiment` | VARCHAR(10) | CHECK (Positive, Neutral, Negative) | Automated sentiment classification | `Positive` (4-5), `Neutral` (3), `Negative` (1-2) |
| `Review_Date` | DATE | Format: `YYYY-MM-DD` | Timestamp of review submission | `2024-05-12` (>= Delivery_Date) |
| `Review_Text` | TEXT | NOT NULL | Qualitative text feedback | "Top quality material and finish." |
