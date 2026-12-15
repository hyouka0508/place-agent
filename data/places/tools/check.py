"""R1 장소 데이터 검사. 사용: python3 -I check.py <data/places 폴더> [--strict]
오류(✗)는 앱이 깨지거나 규칙(얼굴·작성자·용량)을 어기는 것, 주의(△)는 정보가 비어 있는 것.
--strict 는 허브 3곳 25곳 이상, 분야 10개 모두 2곳 이상까지 본다. 종료 코드는 오류가 있을 때만 1."""
import json, os, re, sys
CATS = {"korean","soup","seafood","bbq","shabu","chinese","japanese","western","snack","pub"}
HUBS = {"sadang","gyodae","gangnam","isu","seoul-station","jongno3ga"}
TAGS = {"soup","raw","rawOptional","seafood","meat","spicy","noodle","vegetarianOk","drinks"}
KINDS = {"food","interior","exterior","menuBoard","news"}
DAYS = ["월","화","수","목","금","토","일"]
TIME = re.compile(r"^\d{2}:\d{2}$")
REQ = ["schemaVersion","id","slug","hub","name","category","categoryLabel","foodTags","address","coord","station",
       "hours","phone","naverPlaceId","naverPlaceUrl","menu","budget","rating","visitorReviewCount","blogReviewCount",
       "keywords","reviews","amenities","photos","dataQuality","source"]

def check(path):
    e, w = [], []
    try: d = json.load(open(path, encoding="utf-8"))
    except Exception as x: return None, [f"JSON 읽기 실패: {x}"], w
    e += [f"필수 필드 없음: {k}" for k in REQ if k not in d]
    if e: return d, e, w
    hub = os.path.basename(os.path.dirname(path)); slug = os.path.splitext(os.path.basename(path))[0]
    if d["hub"] != hub or d["slug"] != slug or d["id"] != f"{hub}-{slug}": e.append("hub/slug/id가 경로와 다름")
    if d["category"] not in CATS: e.append(f"category 값: {d['category']}")
    if not isinstance(d["foodTags"], list) or set(d["foodTags"]) - TAGS: e.append(f"foodTags 값: {d['foodTags']}")
    if d["dataQuality"] not in ("good","partial","thin"): e.append("dataQuality 값")
    if "naver.com" not in d["naverPlaceUrl"]: e.append("naverPlaceUrl")
    c = d["coord"]
    if c is not None and not (37.3 < c.get("lat", 0) < 37.8 and 126.7 < c.get("lng", 0) < 127.3): e.append("coord가 서울 밖")
    if not d["station"].get("name") or not d["station"].get("line"): e.append("station.name/line 없음")
    wk = d["hours"].get("weekly", [])
    if [x.get("day") for x in wk] != DAYS: e.append("hours.weekly는 월~일 7줄")
    for x in wk:
        for k in ("open","close","lastOrder"):
            if x.get(k) is not None and not TIME.match(str(x[k])): e.append(f"hours {x.get('day')} {k} 형식")
    for m in d["menu"]:
        if not m.get("name") or "priceText" not in m or "price" not in m: e.append(f"메뉴 필드: {m.get('name')}")
        if m.get("price") is not None and not isinstance(m["price"], int): e.append(f"메뉴 가격 숫자 아님: {m.get('name')}")
    b = d["budget"]
    if b is not None and not b.get("label"): e.append("budget.label 없음")
    if d["rating"] is not None and not (0 <= d["rating"] <= 5): e.append("rating 범위")
    for r in d["reviews"]:
        if set(r) & {"author","name","nickname","profile","user"}: e.append("리뷰에 작성자 정보")
        if not r.get("text"): e.append("리뷰 본문 없음")
        if r.get("summary") is not True: e.append("리뷰는 요약(summary:true)이어야 함")
    a = d["amenities"]
    if a.get("parking") not in ("free","paid","none","unknown"): e.append("amenities.parking 값")
    ph = d["photos"]; kinds = [p.get("kind") for p in ph]
    if kinds.count("food") < 6: e.append(f"음식 사진 {kinds.count('food')}장 (6장 이상)")
    for p in ph:
        if p.get("kind") not in KINDS: e.append(f"photo kind: {p.get('kind')}")
        f = os.path.join(os.path.dirname(path), p.get("file", ""))
        if not os.path.isfile(f): e.append(f"사진 파일 없음: {p.get('file')}")
        elif not f.endswith(".webp"): e.append(f"webp 아님: {p.get('file')}")
        elif os.path.getsize(f) > 1_000_000: e.append(f"1MB 초과: {p.get('file')}")
        if p.get("noFaceChecked") is not True: e.append(f"얼굴 확인 안 됨: {p.get('file')}")
        if (p.get("width") or 0) > 1080: e.append(f"가로 1080px 초과: {p.get('file')}")
        if not p.get("sourceUrl"): e.append(f"sourceUrl 없음: {p.get('file')}")
    if not d["source"].get("fetchedAt"): e.append("source.fetchedAt")
    # 주의
    if not d["address"].get("road"): w.append("주소 없음")
    if d["phone"] is None: w.append("전화 없음")
    if not any(x.get("open") or x.get("closed") for x in wk): w.append("영업시간 없음")
    if len([m for m in d["menu"] if m.get("price")]) < 5: w.append(f"가격 있는 메뉴 {len([m for m in d['menu'] if m.get('price')])}개")
    if len(d["keywords"]) < 5: w.append(f"키워드 {len(d['keywords'])}개")
    if len(d["reviews"]) < 3: w.append(f"리뷰 요약 {len(d['reviews'])}개")
    if kinds.count("interior") + kinds.count("exterior") < 2: w.append("매장 사진 2장 미만")
    if d.get("sameBranch") is False: w.append("이 지점 정보가 아님(다른 지점·지역)")
    elif d.get("sameBranch") is None: w.append("지점 확인 못 함")
    return d, e, w

def main():
    root = sys.argv[1]; strict = "--strict" in sys.argv; quiet = "--quiet" in sys.argv
    files = sorted(os.path.join(root, h, f) for h in HUBS if os.path.isdir(os.path.join(root, h))
                   for f in os.listdir(os.path.join(root, h)) if f.endswith(".json"))
    bad = warn = 0; seen = set(); grid = {}
    for f in files:
        d, e, w = check(f)
        if e: bad += 1; print(f"✗ {os.path.relpath(f, root)}"); [print("   -", x) for x in e]
        if w:
            warn += 1
            if not quiet: print(f"△ {os.path.relpath(f, root)} ({d.get('dataQuality')}): " + ", ".join(w))
        if d and "id" in d:
            if d["id"] in seen: print(f"✗ id 겹침: {d['id']}"); bad += 1
            seen.add(d["id"]); grid.setdefault(d["hub"], {}).setdefault(d["category"], 0); grid[d["hub"]][d["category"]] += 1
    print(f"가게 {len(files)}곳, 오류 {bad}곳, 주의 {warn}곳")
    if strict:
        for h in ("sadang","gyodae","gangnam"):
            n = sum(grid.get(h, {}).values())
            if n < 25: print(f"✗ {h}: {n}곳 (25곳 이상)"); bad += 1
        allc = {}
        for g in grid.values():
            for k, v in g.items(): allc[k] = allc.get(k, 0) + v
        for k in sorted(CATS):
            if allc.get(k, 0) < 2: print(f"✗ 분야 {k}: {allc.get(k,0)}곳"); bad += 1
    sys.exit(1 if bad else 0)

if __name__ == "__main__": main()
