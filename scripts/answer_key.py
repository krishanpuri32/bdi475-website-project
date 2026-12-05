"""Reference answers for Q1 to Q10 of the final project, computed with pandas.

Independent of the site's JavaScript. Run from the repo root:
    python scripts/answer_key.py            # prints a report, writes docs/answer_key.json
Rules (assignment page): valid price = 10,000 <= sale_price <= 5,000,000; city = "City, ST";
campus area = university; days on market = contract_date - list_date, both dates required;
year and month from sale_date; median unless stated; no de-duplication; report ties.
"""
import json
import pandas as pd

LO, HI = 10_000, 5_000_000
df = pd.read_csv("data/college_town_home_sales.csv",
                 dtype={"zipcode": str, "county_fips": str, "parcel_number": str})
df["city_state"] = df["city"] + ", " + df["state"]
for c in ("list_date", "contract_date", "sale_date"):
    df[c] = pd.to_datetime(df[c])
df["dom"] = (df["contract_date"] - df["list_date"]).dt.days
df["year"] = df["sale_date"].dt.year
df["month"] = df["sale_date"].dt.month
valid = df[df["sale_price"].between(LO, HI)]
out = {"rows": {"all": len(df), "valid_price": len(valid),
                "below": int((df.sale_price < LO).sum()), "above": int((df.sale_price > HI).sum()),
                "cities": df.city_state.nunique(), "campus_areas": df.university.nunique()}}

def ties(s, how):
    target = s.max() if how == "max" else s.min()
    return sorted(s[s == target].index.tolist())

# Q1
q1 = valid.groupby("city_state")["sale_price"].agg(median="median", sales="size").sort_values("median", ascending=False)
out["Q1"] = {"answer": ties(q1["median"], "max"), "table": q1.reset_index().to_dict("records")}

# Q2 (all rows)
q2 = df.groupby("city_state")["sale_price"].agg(mean="mean", median="median", sales="size", max="max")
q2["gap_pct"] = (q2["mean"] - q2["median"]) / q2["median"] * 100
q2 = q2.sort_values("gap_pct", ascending=False)
top = q2.index[0]
big = df[df.city_state == top].nlargest(5, "sale_price")[["listing_id", "sale_price", "sale_date"]]
big["sale_date"] = big["sale_date"].astype(str)
out["Q2"] = {"answer": ties(q2["gap_pct"], "max"), "table": q2.reset_index().to_dict("records"),
             "largest_sales_in_answer_city": big.to_dict("records")}

# Q3
m_all = df.groupby("city_state")["sale_price"].mean()
m_val = valid.groupby("city_state")["sale_price"].mean()
q3 = pd.DataFrame({"mean_all": m_all, "mean_valid": m_val})
q3["rank_all"] = q3["mean_all"].rank(ascending=False, method="min").astype(int)
q3["rank_valid"] = q3["mean_valid"].rank(ascending=False, method="min").astype(int)
q3["positions_moved"] = q3["rank_all"] - q3["rank_valid"]  # positive = moves up under the price scope
q3 = q3.sort_values("rank_all")
out["Q3"] = {"changed": q3[q3.positions_moved != 0].reset_index().to_dict("records"),
             "table": q3.reset_index().to_dict("records")}

# Q4
p = valid[valid.year.isin([2024, 2025])].pivot_table(index="university", columns="year", values="sale_price", aggfunc=["median", "size"])
q4 = pd.DataFrame({"median_2024": p[("median", 2024)], "median_2025": p[("median", 2025)],
                   "sales_2024": p[("size", 2024)], "sales_2025": p[("size", 2025)]})
q4["pct_change"] = (q4.median_2025 - q4.median_2024) / q4.median_2024 * 100
q4 = q4.sort_values("pct_change", ascending=False)
out["Q4"] = {"largest_increase": ties(q4["pct_change"], "max"),
             "decreases": sorted(q4[q4["pct_change"] < 0].index.tolist()),
             "table": q4.reset_index().to_dict("records")}

# Q5
d = valid.dropna(subset=["dom"])
q5 = d.groupby("university")["dom"].agg(median="median", sales="size").sort_values("median", ascending=False)
out["Q5"] = {"slowest": ties(q5["median"], "max"), "fastest": ties(q5["median"], "min"),
             "rows_used": len(d), "negative_dom_rows": int((d.dom < 0).sum()),
             "table": q5.reset_index().to_dict("records")}

# Q6
t = valid[(valid.tax_annual_amount > 0) & (valid.tax_annual_amount < 0.10 * valid.sale_price)]
q6 = t.groupby("university").agg(tax=("tax_annual_amount", "sum"), price=("sale_price", "sum"), sales=("sale_price", "size"))
q6["tax_pct"] = q6.tax / q6.price * 100
q6 = q6.sort_values("tax_pct", ascending=False)
out["Q6"] = {"highest": ties(q6["tax_pct"], "max"), "lowest": ties(q6["tax_pct"], "min"),
             "rows_used": len(t), "table": q6.reset_index().to_dict("records")}

