"""
E-Commerce Customer & Sales Analytics - Phase 1: Data Foundation
Script 01: Raw Dataset Generator with Realistic Distributions and Controlled Anomalies

Generates 5 relational e-commerce datasets with realistic Indian market demographics,
seasonal trends, category pricing, repeat buying behavior, and controlled data quality issues.
"""

import os
import csv
import json
import random
import math
from datetime import datetime, timedelta

# Set deterministic seed for reproducibility
random.seed(42)

DATA_RAW_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "raw")
os.makedirs(DATA_RAW_DIR, exist_ok=True)

# ---------------------------------------------------------
# CONSTANTS & REALISTIC DOMAIN LOOKUPS
# ---------------------------------------------------------

INDIAN_STATES_CITIES = {
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Thane"],
    "Karnataka": ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi"],
    "Delhi": ["New Delhi", "North Delhi", "South Delhi", "West Delhi", "Dwarka"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri", "Asansol"],
    "Uttar Pradesh": ["Lucknow", "Noida", "Kanpur", "Varanasi", "Agra", "Ghaziabad"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner"],
    "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
    "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala"],
    "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
    "Madhya Pradesh": ["Indore", "Bhopal", "Gwalior", "Jabalpur"],
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati"],
    "Bihar": ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur"]
}

FIRST_NAMES_MALE = [
    "Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Reyansh", "Muhammad", "Sai", "Ayaan", "Krishna",
    "Ishaan", "Shaurya", "Atharv", "Dhruv", "Kabir", "Rohan", "Rahul", "Kunal", "Vikram", "Abhishek",
    "Siddharth", "Gaurav", "Aniket", "Harsh", "Pranav", "Nikhil", "Akash", "Manish", "Deepak", "Sanjay",
    "Rajesh", "Amit", "Karan", "Vishal", "Varun", "Mayank", "Ravi", "Manoj", "Tarun", "Sunil"
]

FIRST_NAMES_FEMALE = [
    "Aanya", "Diya", "Saanvi", "Ananya", "Aadhya", "Pari", "Chiara", "Riya", "Avani", "Isha",
    "Pooja", "Priya", "Neha", "Shreya", "Sneha", "Kavya", "Tanvi", "Aditi", "Anushka", "Meera",
    "Shruti", "Swati", "Divya", "Roshni", "Simran", "Nisha", "Payal", "Geeta", "Sunita", "Deepika",
    "Komal", "Radha", "Sakshi", "Pallavi", "Preeti", "Richa", "Aarti", "Monika", "Vandana", "Shalini"
]

LAST_NAMES = [
    "Sharma", "Verma", "Gupta", "Patel", "Mehta", "Reddy", "Nair", "Rao", "Iyer", "Mukherjee",
    "Chatterjee", "Banerjee", "Singh", "Kumar", "Choudhury", "Bose", "Das", "Joshi", "Deshmukh", "Kulkarni",
    "Mishra", "Pandey", "Agarwal", "Saxena", "Kapoor", "Malhotra", "Bhatia", "Seth", "Chawla", "Bhardwaj",
    "Menon", "Pillai", "Shetty", "Hegde", "Gowda", "Naidu", "Khan", "Ahmed", "Ansari", "Siddiqui"
]

CATEGORIES_HIERARCHY = {
    "Electronics": {
        "Smartphones": ["Samsung", "Apple", "OnePlus", "Xiaomi", "Realme", "Vivo"],
        "Laptops": ["Dell", "HP", "Lenovo", "Apple", "Asus", "Acer"],
        "Audio & Headphones": ["boAt", "Sony", "JBL", "Sennheiser", "Noise", "Bose"],
        "Smartwatches & Wearables": ["Fire-Boltt", "Noise", "Apple", "Samsung", "Amazfit"],
        "Cameras & Accessories": ["Canon", "Nikon", "Sony", "GoPro", "Digitek"],
        "Computer Accessories": ["Logitech", "SanDisk", "TP-Link", "Seagate", "Zebronics"]
    },
    "Fashion & Apparel": {
        "Men's Casual Wear": ["Levis", "Zara", "Roadster", "Peter England", "Allen Solly"],
        "Women's Ethnic Wear": ["FabIndia", "Biba", "W for Woman", "Aurelia", "Libas"],
        "Footwear": ["Nike", "Puma", "Adidas", "Bata", "Red Tape", "Sparx"],
        "Watches & Accessories": ["Titan", "Fastrack", "Fossil", "Casio", "Timex"],
        "Bags & Luggage": ["American Tourister", "Skybags", "Wildcraft", "VIP", "Safari"]
    },
    "Home & Kitchen": {
        "Cookware & Dinnerware": ["Prestige", "Hawkins", "Pigeon", "Cello", "Borosil"],
        "Small Appliances": ["Bajaj", "Philips", "Morphy Richards", "Kent", "Usha"],
        "Home Decor": ["Story@Home", "Solimo", "Home Centre", "Spaces", "D'Decor"],
        "Storage & Organization": ["Milton", "Tupperware", "Cello", "Kuber Industries"]
    },
    "Beauty & Personal Care": {
        "Skincare": ["Mamaearth", "The Derma Co", "Neutrogena", "Plum", "Nivea", "Minimalist"],
        "Haircare": ["L'Oreal", "Tresemme", "Biotique", "Dove", "Head & Shoulders"],
        "Fragrances": ["Fogg", "Wild Stone", "Engage", "Park Avenue", "Ajmal"],
        "Makeup": ["Maybelline", "Lakme", "Sugar", "Colorbar", "Nykaa"]
    },
    "Sports & Fitness": {
        "Gym & Fitness Equipment": ["Kore", "Cockatoo", "Decathlon", "Lifelong", "Cultsport"],
        "Yoga & Wellness": ["Strauss", "Boldfit", "Decathlon", "Nivia"],
        "Outdoor & Sports Gear": ["Cosco", "Yonex", "Nivia", "SS", "Decathlon"]
    },
    "Books & Stationery": {
        "Fiction & Non-Fiction": ["Penguin", "HarperCollins", "Rupa", "Bloomsbury", "Scholastic"],
        "Academic & Professional": ["Pearson", "McGraw Hill", "Arihant", "Oswaal", "S Chand"],
        "Office Stationery": ["Classmate", "Reynolds", "Camlin", "Faber-Castell", "Kangaro"]
    }
}

PRICE_RANGES = {
    "Smartphones": (7999, 89999),
    "Laptops": (25999, 149999),
    "Audio & Headphones": (499, 18999),
    "Smartwatches & Wearables": (1299, 34999),
    "Cameras & Accessories": (1999, 85000),
    "Computer Accessories": (299, 8999),
    "Men's Casual Wear": (499, 4499),
    "Women's Ethnic Wear": (699, 6999),
    "Footwear": (599, 9999),
    "Watches & Accessories": (999, 19999),
    "Bags & Luggage": (899, 8999),
    "Cookware & Dinnerware": (399, 7999),
    "Small Appliances": (999, 12999),
    "Home Decor": (299, 4999),
    "Storage & Organization": (199, 2999),
    "Skincare": (199, 2499),
    "Haircare": (149, 1899),
    "Fragrances": (249, 3999),
    "Makeup": (199, 3499),
    "Gym & Fitness Equipment": (499, 14999),
    "Yoga & Wellness": (299, 2499),
    "Outdoor & Sports Gear": (349, 6999),
    "Fiction & Non-Fiction": (199, 1299),
    "Academic & Professional": (299, 2499),
    "Office Stationery": (99, 999)
}

PRODUCT_ADJECTIVES = [
    "Ultra", "Pro", "Max", "Lite", "Classic", "Premium", "Wireless", "Eco", "Smart",
    "Compact", "Plus", "Deluxe", "Ergonomic", "Portable", "Dynamic", "Essential", "Prime"
]

POSITIVE_REVIEWS = [
    "Excellent product! Exceeded my expectations in quality and build.",
    "Very satisfied with this purchase. Value for money and great performance.",
    "Works perfectly as described. Delivery was prompt and packaging was secure.",
    "Top quality material and finish. Definitely recommending to friends and family.",
    "One of the best purchases I have made this year! Fantastic customer support.",
    "Super fast delivery and the product is genuine and brand new. 5 stars!",
    "Great battery life and premium feel. Worth every rupee spent.",
    "Fits comfortably and looks stylish. Will surely buy again.",
    "Sturdy construction and smooth functionality. Very happy with the order.",
    "A must-buy item. Exactly what I was looking for."
]

NEUTRAL_REVIEWS = [
    "Decent product for the price. Not extraordinary but gets the job done.",
    "Average quality. Packaging could have been better.",
    "Product is okay, though the delivery took a day longer than expected.",
    "Meets basic requirements. Expected slightly better finishing.",
    "Fair deal. Quality is standard for this price point.",
    "Good, but some features could be improved in the next version.",
    "Satisfactory performance so far. Time will tell about durability."
]

NEGATIVE_REVIEWS = [
    "Disappointed with the build quality. Does not feel durable.",
    "Delivery was delayed by almost 5 days without proper status update.",
    "Item received was slightly scratched and packaging was damaged.",
    "Not worth the price. Expected much better performance.",
    "Product stopped working properly within two weeks of use.",
    "Color and dimensions were different from what was shown on the website.",
    "Customer service was unhelpful regarding the return request."
]

# ---------------------------------------------------------
# GENERATORS
# ---------------------------------------------------------

def generate_customers(target_count=5000):
    print(f"Generating {target_count} raw customer records...")
    customers = []
    start_date = datetime(2023, 1, 1)
    end_date = datetime(2024, 12, 31)
    days_range = (end_date - start_date).days

    state_weights = [18, 14, 12, 10, 9, 8, 7, 6, 4, 3, 3, 2, 2, 1, 1]
    states_list = list(INDIAN_STATES_CITIES.keys())

    for i in range(1, target_count + 1):
        cust_id = f"CUST-{i:05d}"
        gender = random.choice(["Male", "Female", "Female", "Male", "Other"])
        if gender == "Male":
            first_name = random.choice(FIRST_NAMES_MALE)
        elif gender == "Female":
            first_name = random.choice(FIRST_NAMES_FEMALE)
        else:
            first_name = random.choice(FIRST_NAMES_MALE + FIRST_NAMES_FEMALE)
        
        last_name = random.choice(LAST_NAMES)
        full_name = f"{first_name} {last_name}"

        # Realistic age distribution (peaks between 22 and 45)
        age = int(random.triangular(18, 65, 29))

        state = random.choices(states_list, weights=state_weights, k=1)[0]
        city = random.choice(INDIAN_STATES_CITIES[state])

        reg_days = random.randint(0, days_range)
        reg_date = start_date + timedelta(days=reg_days)
        reg_date_str = reg_date.strftime("%Y-%m-%d")

        # Controlled anomaly injection in raw dataset
        # 1. Missing age (0.8%)
        if random.random() < 0.008:
            age = ""
        # 2. Casing inconsistency in City (1.2%)
        if random.random() < 0.012:
            city = city.lower() if random.random() < 0.5 else city.upper()
        # 3. Invalid date format anomaly (0.5%)
        if random.random() < 0.005:
            reg_date_str = reg_date.strftime("%d/%m/%Y")

        customers.append({
            "Customer_ID": cust_id,
            "Customer_Name": full_name,
            "Gender": gender,
            "Age": str(age),
            "City": city,
            "State": state,
            "Registration_Date": reg_date_str
        })

    # Inject a few duplicate rows to simulate realistic data ingest flaws
    for _ in range(15):
        dup_row = dict(random.choice(customers[:200]))
        customers.append(dup_row)

    return customers


def generate_products(target_count=500):
    print(f"Generating {target_count} raw product records...")
    products = []
    p_idx = 1

    categories = list(CATEGORIES_HIERARCHY.keys())
    
    while p_idx <= target_count:
        category = random.choice(categories)
        sub_cat_dict = CATEGORIES_HIERARCHY[category]
        sub_cat = random.choice(list(sub_cat_dict.keys()))
        brand = random.choice(sub_cat_dict[sub_cat])
        
        adj = random.choice(PRODUCT_ADJECTIVES)
        model_num = random.randint(100, 999)
        prod_name = f"{brand} {adj} {sub_cat.rstrip('s')} {model_num}"

        min_p, max_p = PRICE_RANGES[sub_cat]
        selling_price = round(random.uniform(min_p, max_p), 2)
        # Cost price with margin 15% - 40%
        margin_pct = random.uniform(0.15, 0.40)
        cost_price = round(selling_price * (1 - margin_pct), 2)

        prod_id = f"PROD-{p_idx:04d}"

        # Controlled anomalies
        cat_name = category
        if random.random() < 0.015:
            cat_name = category.lower()  # inconsistent casing
        elif random.random() < 0.008:
            cat_name = category.replace(" ", "")  # typo/spacing

        products.append({
            "Product_ID": prod_id,
            "Product_Name": prod_name,
            "Category": cat_name,
            "Sub_Category": sub_cat,
            "Brand": brand,
            "Cost_Price": f"{cost_price:.2f}",
            "Selling_Price": f"{selling_price:.2f}"
        })
        p_idx += 1

    # Inject duplicates (5 duplicate rows)
    for _ in range(5):
        products.append(dict(random.choice(products[:50])))

    return products


def generate_orders_shipping_reviews(customers, products, target_orders=30000, target_reviews=15000):
    print(f"Generating {target_orders} raw orders and relational shipping & reviews...")
    orders = []
    shipping_list = []
    reviews_list = []

    # Map customer registration dates
    cust_reg_map = {}
    for c in customers:
        try:
            if "/" in c["Registration_Date"]:
                d = datetime.strptime(c["Registration_Date"], "%d/%m/%Y")
            else:
                d = datetime.strptime(c["Registration_Date"], "%Y-%m-%d")
            cust_reg_map[c["Customer_ID"]] = d
        except Exception:
            cust_reg_map[c["Customer_ID"]] = datetime(2023, 1, 1)

    # Customer segmentation for purchase frequency:
    # 5% VIP (15-30 orders), 20% Frequent (6-14 orders), 50% Occasional (2-5 orders), 25% One-off (1 order)
    customer_ids = [c["Customer_ID"] for c in customers if c["Customer_ID"]]
    random.shuffle(customer_ids)
    
    n_cust = len(customer_ids)
    vip_custs = customer_ids[:int(n_cust * 0.05)]
    freq_custs = customer_ids[int(n_cust * 0.05):int(n_cust * 0.25)]
    occ_custs = customer_ids[int(n_cust * 0.25):int(n_cust * 0.75)]
    one_off_custs = customer_ids[int(n_cust * 0.75):]

    customer_pool = (
        vip_custs * 25 +
        freq_custs * 9 +
        occ_custs * 3 +
        one_off_custs * 1
    )

    product_ids = [p["Product_ID"] for p in products]

    payment_methods = ["UPI", "Credit Card", "Debit Card", "Net Banking", "Cash on Delivery", "EMI", "Digital Wallet"]
    payment_weights = [42, 22, 14, 8, 8, 4, 2]

    order_statuses = ["Delivered", "Delivered", "Delivered", "Delivered", "Shipped", "Processing", "Cancelled", "Returned"]
    order_status_weights = [72, 8, 5, 5, 4, 3, 2, 1]

    order_counter = 1
    shipping_counter = 1
    review_counter = 1

    # Track order dates for shipping logic
    end_global_date = datetime(2024, 12, 31)

    for i in range(1, target_orders + 1):
        order_id = f"ORD-{order_counter:06d}"
        cust_id = random.choice(customer_pool)
        prod_id = random.choice(product_ids)

        reg_d = cust_reg_map.get(cust_id, datetime(2023, 1, 1))
        # Order date happens on or after registration date
        max_days = (end_global_date - reg_d).days
        if max_days <= 0:
            order_d = reg_d
        else:
            # Seasonal weighting: higher in Oct-Nov (Festive season in India) and Dec
            order_days = random.randint(0, max_days)
            candidate_d = reg_d + timedelta(days=order_days)
            # Boost festival season
            if candidate_d.month in [10, 11] and random.random() < 0.3:
                order_d = candidate_d
            else:
                order_d = candidate_d

        order_date_str = order_d.strftime("%Y-%m-%d")

        # Quantity: mostly 1-3, rarely up to 8
        quantity = random.choices([1, 2, 3, 4, 5, 8], weights=[65, 20, 8, 4, 2, 1])[0]

        # Discount: 0% to 30%, clustered at 0%, 5%, 10%, 15%, 20%, 25%
        discount = random.choices([0.0, 0.05, 0.10, 0.15, 0.20, 0.25, 0.35], weights=[35, 20, 20, 12, 8, 4, 1])[0]

        pay_method = random.choices(payment_methods, weights=payment_weights, k=1)[0]
        status = random.choices(["Delivered", "Shipped", "Processing", "Cancelled", "Returned"], weights=[78, 8, 5, 5, 4], k=1)[0]

        # Controlled anomaly injections in Orders
        if random.random() < 0.004:
            # Invalid negative discount
            discount = -0.05
        if random.random() < 0.003:
            # Invalid zero quantity
            quantity = 0
        if random.random() < 0.005:
            # Inconsistent payment method casing / formatting
            pay_method = pay_method.lower() if random.random() < 0.5 else pay_method.upper()
        if random.random() < 0.002:
            # Orphan customer key simulation
            cust_id = "CUST-99999"

        orders.append({
            "Order_ID": order_id,
            "Customer_ID": cust_id,
            "Product_ID": prod_id,
            "Order_Date": order_date_str,
            "Quantity": str(quantity),
            "Discount": f"{discount:.2f}",
            "Payment_Method": pay_method,
            "Order_Status": status
        })

        # SHIPPING RECORD (1:1 with Orders)
        shipping_id = f"SHIP-{shipping_counter:06d}"
        
        if status in ["Delivered", "Shipped", "Returned"]:
            ship_offset = random.randint(1, 3)
            ship_date = order_d + timedelta(days=ship_offset)
            ship_date_str = ship_date.strftime("%Y-%m-%d")

            if status in ["Delivered", "Returned"]:
                delivery_offset = ship_offset + random.randint(2, 6)
                del_date = order_d + timedelta(days=delivery_offset)
                del_date_str = del_date.strftime("%Y-%m-%d")
                del_status = "Delivered" if status == "Delivered" else "Returned to Origin"
            else:
                del_date_str = ""
                del_status = "In Transit"
        elif status == "Processing":
            ship_date_str = ""
            del_date_str = ""
            del_status = "Pending Dispatch"
        else: # Cancelled
            ship_date_str = ""
            del_date_str = ""
            del_status = "Cancelled"

        # Realistic shipping cost (0 for high value orders, or 40-150 INR)
        shipping_cost = random.choices([0.0, 49.0, 79.0, 99.0, 149.0], weights=[50, 20, 15, 10, 5])[0]

        # Anomaly in shipping: Delivery date before shipping date in 0.2% raw anomalies
        if del_date_str and random.random() < 0.002:
            del_date_str = (ship_date - timedelta(days=1)).strftime("%Y-%m-%d")

        shipping_list.append({
            "Shipping_ID": shipping_id,
            "Order_ID": order_id,
            "Shipping_Date": ship_date_str,
            "Delivery_Date": del_date_str,
            "Shipping_Cost": f"{shipping_cost:.2f}",
            "Delivery_Status": del_status
        })

        # REVIEWS RECORD (Reviews generated for ~50% of Delivered orders)
        if status == "Delivered" and review_counter <= target_reviews and random.random() < 0.65:
            review_id = f"REV-{review_counter:05d}"
            
            # Review date is 1-14 days after delivery
            rev_date = (del_date if del_date_str else order_d + timedelta(days=5)) + timedelta(days=random.randint(1, 14))
            rev_date_str = rev_date.strftime("%Y-%m-%d")

            # Rating distribution: 5 stars (48%), 4 stars (28%), 3 stars (12%), 2 stars (6%), 1 star (6%)
            rating = random.choices([5, 4, 3, 2, 1], weights=[48, 28, 12, 6, 6])[0]

            if rating in [4, 5]:
                review_text = random.choice(POSITIVE_REVIEWS)
            elif rating == 3:
                review_text = random.choice(NEUTRAL_REVIEWS)
            else:
                review_text = random.choice(NEGATIVE_REVIEWS)

            # Controlled anomaly: 1% missing review text, 0.3% out-of-bounds rating
            if random.random() < 0.01:
                review_text = ""
            if random.random() < 0.003:
                rating = 6 # invalid rating

            reviews_list.append({
                "Review_ID": review_id,
                "Order_ID": order_id,
                "Rating": str(rating),
                "Review_Date": rev_date_str,
                "Review_Text": review_text
            })
            review_counter += 1

        order_counter += 1
        shipping_counter += 1

    # Inject duplicate orders
    for _ in range(25):
        dup_ord = dict(random.choice(orders[:500]))
        orders.append(dup_ord)
        # also matching duplicate shipping row
        matching_ship = next((s for s in shipping_list if s["Order_ID"] == dup_ord["Order_ID"]), None)
        if matching_ship:
            shipping_list.append(dict(matching_ship))

    return orders, shipping_list, reviews_list


def write_csv(filepath, fieldnames, rows):
    with open(filepath, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)
    print(f"Saved {len(rows)} records -> {filepath}")


def main():
    print("=== STARTING PHASE 1: RAW DATASET GENERATION ===")
    
    customers = generate_customers(5000)
    products = generate_products(500)
    orders, shipping, reviews = generate_orders_shipping_reviews(customers, products, 30000, 15000)

    write_csv(
        os.path.join(DATA_RAW_DIR, "raw_customers.csv"),
        ["Customer_ID", "Customer_Name", "Gender", "Age", "City", "State", "Registration_Date"],
        customers
    )

    write_csv(
        os.path.join(DATA_RAW_DIR, "raw_products.csv"),
        ["Product_ID", "Product_Name", "Category", "Sub_Category", "Brand", "Cost_Price", "Selling_Price"],
        products
    )

    write_csv(
        os.path.join(DATA_RAW_DIR, "raw_orders.csv"),
        ["Order_ID", "Customer_ID", "Product_ID", "Order_Date", "Quantity", "Discount", "Payment_Method", "Order_Status"],
        orders
    )

    write_csv(
        os.path.join(DATA_RAW_DIR, "raw_shipping.csv"),
        ["Shipping_ID", "Order_ID", "Shipping_Date", "Delivery_Date", "Shipping_Cost", "Delivery_Status"],
        shipping
    )

    write_csv(
        os.path.join(DATA_RAW_DIR, "raw_reviews.csv"),
        ["Review_ID", "Order_ID", "Rating", "Review_Date", "Review_Text"],
        reviews
    )

    print("\n✓ Raw datasets generated successfully in data/raw/")


if __name__ == "__main__":
    main()
