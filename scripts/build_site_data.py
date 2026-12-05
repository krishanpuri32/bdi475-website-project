"""Builds site_data/sales.json, the one data file the main page (index.html) reads.

Run from the repository root:
    python scripts/build_site_data.py

What it does
- Reads data/college_town_home_sales.csv (read only) with Python's csv module.
- Keeps every row, in file order. Nothing is filtered or de-duplicated here: the
  price rule and every other rule are applied in the browser by js/compute.js,
  so the page can show both "all rows" and "valid price" answers.
- Keeps only the columns the site uses, one array per column.
- Stores each city ("City, ST") and campus area (the university column) as a
  whole-number code that points into a lookup list.
- Splits sale_date into year, month and day, and precomputes days on market as
  contract_date minus list_date in days. Days on market is null when either
  date is blank. A blank is never turned into 0 anywhere in this file.
- Writes one map point per city and per campus area: the median latitude and
  median longitude of its sales (all rows).

Uses only the standard library, so the output is the same on any machine.
"""
import csv
import json
import os
from datetime import date
from statistics import median

SRC = "data/college_town_home_sales.csv"
OUT = "site_data/sales.json"


def as_int(text):
    """Whole number, or None for a blank."""
    return None if text == "" else int(float(text))


def as_num(text):
    """Number, or None for a blank. Whole values are written without '.0' to save space."""
    if text == "":
        return None
    value = float(text)
    return int(value) if value.is_integer() else value


def as_date(text):
    return None if text == "" else date.fromisoformat(text)


with open(SRC, newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

cities = sorted({r["city"] + ", " + r["state"] for r in rows})
campus_areas = sorted({r["university"] for r in rows})
city_code = {name: i for i, name in enumerate(cities)}
campus_code = {name: i for i, name in enumerate(campus_areas)}

names = ["id", "city", "campus", "lat", "lon", "miles", "year", "month", "day", "dom", "price",
         "beds", "baths", "sqft", "built", "garage", "basement", "fireplace", "tax"]
col = {name: [] for name in names}

for r in rows:
    sale = as_date(r["sale_date"])
    listed = as_date(r["list_date"])
    contract = as_date(r["contract_date"])
    col["id"].append(r["listing_id"])
    col["city"].append(city_code[r["city"] + ", " + r["state"]])
    col["campus"].append(campus_code[r["university"]])
    col["lat"].append(as_num(r["latitude"]))
    col["lon"].append(as_num(r["longitude"]))
    col["miles"].append(as_num(r["miles_to_campus"]))
    col["year"].append(sale.year if sale else None)
    col["month"].append(sale.month if sale else None)
    col["day"].append(sale.day if sale else None)
    col["dom"].append((contract - listed).days if listed and contract else None)
    col["price"].append(as_int(r["sale_price"]))
    col["beds"].append(as_int(r["beds"]))
    col["baths"].append(as_num(r["baths"]))
    col["sqft"].append(as_int(r["living_area_sqft"]))
    col["built"].append(as_int(r["year_built"]))
    col["garage"].append(as_int(r["has_garage"]))
    col["basement"].append(as_int(r["has_basement"]))
    col["fireplace"].append(as_int(r["has_fireplace"]))
    col["tax"].append(as_num(r["tax_annual_amount"]))


def map_points(code_column, labels):
    """Median latitude and longitude of each group's sales, and how many sales it has."""
    points = []
    for code, label in enumerate(labels):
        idx = [i for i, c in enumerate(col[code_column]) if c == code]
        points.append({
            "name": label,
            "lat": round(median(col["lat"][i] for i in idx), 6),
            "lon": round(median(col["lon"][i] for i in idx), 6),
            "sales": len(idx),
        })
    return points


# Which campus area each city's sales fall in (a city can have rows in more than one,
# because the campus is assigned from coordinates, not from the city label).
city_campus_counts = {}
for c, u in zip(col["city"], col["campus"]):
    city_campus_counts.setdefault(c, {}).setdefault(u, 0)
    city_campus_counts[c][u] += 1

meta = {
    "source": "data/college_town_home_sales.csv",
    "made_by": "scripts/build_site_data.py",
    "citation": ("College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte "
                 "Foundation Center for Business Emerging Technologies. Data collected March 2026."),
    "rows": len(rows),
    "notes": {
        "rows": "Every row of the CSV, in file order. No filtering and no de-duplication.",
        "null": "null means the value is blank in the CSV. A blank is never stored as 0.",
        "city": "Code into 'cities' (city and state together).",
        "campus": "Code into 'campus_areas' (the university column).",
        "year, month, day": "From sale_date.",
        "dom": "Days on market: contract_date minus list_date in days; null if either date is blank.",
        "garage, basement, fireplace": "1 = yes, 0 = no, null = not reported.",
        "city_points, campus_points": "Median latitude and longitude of the group's sales (all rows).",
    },
}

parts = [
    '"meta":' + json.dumps(meta, separators=(",", ":")),
    '"cities":' + json.dumps(cities, separators=(",", ":")),
    '"campus_areas":' + json.dumps(campus_areas, separators=(",", ":")),
    '"city_points":' + json.dumps(map_points("city", cities), separators=(",", ":")),
    '"campus_points":' + json.dumps(map_points("campus", campus_areas), separators=(",", ":")),
    # One line per column keeps the file readable in a diff.
    '"columns":{\n' + ",\n".join(
        json.dumps(name) + ":" + json.dumps(col[name], separators=(",", ":")) for name in names) + "\n}",
]
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    f.write("{\n" + ",\n".join(parts) + "\n}\n")

# Report
size = os.path.getsize(OUT)
print(f"Read {len(rows):,} rows from {SRC}")
print(f"Wrote {OUT}: {size:,} bytes ({size / 1_000_000:.2f} MB)")
print(f"Cities: {len(cities)}   Campus areas: {len(campus_areas)}   Unique listing_id: {len(set(col['id'])):,}")
print("Blank (null) values per column:")
for name in names:
    blanks = sum(v is None for v in col[name])
    print(f"  {name:10s} {blanks:>6,}")
dom = [v for v in col["dom"] if v is not None]
print(f"Days on market computed on {len(dom):,} rows; negative on {sum(v < 0 for v in dom):,}; zero on {sum(v == 0 for v in dom):,}")
valid = sum(10_000 <= p <= 5_000_000 for p in col["price"])
print(f"Prices from 10,000 to 5,000,000: {valid:,}; below: {sum(p < 10_000 for p in col['price']):,}; "
      f"above: {sum(p > 5_000_000 for p in col['price']):,}")
print("Cities whose sales fall in more than one campus area:")
for c, counts in sorted(city_campus_counts.items()):
    if len(counts) > 1:
        print("  " + cities[c] + ": " + "; ".join(f"{campus_areas[u]} {n:,}" for u, n in sorted(counts.items())))
