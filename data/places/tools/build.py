"""Build data/places/<hub>/<slug>.json from input sheet + research + photo review.
usage: python3 -I build.py <places-input.json> <research dir> <review dir> <repo data/places dir>
Expects photos already at <repo>/data/places/<hub>/<slug>/photos/NN.webp (moved by git mv)."""
import json, os, sys, re
from PIL import Image
inp, resd, revd, out = sys.argv[1:5]
CAT = {"한식":"korean","국물·탕·찌개":"soup","해산물·회":"seafood","고기구이":"bbq","샤브·전골":"shabu",
       "중식":"chinese","일식":"japanese","양식·파스타":"western","분식·면":"snack","술집·이자카야":"pub"}
CATTAG = {"korean":[],"soup":["soup"],"seafood":["seafood"],"bbq":["meat"],"shabu":["soup","meat"],
          "chinese":[],"japanese":[],"western":[],"snack":["noodle"],"pub":["drinks"]}
HUBST = {"sadang":{"name":"사당역","line":"2·4호선"},"gyodae":{"name":"교대역","line":"2·3호선"},
         "gangnam":{"name":"강남역","line":"2호선·신분당선"}}
DAYS = ["월","화","수","목","금","토","일"]
TAGS = {"soup","raw","rawOptional","seafood","meat","spicy","noodle","vegetarianOk","drinks"}
T = re.compile(r"^\d{1,2}:\d{2}$")
def hhmm(v):
    if not v or not T.match(str(v)): return None
    h,m = str(v).split(":"); return f"{int(h):02d}:{m}"
def pint(v):
    try: return int(v) if v is not None else None
    except: return None

