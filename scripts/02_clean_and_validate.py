"""
E-Commerce Customer & Sales Analytics - Phase 1: Data Foundation
Script 02: Data Cleaning, Referential Integrity Validation & Calculated Fields

Executes a production-grade data cleaning and validation pipeline:
1. Deduplication & Primary Key validation
2. Missing value handling & logical imputation
3. Categorical standardization (casing, whitespaces, typos)
4. Date normalization (YYYY-MM-DD) and temporal sequence validation
5. Numerical range validation & anomaly correction
6. Referential Integrity (Foreign Key) verification
7. Business calculated field engineering
8. Exporting clean datasets (data/cleaned/) and analytics-enriched datasets (data/processed/)
"""

import os
import csv
import json
import statistics
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_RAW_DIR = os.path.join(BASE_DIR, "data", "raw")
DATA_CLEANED_DIR = os.path.join(BASE_DIR, "data", "cleaned")
DATA_PROCESSED_DIR = os.path.join(BASE_DIR, "data", "processed")
REPORTS_DIR = os.path.join(BASE_DIR, "reports")

for d in [DATA_CLEANED_DIR, DATA_PROCESSED_DIR, REPORTS_DIR]:
    os.makedirs(d, exist_ok=True)

# ---------------------------------------------------------
# UTILITY HELPERS
# ---------------------------------------------------------

