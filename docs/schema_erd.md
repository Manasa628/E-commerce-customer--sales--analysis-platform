# Relational Schema & Entity Relationship Architecture (ERD)

This document diagrams the normalized relational architecture designed in Phase 1 for seamless extension into Phase 2 (MySQL Database, SQL Analytics, RFM, Churn, Forecasting) and Phase 3 (Power BI Star Schema & DAX Dashboards).

---

## 1. Entity-Relationship Diagram (ERD)

```text
    ┌─────────────────────────┐
    │       CUSTOMERS         │
    ├─────────────────────────┤
    │ PK  Customer_ID         │◄──────────────┐
    │     Customer_Name       │               │
    │     Gender              │               │
    │     Age                 │               │
    │     City                │               │
    │     State               │               │
    │     Registration_Date   │               │
    └─────────────────────────┘               │
                                              │ (1 : N)
    ┌─────────────────────────┐               │
    │        PRODUCTS         │               │
    ├─────────────────────────┤               │
    │ PK  Product_ID          │◄──────┐       │
    │     Product_Name        │       │       │
    │     Category            │       │       │
    │     Sub_Category        │       │       │
    │     Brand               │       │       │
    │     Cost_Price          │       │       │
    │     Selling_Price       │       │       │
    └─────────────────────────┘       │       │
                                      │ (1:N) │
                                      │       │
                        ┌─────────────┴───────┴───┐
                        │         ORDERS          │ (Central Fact/Transaction Table)
                        ├─────────────────────────┤
                        │ PK  Order_ID            │
                        │ FK  Customer_ID         │
                        │ FK  Product_ID          │
                        │     Order_Date          │
                        │     Quantity            │
                        │     Discount            │
                        │     Payment_Method      │
                        │     Order_Status        │
                        │     Gross_Revenue [CALC]│
                        │     Discount_Amount[CALC│
                        │     Net_Revenue   [CALC]│
                        │     COGS          [CALC]│
                        │     Profit        [CALC]│
                        │     Profit_Margin [CALC]│
                        │     Order_Month   [CALC]│
                        │     Order_Year    [CALC]│
                        └───────────┬─────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    │ (1 : 1)                       │ (1 : 0..1)
                    ▼                               ▼
    ┌─────────────────────────┐     ┌─────────────────────────┐
    │        SHIPPING         │     │         REVIEWS         │
    ├─────────────────────────┤     ├─────────────────────────┤
    │ PK  Shipping_ID         │     │ PK  Review_ID           │
    │ FK  Order_ID            │     │ FK  Order_ID            │
    │     Shipping_Date       │     │     Rating              │
    │     Delivery_Date       │     │     Sentiment [CALC]    │
    │     Shipping_Cost       │     │     Review_Date         │
    │     Delivery_Status     │     │     Review_Text         │
    │     Shipping_Days [CALC]│     └─────────────────────────┘
    │     Delivery_Days [CALC]│
    └─────────────────────────┘
```

---

## 2. Cardinality & Foreign Key Rules

1. **Customers (1) -> Orders (N)**:
   - A customer can have 0, 1, or many orders.
   - Enforces referential integrity: Every `Orders.Customer_ID` MUST exist in `Customers.Customer_ID`.
2. **Products (1) -> Orders (N)**:
   - A product can appear across multiple order line items.
   - Enforces referential integrity: Every `Orders.Product_ID` MUST exist in `Products.Product_ID`.
3. **Orders (1) -> Shipping (1)**:
   - Every order line item has exactly one corresponding fulfillment record.
   - Enforces: `Shipping.Order_ID` references a valid `Orders.Order_ID`.
4. **Orders (1) -> Reviews (0..1)**:
   - A delivered order may receive at most one customer feedback review.
   - Enforces: `Reviews.Order_ID` references a valid `Orders.Order_ID`.

---

## 3. Dimensional Modeling Compatibility (Phase 2 & Phase 3)

The Phase 1 relational foundation seamlessly translates to a **Star Schema** for BI Analytics:
- **Fact Table**: `Fact_Orders` (combining `Orders`, `Shipping`, and line metrics)
- **Dimension Tables**:
  - `Dim_Customer` (`Customer_ID`, `Gender`, `Age_Group`, `City`, `State`)
  - `Dim_Product` (`Product_ID`, `Category`, `Sub_Category`, `Brand`, `Price_Band`)
  - `Dim_Date` (`DateKey`, `Date`, `Month`, `Quarter`, `Year`, `Is_Holiday_Season`)
  - `Dim_Payment` (`Payment_Method`)
  - `Dim_Fulfillment` (`Delivery_Status`, `Courier_Tier`)
