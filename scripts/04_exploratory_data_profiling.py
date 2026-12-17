"""
E-Commerce Customer & Sales Analytics - Phase 1: Data Foundation
Script 04: Exploratory Data Profiling & Statistical Distribution Analysis

Calculates statistical profiles, frequency distributions, key performance indicators,
and domain metrics for exploratory analysis without requiring external visualization tools.
"""

import os
import csv
import json
import statistics
from collections import Counter
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_CLEANED_DIR = os.path.join(BASE_DIR, "data", "cleaned")
DATA_PROCESSED_DIR = os.path.join(BASE_DIR, "data", "processed")
REPORTS_DIR = os.path.join(BASE_DIR, "reports")

def read_csv(filepath):
    if not os.path.exists(filepath):
        return []
    with open(filepath, mode="r", newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        return list(reader)

def profile_dataset():
    print("Executing Phase 1 Exploratory Data Profiling...")

    customers = read_csv(os.path.join(DATA_CLEANED_DIR, "cleaned_customers.csv"))
    products = read_csv(os.path.join(DATA_CLEANED_DIR, "cleaned_products.csv"))
    orders = read_csv(os.path.join(DATA_CLEANED_DIR, "cleaned_orders.csv"))
    shipping = read_csv(os.path.join(DATA_CLEANED_DIR, "cleaned_shipping.csv"))
    reviews = read_csv(os.path.join(DATA_CLEANED_DIR, "cleaned_reviews.csv"))
    enriched_orders = read_csv(os.path.join(DATA_PROCESSED_DIR, "orders_analytics_enriched.csv"))

    # 1. Financial & Volume KPIs
    total_orders = len(orders)
    total_gross_rev = sum(float(o.get("Gross_Revenue", 0)) for o in orders)
    total_net_rev = sum(float(o.get("Net_Revenue", 0)) for o in orders)
    total_profit = sum(float(o.get("Profit", 0)) for o in orders)
    total_discount_amt = sum(float(o.get("Discount_Amount", 0)) for o in orders)
    avg_order_value = total_net_rev / total_orders if total_orders else 0
    overall_profit_margin = (total_profit / total_net_rev * 100) if total_net_rev else 0

    # 2. Category Distribution
    category_counts = Counter(p.get("Category", "") for p in products)
    order_category_revenue = Counter()
    order_category_volume = Counter()
    for row in enriched_orders:
        cat = row.get("Category", "Unknown")
        order_category_volume[cat] += 1
        order_category_revenue[cat] += float(row.get("Net_Revenue", 0))

    # 3. Customer Demographics
    state_counts = Counter(c.get("State", "") for c in customers)
    gender_counts = Counter(c.get("Gender", "") for c in customers)
    ages = [int(c["Age"]) for c in customers if c.get("Age", "").isdigit()]
    age_stats = {
        "mean": round(statistics.mean(ages), 1) if ages else 0,
        "median": statistics.median(ages) if ages else 0,
        "min": min(ages) if ages else 0,
        "max": max(ages) if ages else 0
    }

    # 4. Payment Methods & Order Status
    payment_counts = Counter(o.get("Payment_Method", "") for o in orders)
    status_counts = Counter(o.get("Order_Status", "") for o in orders)

    # 5. Rating & Sentiment Distributions
    rating_counts = Counter(int(r.get("Rating", 5)) for r in reviews if r.get("Rating", "").isdigit())
    sentiment_counts = Counter(r.get("Sentiment", "") for r in reviews)
    all_ratings = [int(r["Rating"]) for r in reviews if r.get("Rating", "").isdigit()]
    avg_rating = round(statistics.mean(all_ratings), 2) if all_ratings else 0

    # 6. Monthly Revenue Trend
    monthly_rev = Counter()
    for o in orders:
        m = o.get("Order_Month", "")
        monthly_rev[m] += float(o.get("Net_Revenue", 0))

    sorted_months = sorted(monthly_rev.keys())
    monthly_trend = [{"month": m, "net_revenue": round(monthly_rev[m], 2)} for m in sorted_months]

    profiling_summary = {
        "profiling_timestamp": datetime.now().isoformat(),
        "kpis": {
            "total_customers": len(customers),
            "total_products": len(products),
            "total_orders": total_orders,
            "total_shipping_records": len(shipping),
            "total_reviews": len(reviews),
            "total_gross_revenue": round(total_gross_rev, 2),
            "total_net_revenue": round(total_net_rev, 2),
            "total_profit": round(total_profit, 2),
            "total_discount_disbursed": round(total_discount_amt, 2),
            "average_order_value": round(avg_order_value, 2),
            "overall_profit_margin_pct": round(overall_profit_margin, 2),
            "average_product_rating": avg_rating
        },
        "customer_demographics": {
            "gender_distribution": dict(gender_counts),
            "top_states": dict(state_counts.most_common(10)),
            "age_statistics": age_stats
        },
        "category_performance": [
            {
                "category": cat,
                "order_volume": count,
                "net_revenue": round(order_category_revenue[cat], 2),
                "product_catalog_count": category_counts.get(cat, 0)
            }
            for cat, count in order_category_volume.most_common()
        ],
        "payment_method_distribution": dict(payment_counts.most_common()),
        "order_status_distribution": dict(status_counts.most_common()),
        "reviews_and_sentiment": {
            "ratings_distribution": dict(sorted(rating_counts.items())),
            "sentiment_breakdown": dict(sentiment_counts),
            "average_rating": avg_rating
        },
        "monthly_sales_trend": monthly_trend
    }

    out_file = os.path.join(REPORTS_DIR, "data_profiling_report.json")
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(profiling_summary, f, indent=2)

    print(f"✓ Exploratory Profiling Report saved -> {out_file}")
    return profiling_summary

if __name__ == "__main__":
    profile_dataset()