# Q7 to Q10 at test settings
def q7(beds):
    g = valid[valid.beds == beds].groupby("city_state")["sale_price"].agg(median="median", sales="size")
    return {"beds": beds, "answer": ties(g["median"], "min") if len(g) else [],
            "cities_with_sales": len(g), "table": g.sort_values("median").reset_index().to_dict("records")}

def q8(lo, hi):
    s = valid[valid.sale_price.between(lo, hi)].dropna(subset=["dom"])
    g = s.groupby("city_state")["dom"].agg(median="median", sales="size")
    return {"min": lo, "max": hi, "answer": ties(g["median"], "min") if len(g) else [],
            "table": g.sort_values("median").reset_index().to_dict("records")}

def q9(city, year):
    s = df[(df.city_state == city) & (df.year == year)]
    counts = s.groupby("month").size().reindex(range(1, 13), fill_value=0)
    return {"city": city, "year": year, "counts": counts.tolist(), "total": int(counts.sum()),
            "busiest_months": [int(m) for m in counts[counts == counts.max()].index] if counts.sum() else []}

def q10(univ, budget, min_beds):
    s = valid[(valid.university == univ) & (valid.sale_price <= budget) & (valid.beds >= min_beds)]
    return {"campus_area": univ, "budget": budget, "min_beds": min_beds, "sales": len(s),
            "median_miles": None if s.empty else float(s.miles_to_campus.median())}

UI, UM, UCD = ("University of Illinois Urbana-Champaign", "University of Michigan", "University of California, Davis")
out["Q7"] = [q7(b) for b in (1, 2, 3, 4, 5, 6, 8)]
out["Q8"] = [q8(*r) for r in ((10_000, 5_000_000), (200_000, 400_000), (0, 150_000), (1_000_000, 9_000_000), (400_000, 400_000))]
out["Q9"] = [q9(c, y) for c, y in (("Champaign, IL", 2025), ("Madison, WI", 2024), ("Davis, CA", 2023), ("Pittsboro, NC", 2026), ("Gainesville, FL", 2022))]
out["Q10"] = [q10(*a) for a in ((UI, 400_000, 3), (UI, 250_000, 4), (UM, 600_000, 2), (UCD, 500_000, 3), (UCD, 9_000_000, 1), (UI, 5_000, 1))]
out["facts"] = {"sale_date_range": [str(df.sale_date.min().date()), str(df.sale_date.max().date())],
                "sales_by_year": {int(k): int(v) for k, v in df.year.value_counts().sort_index().items()},
                "no_sale_date": int(df.sale_date.isna().sum()),
                "beds_values": {int(k): int(v) for k, v in df.beds.value_counts().sort_index().items()},
                "feature_blanks": {c: int(df[c].isna().sum()) for c in ("has_garage", "has_basement", "has_fireplace")},
                "living_area": [float(df.living_area_sqft.min()), float(df.living_area_sqft.max()), int(df.living_area_sqft.isna().sum())],
                "year_built": [float(df.year_built.min()), float(df.year_built.max())],
                "miles": [float(df.miles_to_campus.min()), float(df.miles_to_campus.max())]}

with open("docs/answer_key.json", "w") as f:
    json.dump(out, f, indent=1, default=float)

pd.set_option("display.width", 200); pd.set_option("display.float_format", lambda v: f"{v:,.2f}")
print(json.dumps(out["rows"])); print(json.dumps(out["facts"]))
print("\nQ1", out["Q1"]["answer"]); print(q1)
print("\nQ2", out["Q2"]["answer"]); print(q2); print(big)
print("\nQ3"); print(q3)
print("\nQ4", out["Q4"]["largest_increase"], "| decreases:", out["Q4"]["decreases"]); print(q4)
print("\nQ5 slowest", out["Q5"]["slowest"], "fastest", out["Q5"]["fastest"], "rows", len(d), "neg", out["Q5"]["negative_dom_rows"]); print(q5)
print("\nQ6 highest", out["Q6"]["highest"], "lowest", out["Q6"]["lowest"], "rows", len(t)); print(q6)
for r in out["Q7"]: print("Q7 beds", r["beds"], r["answer"], r["table"][:1], "cities", r["cities_with_sales"])
for r in out["Q8"]: print("Q8", r["min"], r["max"], r["answer"], r["table"][:2])
for r in out["Q9"]: print("Q9", r["city"], r["year"], r["counts"], r["busiest_months"])
for r in out["Q10"]: print("Q10", r)