rows = json.load(open(inp)); summary = []
for r in rows:
    hub, slug = r["hub"], r["folder"].split("-")[1]
    rs = json.load(open(os.path.join(resd, r["folder"] + ".json")))
    rv = json.load(open(os.path.join(revd, r["folder"] + ".json")))
    cat = CAT[r["category"]]
    # photos
    pdir = os.path.join(out, hub, slug, "photos")
    usable = [(n, p) for n, p in sorted(rv["photos"].items()) if not p["exclude"] and p["kind"] in ("food","interior","exterior","menuBoard")]
    order = []
    for h in (rv.get("heroFood"), rv.get("heroInterior")):
        if h and h in dict(usable): order.append(h)
    order += [n for n, _ in usable if n not in order]
    pd = dict(usable); photos = []
    for n in order:
        f = os.path.join(pdir, f"{n}.webp")
        if not os.path.isfile(f): raise SystemExit(f"missing photo {f}")
        w, h = Image.open(f).size
        photos.append({"file": f"{slug}/photos/{n}.webp", "kind": pd[n]["kind"], "dish": pd[n].get("dish") or None,
                       "width": w, "height": h, "sourceUrl": r["naverUrl"], "noFaceChecked": True})
    foods = [p for p in photos if p["kind"] == "food"]
    # menu
    menu = []
    for m in rs.get("menu") or []:
        if not m.get("name"): continue
        price = pint(m.get("price"))
        ph = next((p["file"] for p in foods if p["dish"] and (p["dish"] in m["name"] or m["name"] in p["dish"])), None)
        menu.append({"name": m["name"], "price": price,
                     "priceText": m.get("priceText") or (f"{price:,}원" if price else "가격 정보 없음"),
                     "description": m.get("description"), "isSignature": bool(m.get("isSignature")), "photo": ph})
    # hours
    wk = {x.get("day"): x for x in ((rs.get("hours") or {}).get("weekly") or [])}
    weekly = []
    for d in DAYS:
        x = wk.get(d, {})
        bt = x.get("breakTime")
        weekly.append({"day": d, "open": hhmm(x.get("open")), "close": hhmm(x.get("close")),
                       "lastOrder": hhmm(x.get("lastOrder")), "breakTime": bt or None, "closed": bool(x.get("closed"))})
    hk = sum(1 for x in weekly if x["open"] or x["closed"])
    st = dict(HUBST[hub]); st.update({k: v for k, v in (rs.get("station") or {}).items() if v not in (None, "")})
    st = {"name": st.get("name"), "line": st.get("line"), "exit": st.get("exit"), "meters": pint(st.get("meters")), "walkMinutes": pint(st.get("walkMinutes"))}
    am = rs.get("amenities") or {}
    amen = {"parking": am.get("parking") if am.get("parking") in ("free","paid","none","unknown") else "unknown",
            "parkingNote": am.get("parkingNote"), "groupSeating": am.get("groupSeating"),
            "reservation": am.get("reservation"), "privateRoom": am.get("privateRoom"), "raw": am.get("raw") or []}
    tags = [t for t in (rs.get("foodTags") or []) if t in TAGS] or CATTAG[cat] or []
    b = rs.get("budget") or {}
    budget = {"min": pint(b.get("min")), "max": pint(b.get("max")), "label": b.get("label")} if b.get("label") else None
    rat = rs.get("rating"); rating = rat.get("value") if isinstance(rat, dict) else (rat if isinstance(rat,(int,float)) else None)
    rc = rs.get("reviewCounts") or {}
    reviews = [{"text": t, "summary": True, "date": None, "visitCount": None, "keywords": [],
                "photo": foods[(i * 3 + 2) % len(foods)]["file"] if foods else None}
               for i, t in enumerate((rs.get("reviewSummaries") or [])[:5]) if t]
    filled = sum([len([m for m in menu if m["price"]]) >= 5, hk >= 5, bool((rs.get("address") or {}).get("road")),
                  bool(rs.get("phone")), len(reviews) >= 3])
    quality = "good" if filled >= 4 else ("partial" if filled >= 2 else "thin")
    d = {"schemaVersion": 1, "id": f"{hub}-{slug}", "slug": slug, "hub": hub, "name": r["name"],
         "category": cat, "categoryLabel": r["category"], "foodTags": tags, "scenarioRole": r.get("role"),
         "intro": rs.get("intro"),
         "address": {"road": (rs.get("address") or {}).get("road"), "jibun": (rs.get("address") or {}).get("jibun")},
         "coord": None, "station": st,
         "hours": {"weekly": weekly, "holiday": (rs.get("hours") or {}).get("holiday"), "note": (rs.get("hours") or {}).get("note"), "known": hk >= 1},
         "phone": rs.get("phone"), "naverPlaceId": r["naverPlaceId"], "naverPlaceUrl": r["naverUrl"],
         "menu": menu, "budget": budget, "rating": rating, "ratingSource": rat.get("source") if isinstance(rat, dict) else None,
         "visitorReviewCount": pint(rc.get("visitor")), "blogReviewCount": pint(rc.get("blog")),
         "keywords": [{"label": k, "count": None} for k in (rs.get("keywords") or [])[:5] if k],
         "reviews": reviews, "amenities": amen, "payments": rs.get("payments") or [],
         "booking": {"naverBooking": amen["reservation"]}, "news": [], "busyHours": None,
         "photos": photos,
         "sameBranch": rs.get("sameBranch"), "branchNote": rs.get("branchNote") or None, "dataQuality": quality,
         "source": {"fetchedAt": rs.get("fetchedAt") or "2026-12-15",
                    "pages": [s.get("url") for s in (rs.get("sources") or []) if s.get("url")],
                    "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. " + (rs.get("notes") or "")}}
    json.dump(d, open(os.path.join(out, hub, f"{slug}.json"), "w"), ensure_ascii=False, indent=1)
    summary.append((d["id"], r["name"], cat, quality, len(foods), len([p for p in photos if p["kind"] in ("interior","exterior")]), len(menu), hk, d["sameBranch"]))
json.dump(summary, open(os.path.join(out, "_build-summary.json"), "w"), ensure_ascii=False)
print("built", len(summary))