def read_csv(filepath):
    with open(filepath, mode="r", newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        return list(reader)

def write_csv(filepath, fieldnames, rows):
    with open(filepath, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)
    print(f"  [OK] Saved {len(rows):,} records -> {filepath}")

def parse_date(date_str):
    if not date_str or date_str.strip() == "":
        return None
    date_str = date_str.strip()
    formats = ["%Y-%m-%d", "%d/%m/%Y", "%m/%d/%Y", "%Y/%m/%d"]
    for fmt in formats:
        try:
            return datetime.strptime(date_str, fmt)
        except ValueError:
            pass
    return None

def format_date(dt):
    return dt.strftime("%Y-%m-%d") if dt else ""

# ---------------------------------------------------------
# PIPELINE STAGES
# ---------------------------------------------------------

class DataCleaningPipeline:
    def __init__(self):
        self.audit_log = {
            "execution_timestamp": datetime.now().isoformat(),
            "datasets": {},
            "cleaning_actions": [],
            "foreign_key_violations": 0,
            "total_records_repaired": 0,
            "total_records_removed": 0
        }

    def log_action(self, dataset, action_type, description, count_affected):
        self.audit_log["cleaning_actions"].append({
            "dataset": dataset,
            "action_type": action_type,
            "description": description,
            "count_affected": count_affected
        })

    def clean_customers(self, raw_rows):
        print("\n--- [STAGE 1] Cleaning Customers Dataset ---")
        dataset_name = "Customers"
        initial_count = len(raw_rows)
        cleaned = []
        seen_ids = set()
        duplicates_removed = 0
        age_imputed_count = 0
        city_standardized_count = 0
        date_standardized_count = 0

        # Step 1: Collect valid ages for median calculation
        valid_ages = []
        for row in raw_rows:
            try:
                age_val = int(row.get("Age", "").strip())
                if 18 <= age_val <= 100:
                    valid_ages.append(age_val)
            except ValueError:
                pass
        median_age = int(statistics.median(valid_ages)) if valid_ages else 32

        for row in raw_rows:
            cust_id = row["Customer_ID"].strip()
            
            # Deduplication by Primary Key
            if cust_id in seen_ids:
                duplicates_removed += 1
                continue
            seen_ids.add(cust_id)

            # Standardize Customer Name & Gender
            name = " ".join(row["Customer_Name"].strip().split()).title()
            gender = row["Gender"].strip().capitalize()
            if gender not in ["Male", "Female", "Other"]:
                gender = "Other"

            # Handle Age
            age_raw = row.get("Age", "").strip()
            if not age_raw or not age_raw.isdigit() or not (18 <= int(age_raw) <= 100):
                age = median_age
                age_imputed_count += 1
            else:
                age = int(age_raw)

            # Standardize City & State
            city_raw = row["City"].strip()
            city = city_raw.title()
            if city != city_raw:
                city_standardized_count += 1
            state = row["State"].strip().title()

            # Normalize Registration Date
            reg_dt = parse_date(row["Registration_Date"])
            if not reg_dt:
                reg_dt = datetime(2023, 1, 1)
            reg_date_str = format_date(reg_dt)
            if reg_date_str != row["Registration_Date"].strip():
                date_standardized_count += 1

            cleaned.append({
                "Customer_ID": cust_id,
                "Customer_Name": name,
                "Gender": gender,
                "Age": age,
                "City": city,
                "State": state,
                "Registration_Date": reg_date_str
            })

        self.audit_log["datasets"][dataset_name] = {
            "initial_rows": initial_count,
            "cleaned_rows": len(cleaned),
            "duplicates_removed": duplicates_removed,
            "missing_values_handled": age_imputed_count,
            "standardizations_applied": city_standardized_count + date_standardized_count,
            "status": "VALIDATED_CLEAN"
        }

        self.log_action(dataset_name, "DEDUPLICATION", "Removed exact duplicate Customer_ID rows", duplicates_removed)
        self.log_action(dataset_name, "IMPUTATION", f"Imputed missing/invalid Age values with median ({median_age})", age_imputed_count)
        self.log_action(dataset_name, "STANDARDIZATION", "Standardized City/State casing to Title Case and dates to YYYY-MM-DD", city_standardized_count + date_standardized_count)

        return cleaned

    def clean_products(self, raw_rows):
        print("\n--- [STAGE 2] Cleaning Products Dataset ---")
        dataset_name = "Products"
        initial_count = len(raw_rows)
        cleaned = []
        seen_ids = set()
        duplicates_removed = 0
        category_standardized = 0

        # Mapping for inconsistent categories
        canonical_categories = {
            "electronics": "Electronics",
            "fashion & apparel": "Fashion & Apparel",
            "fashion&apparel": "Fashion & Apparel",
            "home & kitchen": "Home & Kitchen",
            "home&kitchen": "Home & Kitchen",
            "beauty & personal care": "Beauty & Personal Care",
            "beauty&personalcare": "Beauty & Personal Care",
            "sports & fitness": "Sports & Fitness",
            "sports&fitness": "Sports & Fitness",
            "books & stationery": "Books & Stationery",
            "books&stationery": "Books & Stationery"
        }

        for row in raw_rows:
            prod_id = row["Product_ID"].strip()
            if prod_id in seen_ids:
                duplicates_removed += 1
                continue
            seen_ids.add(prod_id)

            prod_name = " ".join(row["Product_Name"].strip().split())
            cat_raw = row["Category"].strip()
            cat_clean = canonical_categories.get(cat_raw.lower(), cat_raw.title())
            if cat_clean != cat_raw:
                category_standardized += 1

            sub_cat = row["Sub_Category"].strip().title()
            brand = row["Brand"].strip()

            cost_price = max(1.0, float(row["Cost_Price"]))
            selling_price = max(cost_price * 1.05, float(row["Selling_Price"]))

            cleaned.append({
                "Product_ID": prod_id,
                "Product_Name": prod_name,
                "Category": cat_clean,
                "Sub_Category": sub_cat,
                "Brand": brand,
                "Cost_Price": round(cost_price, 2),
                "Selling_Price": round(selling_price, 2)
            })

        self.audit_log["datasets"][dataset_name] = {
            "initial_rows": initial_count,
            "cleaned_rows": len(cleaned),
            "duplicates_removed": duplicates_removed,
            "missing_values_handled": 0,
            "standardizations_applied": category_standardized,
            "status": "VALIDATED_CLEAN"
        }

        self.log_action(dataset_name, "DEDUPLICATION", "Removed duplicate Product_ID records", duplicates_removed)
        self.log_action(dataset_name, "STANDARDIZATION", "Unified Category hierarchy and casing", category_standardized)

        return cleaned

    def clean_orders(self, raw_rows, valid_customer_ids, valid_products_map):
        print("\n--- [STAGE 3] Cleaning Orders & Enforcing Referential Integrity ---")
        dataset_name = "Orders"
        initial_count = len(raw_rows)
        cleaned = []
        seen_ids = set()
        duplicates_removed = 0
        fk_violations_removed = 0
        quantity_repaired = 0
        discount_repaired = 0
        payment_standardized = 0

        # Canonical Payment Method Map
        payment_map = {
            "upi": "UPI",
            "credit card": "Credit Card",
            "creditcard": "Credit Card",
            "debit card": "Debit Card",
            "debitcard": "Debit Card",
            "net banking": "Net Banking",
            "netbanking": "Net Banking",
            "cash on delivery": "Cash on Delivery",
            "cod": "Cash on Delivery",
            "emi": "EMI",
            "digital wallet": "Digital Wallet",
            "wallet": "Digital Wallet"
        }

        for row in raw_rows:
            order_id = row["Order_ID"].strip()
            if order_id in seen_ids:
                duplicates_removed += 1
                continue
            seen_ids.add(order_id)

            cust_id = row["Customer_ID"].strip()
            prod_id = row["Product_ID"].strip()

            # Referential Integrity Check (Foreign Keys)
            if cust_id not in valid_customer_ids:
                fk_violations_removed += 1
                continue
            if prod_id not in valid_products_map:
                fk_violations_removed += 1
                continue

            order_dt = parse_date(row["Order_Date"])
            if not order_dt:
                order_dt = datetime(2023, 1, 1)
            order_date_str = format_date(order_dt)

            # Validate Quantity
            qty_raw = int(row.get("Quantity", "1"))
            if qty_raw <= 0:
                qty = 1
                quantity_repaired += 1
            else:
                qty = qty_raw

            # Validate Discount
            disc_raw = float(row.get("Discount", "0.0"))
            if disc_raw < 0:
                discount = 0.0
                discount_repaired += 1
            elif disc_raw > 0.70:
                discount = 0.70
                discount_repaired += 1
            else:
                discount = disc_raw

            # Standardize Payment Method
            pay_raw = row.get("Payment_Method", "").strip()
            pay_clean = payment_map.get(pay_raw.lower(), pay_raw.title())
            if pay_clean != pay_raw:
                payment_standardized += 1

            status = row.get("Order_Status", "Delivered").strip().capitalize()
            if status not in ["Delivered", "Shipped", "Processing", "Cancelled", "Returned"]:
                status = "Delivered"

            # Derived Business Fields Calculation
            prod_info = valid_products_map[prod_id]
            selling_price = prod_info["Selling_Price"]
            cost_price = prod_info["Cost_Price"]

            gross_revenue = round(qty * selling_price, 2)
            discount_amount = round(gross_revenue * discount, 2)
            net_revenue = round(gross_revenue - discount_amount, 2)
            cogs = round(qty * cost_price, 2)
            profit = round(net_revenue - cogs, 2)
            profit_margin = round((profit / net_revenue * 100), 2) if net_revenue > 0 else 0.0
            order_month = order_dt.strftime("%Y-%m")
            order_year = order_dt.year

            cleaned.append({
                "Order_ID": order_id,
                "Customer_ID": cust_id,
                "Product_ID": prod_id,
                "Order_Date": order_date_str,
                "Quantity": qty,
                "Discount": round(discount, 2),
                "Payment_Method": pay_clean,
                "Order_Status": status,
                # Derived Fields
                "Gross_Revenue": gross_revenue,
                "Discount_Amount": discount_amount,
                "Net_Revenue": net_revenue,
                "COGS": cogs,
                "Profit": profit,
                "Profit_Margin_Pct": profit_margin,
                "Order_Month": order_month,
                "Order_Year": order_year,
                "_order_datetime": order_dt # internal helper
            })

        self.audit_log["datasets"][dataset_name] = {
            "initial_rows": initial_count,
            "cleaned_rows": len(cleaned),
            "duplicates_removed": duplicates_removed,
            "foreign_key_violations_removed": fk_violations_removed,
            "quantity_anomalies_repaired": quantity_repaired,
            "discount_anomalies_repaired": discount_repaired,
            "payment_standardizations": payment_standardized,
            "derived_fields_created": ["Gross_Revenue", "Discount_Amount", "Net_Revenue", "COGS", "Profit", "Profit_Margin_Pct", "Order_Month", "Order_Year"],
            "status": "VALIDATED_CLEAN"
        }

        self.log_action(dataset_name, "DEDUPLICATION", "Removed duplicate Order_ID records", duplicates_removed)
        self.log_action(dataset_name, "FOREIGN_KEY_VALIDATION", "Purged orphan orders with non-existent Customer_ID or Product_ID", fk_violations_removed)
        self.log_action(dataset_name, "RANGE_VALIDATION", "Repaired non-positive quantities and negative discounts", quantity_repaired + discount_repaired)
        self.log_action(dataset_name, "FEATURE_ENGINEERING", "Calculated Gross_Revenue, Discount_Amount, Net_Revenue, Profit, Profit_Margin_Pct, Order_Month, Order_Year", len(cleaned))

        return cleaned

    def clean_shipping(self, raw_rows, valid_orders_map):
        print("\n--- [STAGE 4] Cleaning Shipping Dataset ---")
        dataset_name = "Shipping"
        initial_count = len(raw_rows)
        cleaned = []
        seen_ids = set()
        duplicates_removed = 0
        orphan_shipping_removed = 0
        date_sequence_repaired = 0

        for row in raw_rows:
            ship_id = row["Shipping_ID"].strip()
            if ship_id in seen_ids:
                duplicates_removed += 1
                continue
            seen_ids.add(ship_id)

            order_id = row["Order_ID"].strip()
            if order_id not in valid_orders_map:
                orphan_shipping_removed += 1
                continue

            order_row = valid_orders_map[order_id]
            order_dt = order_row["_order_datetime"]

            ship_dt = parse_date(row.get("Shipping_Date"))
            del_dt = parse_date(row.get("Delivery_Date"))
            del_status = row.get("Delivery_Status", "").strip().title()

            # Sequence anomaly repair: Delivery must not precede Shipping, Shipping must not precede Order
            if ship_dt and ship_dt < order_dt:
                ship_dt = order_dt
                date_sequence_repaired += 1
            if del_dt and ship_dt and del_dt < ship_dt:
                del_dt = ship_dt
                date_sequence_repaired += 1

            # Calculated duration fields
            shipping_days = (ship_dt - order_dt).days if ship_dt else None
            delivery_days = (del_dt - ship_dt).days if (del_dt and ship_dt) else None

            cost = max(0.0, float(row.get("Shipping_Cost", "0.0")))

            cleaned.append({
                "Shipping_ID": ship_id,
                "Order_ID": order_id,
                "Shipping_Date": format_date(ship_dt),
                "Delivery_Date": format_date(del_dt),
                "Shipping_Cost": round(cost, 2),
                "Delivery_Status": del_status,
                "Shipping_Days": shipping_days if shipping_days is not None else "",
                "Delivery_Days": delivery_days if delivery_days is not None else ""
            })

        self.audit_log["datasets"][dataset_name] = {
            "initial_rows": initial_count,
            "cleaned_rows": len(cleaned),
            "duplicates_removed": duplicates_removed,
            "orphan_records_removed": orphan_shipping_removed,
            "date_sequence_anomalies_repaired": date_sequence_repaired,
            "derived_fields_created": ["Shipping_Days", "Delivery_Days"],
            "status": "VALIDATED_CLEAN"
        }

        self.log_action(dataset_name, "DEDUPLICATION", "Removed duplicate Shipping_ID rows", duplicates_removed)
        self.log_action(dataset_name, "TEMPORAL_VALIDATION", "Repaired inverted delivery/shipping timestamps", date_sequence_repaired)
        self.log_action(dataset_name, "FEATURE_ENGINEERING", "Calculated Shipping_Days and Delivery_Days", len(cleaned))

        return cleaned

    def clean_reviews(self, raw_rows, valid_orders_map):
        print("\n--- [STAGE 5] Cleaning Reviews Dataset ---")
        dataset_name = "Reviews"
        initial_count = len(raw_rows)
        cleaned = []
        seen_ids = set()
        duplicates_removed = 0
        orphan_reviews_removed = 0
        ratings_clamped = 0
        missing_text_filled = 0

        for row in raw_rows:
            rev_id = row["Review_ID"].strip()
            if rev_id in seen_ids:
                duplicates_removed += 1
                continue
            seen_ids.add(rev_id)

            order_id = row["Order_ID"].strip()
            if order_id not in valid_orders_map:
                orphan_reviews_removed += 1
                continue

            # Validate Rating (1-5)
            try:
                rating_val = int(row.get("Rating", "5"))
                if rating_val < 1:
                    rating = 1
                    ratings_clamped += 1
                elif rating_val > 5:
                    rating = 5
                    ratings_clamped += 1
                else:
                    rating = rating_val
            except ValueError:
                rating = 5
                ratings_clamped += 1

            rev_dt = parse_date(row.get("Review_Date"))
            if not rev_dt:
                rev_dt = datetime(2023, 1, 1)

            rev_text = row.get("Review_Text", "").strip()
            if not rev_text:
                rev_text = "No written review provided."
                missing_text_filled += 1

            # Sentiment tag for BI foundation
            sentiment = "Positive" if rating in [4, 5] else ("Neutral" if rating == 3 else "Negative")

            cleaned.append({
                "Review_ID": rev_id,
                "Order_ID": order_id,
                "Rating": rating,
                "Sentiment": sentiment,
                "Review_Date": format_date(rev_dt),
                "Review_Text": rev_text
            })

        self.audit_log["datasets"][dataset_name] = {
            "initial_rows": initial_count,
            "cleaned_rows": len(cleaned),
            "duplicates_removed": duplicates_removed,
            "orphan_reviews_removed": orphan_reviews_removed,
            "rating_out_of_bounds_repaired": ratings_clamped,
            "missing_text_filled": missing_text_filled,
            "derived_fields_created": ["Sentiment"],
            "status": "VALIDATED_CLEAN"
        }

        self.log_action(dataset_name, "DEDUPLICATION", "Removed duplicate Review_ID rows", duplicates_removed)
        self.log_action(dataset_name, "RANGE_VALIDATION", "Clamped ratings to valid 1-5 integer range", ratings_clamped)
        self.log_action(dataset_name, "TEXT_NORMALIZATION", "Substituted placeholder for empty review descriptions", missing_text_filled)

        return cleaned


def main():
    print("==========================================================")
    print("  PHASE 1: ENTERPRISE DATA CLEANING & VALIDATION PIPELINE ")
    print("==========================================================")

    # 1. Load Raw Datasets
    raw_customers = read_csv(os.path.join(DATA_RAW_DIR, "raw_customers.csv"))
    raw_products = read_csv(os.path.join(DATA_RAW_DIR, "raw_products.csv"))
    raw_orders = read_csv(os.path.join(DATA_RAW_DIR, "raw_orders.csv"))
    raw_shipping = read_csv(os.path.join(DATA_RAW_DIR, "raw_shipping.csv"))
    raw_reviews = read_csv(os.path.join(DATA_RAW_DIR, "raw_reviews.csv"))

    pipeline = DataCleaningPipeline()

    # 2. Clean Customers
    cleaned_customers = pipeline.clean_customers(raw_customers)
    valid_customer_ids = set(c["Customer_ID"] for c in cleaned_customers)

    # 3. Clean Products
    cleaned_products = pipeline.clean_products(raw_products)
    valid_products_map = {p["Product_ID"]: p for p in cleaned_products}

    # 4. Clean Orders
    cleaned_orders = pipeline.clean_orders(raw_orders, valid_customer_ids, valid_products_map)
    valid_orders_map = {o["Order_ID"]: o for o in cleaned_orders}

    # 5. Clean Shipping
    cleaned_shipping = pipeline.clean_shipping(raw_shipping, valid_orders_map)

    # 6. Clean Reviews
    cleaned_reviews = pipeline.clean_reviews(raw_reviews, valid_orders_map)

    # 7. Export Cleaned Datasets to data/cleaned/
    print("\n--- [STAGE 6] Exporting Cleaned Relational Datasets ---")
    
    write_csv(
        os.path.join(DATA_CLEANED_DIR, "cleaned_customers.csv"),
        ["Customer_ID", "Customer_Name", "Gender", "Age", "City", "State", "Registration_Date"],
        cleaned_customers
    )

    write_csv(
        os.path.join(DATA_CLEANED_DIR, "cleaned_products.csv"),
        ["Product_ID", "Product_Name", "Category", "Sub_Category", "Brand", "Cost_Price", "Selling_Price"],
        cleaned_products
    )

    # Clean orders CSV (strip internal helper `_order_datetime`)
    clean_orders_export = [
        {k: v for k, v in row.items() if k != "_order_datetime"}
        for row in cleaned_orders
    ]
    write_csv(
        os.path.join(DATA_CLEANED_DIR, "cleaned_orders.csv"),
        ["Order_ID", "Customer_ID", "Product_ID", "Order_Date", "Quantity", "Discount", "Payment_Method", "Order_Status",
         "Gross_Revenue", "Discount_Amount", "Net_Revenue", "COGS", "Profit", "Profit_Margin_Pct", "Order_Month", "Order_Year"],
        clean_orders_export
    )

    write_csv(
        os.path.join(DATA_CLEANED_DIR, "cleaned_shipping.csv"),
        ["Shipping_ID", "Order_ID", "Shipping_Date", "Delivery_Date", "Shipping_Cost", "Delivery_Status", "Shipping_Days", "Delivery_Days"],
        cleaned_shipping
    )

    write_csv(
        os.path.join(DATA_CLEANED_DIR, "cleaned_reviews.csv"),
        ["Review_ID", "Order_ID", "Rating", "Sentiment", "Review_Date", "Review_Text"],
        cleaned_reviews
    )

    # 8. Create Enriched Processed Analytics Dataset in data/processed/
    print("\n--- [STAGE 7] Generating Denormalized Processed Analytics View ---")
    
    # Fast maps
    cust_map = {c["Customer_ID"]: c for c in cleaned_customers}
    ship_map = {s["Order_ID"]: s for s in cleaned_shipping}
    rev_map = {r["Order_ID"]: r for r in cleaned_reviews}

    enriched_orders = []
    for o in clean_orders_export:
        c = cust_map.get(o["Customer_ID"], {})
        p = valid_products_map.get(o["Product_ID"], {})
        s = ship_map.get(o["Order_ID"], {})
        r = rev_map.get(o["Order_ID"], {})

        enriched_orders.append({
            "Order_ID": o["Order_ID"],
            "Order_Date": o["Order_Date"],
            "Order_Month": o["Order_Month"],
            "Order_Year": o["Order_Year"],
            "Customer_ID": o["Customer_ID"],
            "Customer_Name": c.get("Customer_Name", ""),
            "Customer_State": c.get("State", ""),
            "Customer_City": c.get("City", ""),
            "Customer_Age": c.get("Age", ""),
            "Product_ID": o["Product_ID"],
            "Product_Name": p.get("Product_Name", ""),
            "Category": p.get("Category", ""),
            "Sub_Category": p.get("Sub_Category", ""),
            "Brand": p.get("Brand", ""),
            "Quantity": o["Quantity"],
            "Selling_Price": p.get("Selling_Price", 0),
            "Cost_Price": p.get("Cost_Price", 0),
            "Gross_Revenue": o["Gross_Revenue"],
            "Discount_Pct": o["Discount"],
            "Discount_Amount": o["Discount_Amount"],
            "Net_Revenue": o["Net_Revenue"],
            "COGS": o["COGS"],
            "Profit": o["Profit"],
            "Profit_Margin_Pct": o["Profit_Margin_Pct"],
            "Payment_Method": o["Payment_Method"],
            "Order_Status": o["Order_Status"],
            "Shipping_Status": s.get("Delivery_Status", ""),
            "Shipping_Days": s.get("Shipping_Days", ""),
            "Delivery_Days": s.get("Delivery_Days", ""),
            "Review_Rating": r.get("Rating", ""),
            "Review_Sentiment": r.get("Sentiment", "")
        })

    write_csv(
        os.path.join(DATA_PROCESSED_DIR, "orders_analytics_enriched.csv"),
        list(enriched_orders[0].keys()) if enriched_orders else [],
        enriched_orders
    )

    # 9. Save Audit Log
    audit_path = os.path.join(REPORTS_DIR, "data_quality_report.json")
    with open(audit_path, "w", encoding="utf-8") as f:
        json.dump(pipeline.audit_log, f, indent=2)
    print(f"\n✓ Data Quality Audit Report saved to {audit_path}")
    print("\n✓ Phase 1 Data Cleaning & Validation pipeline executed successfully!\n")


if __name__ == "__main__":
    main()
