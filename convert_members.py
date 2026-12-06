import csv, json, re
from pathlib import Path
base = Path(__file__).resolve().parent / "data"
with (base / "members.csv").open(encoding="utf-8-sig", newline="") as f:
    rows = [{k.strip(): v.strip() for k,v in row.items()} for row in csv.DictReader(f)]
result = []
seen = set()
for r in rows:
    i = r["id"]
    if not re.fullmatch(r"[a-zA-Z0-9_-]+", i) or i in seen:
        raise ValueError(f"Invalid or duplicate ID: {i}")
    seen.add(i)
    result.append({"id": i, "name": {l:r["name_"+l] for l in ("ja","en")}, "affiliation": {l:r["affiliation_"+l] for l in ("ja","en")}, "bio": {l:r.get("bio_"+l, "") for l in ("ja","en")}, "url":r.get("url", "")})
(base / "members.json").write_text(json.dumps(result, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
print(f"Converted {len(result)} members")
