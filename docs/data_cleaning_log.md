# Data Cleaning and Engineering Decision Log

This log records every data transformation, anomaly detection rule, imputation logic, and data repair executed during Phase 1 Data Cleaning & Quality Assurance.

---

## 1. Customers Dataset (`raw_customers.csv` -> `cleaned_customers.csv`)

| Issue Detected | Detection Rule | Remediation Action | Business Justification |
|:---|:---|:---|:---|
| **Duplicate Records** | Duplicate `Customer_ID` rows | Retained first occurrence; dropped exact duplicates | Prevents distorted unique customer counts and incorrect LTV metrics. |
| **Missing / Invalid Age** | `Age IS NULL OR Age < 18 OR Age > 100` | Imputed with dataset median age (`32`) | Retains customer transaction history while stabilizing age-based cohort analyses. |
| **Casing Inconsistencies** | Mixed casing in `City` (e.g. `bengaluru`, `BENGALURU`) | Standardized to Title Case (`Bengaluru`) | Enables clean categorical grouping by geography in SQL/BI. |
| **Date Format Inconsistencies** | Non-standard formats (`DD/MM/YYYY`) | Normalized to ISO-8601 (`YYYY-MM-DD`) | Ensures SQL/Python datetime parsing consistency. |

---

## 2. Products Dataset (`raw_products.csv` -> `cleaned_products.csv`)

| Issue Detected | Detection Rule | Remediation Action | Business Justification |
|:---|:---|:---|:---|
| **Duplicate SKUs** | Duplicate `Product_ID` records | Dropped duplicate records by primary key | Eliminates ambiguous price references. |
| **Category Typo / Spacing** | Lowercase or missing space (e.g., `fashion&apparel`) | Mapped to canonical taxonomy (`Fashion & Apparel`) | Ensures uniform dimensional roll-up for Category KPI reporting. |
| **Margin Anomaly** | `Selling_Price <= Cost_Price` | Enforced minimal positive margin constraint | Prevents false negative margin artifacts. |

---

## 3. Orders Dataset (`raw_orders.csv` -> `cleaned_orders.csv`)

| Issue Detected | Detection Rule | Remediation Action | Business Justification |
|:---|:---|:---|:---|
| **Duplicate Orders** | Duplicate `Order_ID` entries | Dropped duplicate records | Prevents double-counting revenue. |
| **Foreign Key Orphan Keys** | `Customer_ID NOT IN Customers` OR `Product_ID NOT IN Products` | Filtered out unresolvable orphan records | Enforces relational integrity across MySQL / Star Schema. |
| **Invalid Quantities** | `Quantity <= 0` | Replaced with minimum valid quantity `1` | An order line item represents at least 1 unit purchased. |
| **Negative Discounts** | `Discount < 0` | Set discount to `0.0` | Eliminates erroneous surcharge calculations. |
| **Excessive Discounts** | `Discount > 0.70` | Clamped to promotional threshold `0.70` | Prevents corrupted pricing data. |
| **Payment Inconsistencies** | Mixed casing (`upi`, `CREDIT CARD`, `cod`) | Standardized to canonical payment methods | Clean segmentation across payment channels. |

---

## 4. Shipping Dataset (`raw_shipping.csv` -> `cleaned_shipping.csv`)

| Issue Detected | Detection Rule | Remediation Action | Business Justification |
|:---|:---|:---|:---|
| **Duplicate Shipments** | Duplicate `Shipping_ID` rows | Deduplicated on primary key | Eliminates duplicate fulfillment entries. |
| **Orphan Shipping** | `Order_ID NOT IN Orders` | Removed orphaned shipping records | Maintains strict 1:1 relationship with orders. |
| **Inverted Timestamps** | `Delivery_Date < Shipping_Date` OR `Shipping_Date < Order_Date` | Realigned dates so `Order <= Shipping <= Delivery` | Maintains logical fulfillment duration timelines. |

---

## 5. Reviews Dataset (`raw_reviews.csv` -> `cleaned_reviews.csv`)

| Issue Detected | Detection Rule | Remediation Action | Business Justification |
|:---|:---|:---|:---|
| **Duplicate Reviews** | Duplicate `Review_ID` rows | Deduplicated on primary key | Prevents skewed average ratings. |
| **Orphan Reviews** | `Order_ID NOT IN Orders` | Purged unlinked review rows | Guarantees all ratings tie to verified transactions. |
| **Out of Range Rating** | `Rating < 1 OR Rating > 5` | Clamped to integer bounds `[1, 5]` | Conforms to standard 5-star rating metrics. |
| **Missing Feedback Text** | Empty text string | Substituted with `"No written review provided."` | Retains quantitative star rating while providing explicit missing label. |
