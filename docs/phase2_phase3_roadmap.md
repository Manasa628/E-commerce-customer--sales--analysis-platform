# Architecture Roadmap: Phase 2 & Phase 3 Integration Blueprint

This blueprint details how the Phase 1 Data Foundation transitions smoothly into **Phase 2 (Advanced Analytics & SQL)** and **Phase 3 (Business Intelligence & Executive Dashboards)** without altering data models or breaking compatibility.

---

## Phase 1 -> Phase 2 Transition (Advanced Analytics)

The cleaned datasets in `data/cleaned/` and enriched view in `data/processed/` are primed for the following Phase 2 modules:

1. **MySQL / Cloud Database Ingestion**:
   - `cleaned_customers.csv` -> `customers` table
   - `cleaned_products.csv` -> `products` table
   - `cleaned_orders.csv` -> `orders` table
   - `cleaned_shipping.csv` -> `shipping` table
   - `cleaned_reviews.csv` -> `reviews` table
2. **SQL Analytics Engine**:
   - Complex Multi-table Joins (Fact-Dimension queries).
   - Common Table Expressions (CTEs) for cohort retention.
   - Window Functions (`ROW_NUMBER()`, `DENSE_RANK()`, `LAG()`, `LEAD()`) for customer purchase intervals.
3. **Python Advanced Analytics & ML Models**:
   - **RFM Customer Segmentation**: Recency (days since last order), Frequency (order count), Monetary (sum Net_Revenue) score binning.
   - **Customer Churn Prediction**: Logistic Regression / Random Forest classification based on inactivity and purchase frequency drops.
   - **Customer Lifetime Value (CLV)**: BG/NBD & Gamma-Gamma predictive models.
   - **Price Elasticity & Discount Optimization**: Sensitivity of volume vs discount rates.
   - **Time Series Sales Forecasting**: SARIMA / Prophet modeling on monthly aggregated revenue.

---

## Phase 2 -> Phase 3 Transition (Business Intelligence & Final Delivery)

1. **Power BI / Semantic Layer**:
   - Star schema ingestion with one-to-many single-direction relationships.
   - Pre-built DAX measures (Total Revenue, YoY Growth %, Net Margin %, Repeat Customer Rate %, Churn Probability %, NPS/CSAT).
2. **Executive & Operational Dashboards**:
   - **Executive Sales & Margin Dashboard**: High-level trends, target vs actuals, regional distribution.
   - **Customer Intelligence & RFM Dashboard**: Segment breakdowns, champion vs at-risk customer cohorts.
   - **Product & Inventory Performance Dashboard**: High-velocity vs low-margin SKU analysis.
   - **Fulfillment & Logistics Dashboard**: Delivery SLA compliance, courier performance.
3. **Strategic Recommendations**:
   - Actionable business playbooks derived from quantitative findings.
