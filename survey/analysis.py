#!/usr/bin/env python3
"""플레이스 에이전트 30명 설문 분석 스크립트.

한 줄 결론: 앱이 내보낸 응답(responses.csv)과 행동 기록(events.csv)을 받아
제외 기준 적용 → 점수 계산 → 확증 가설 H1~H4(Holm) → 탐색 X1~X14(BH) → Kano →
알아챈 비율 → 그림과 REPORT.md 를 한 번에 만든다.

출처: 분석 방법의 근거는 ANALYSIS-PLAN.md, 문항 정의는 CODEBOOK.csv(item_bank.py 에서 생성).

실행
  python3 analysis.py --simulate 36 --out out_sim          # 가짜 데이터로 전체 실행
  python3 analysis.py --selftest                            # 1종 오류·검정력 모의 점검
  python3 analysis.py --data responses.csv --events events.csv --key key.json --out out

입력 형식 (DESIGN.md §8)
  responses.csv : 시도(attempt)당 한 줄. rid, attempt_id, completed_at(ISO 시각) + 문항 id 열.
                  7점 문항은 1~7 숫자, 하나 고르기는 선택지 글(또는 1부터 번호), 여러 개 고르기는 선택지 글을 ';' 로 이은 것.
                  Kano 는 선택지 글만. FL_PREF 는 선택지 글 또는 -2(A)~+2(B) 숫자. EV_PREF·CN_PREF 는 화면 번호(1/2)가
                  아니라 A/B 기준 글로 저장한다. 형식이 어긋나면 분석 전에 멈추고 어긋난 칸을 알려 준다.
  events.csv    : rid, attempt_id(있으면), ts(ms), type, payload(JSON).
  key.json      : {"N1": "<정답 선택지 글>", "N4": "<정답 선택지 글>"} (최종 설계에서 확정. 선택지에 없는 글이면 멈춘다)

필요 패키지: numpy, pandas, scipy, statsmodels, matplotlib (나눔 글꼴이 있으면 한글 그림)
"""
import argparse
import json
import math
import os
import sys
import warnings

import numpy as np
import pandas as pd
from scipy import stats
from statsmodels.stats.multitest import multipletests
from statsmodels.stats.proportion import proportion_confint

HERE = os.path.dirname(os.path.abspath(__file__))
warnings.filterwarnings("ignore", category=RuntimeWarning)
warnings.filterwarnings("ignore", category=pd.errors.PerformanceWarning)

SERVICES = ["캘린더", "주소록", "예약", "페이", "블로그", "카페"]
KANO_TABLE = [  # 행: 있을 때 답, 열: 없을 때 답 (0 마음에 든다 … 4 마음에 들지 않는다)
    ["Q", "A", "A", "A", "O"],
    ["R", "I", "I", "I", "M"],
    ["R", "I", "I", "I", "M"],
    ["R", "I", "I", "I", "M"],
    ["R", "R", "R", "R", "Q"],
]
KANO_NAMES = {"A": "매력", "O": "일원(많을수록 좋음)", "M": "당연", "I": "무관심", "R": "역방향", "Q": "모순"}
UMUX_BENCH = 68.0
SEQ_COLS = ["SEQ1", "SEQ2", "SEQ3", "SEQ4", "SEQ5"]
SHORT_K = {"1": "사람별 추천 이유", "2": "이동·환승 지역", "3": "조건·투표 모으기", "4": "예약·결제 한 번에",
           "5": "네이버 기록 미리 채움", "6": "먼저 건네는 제안", "7": "에이전트끼리 대화", "8": "사진·지도 비교"}
# Sauro & Lewis 곡선 등급 (SUS 기준, UMUX-LITE 에 그대로 적용. sources/SCALES-VERIFIED.md)
GRADES = [(84.1, "A+"), (80.8, "A"), (78.9, "A-"), (77.2, "B+"), (74.1, "B"), (72.6, "B-"),
          (71.1, "C+"), (65.0, "C"), (62.7, "C-"), (51.7, "D"), (0, "F")]


# --------------------------------------------------------------------------- 문항 정의
def load_codebook(path=None):
    path = path or os.path.join(HERE, "CODEBOOK.csv")
    cb = pd.read_csv(path, encoding="utf-8-sig", dtype=str).fillna("")
    cb["options_list"] = cb["options"].apply(lambda s: [o.strip() for o in s.split("|")] if s else [])
    return cb.set_index("id")


def to_index(val, options):
    """선택지 글 → 1부터 번호. 이미 번호면 그대로."""
    if val is None or (isinstance(val, float) and math.isnan(val)) or val == "":
        return np.nan
    s = str(val).strip()
    if s in options:
        return options.index(s) + 1
    try:
        return float(s)
    except ValueError:
        return np.nan


def split_multi(val):
    if val is None or (isinstance(val, float) and math.isnan(val)) or str(val).strip() == "":
        return []
    return [v.strip() for v in str(val).split(";") if v.strip()]


# --------------------------------------------------------------------------- 통계 도구
def boot_ci(x, fn=np.mean, n=4000, seed=1, paired_y=None):
    x = np.asarray(x, float)
    if paired_y is None:
        x = x[~np.isnan(x)]
        if len(x) < 3:
            return (np.nan, np.nan)
        try:
            r = stats.bootstrap((x,), fn, n_resamples=n, method="BCa", random_state=seed)
            lo, hi = r.confidence_interval
            if np.isnan(lo) or np.isnan(hi):
                raise ValueError
            return (lo, hi)
        except Exception:
            rng = np.random.default_rng(seed)
            b = [fn(rng.choice(x, len(x))) for _ in range(n)]
            return tuple(np.percentile(b, [2.5, 97.5]))
    y = np.asarray(paired_y, float)
    ok = ~np.isnan(x) & ~np.isnan(y)
    x, y = x[ok], y[ok]
    rng = np.random.default_rng(seed)
    idx = rng.integers(0, len(x), (n, len(x)))
    b = np.array([fn(x[i], y[i]) for i in idx])
    b = b[~np.isnan(b)]
    return tuple(np.percentile(b, [2.5, 97.5])) if len(b) else (np.nan, np.nan)


def rank_biserial_paired(d):
    """짝 순위양분상관 (Kerby 2014). 0 차이도 순위에 넣는다(Pratt, 주 검정과 같은 처리)."""
    d = np.asarray(d, float)
    d = d[~np.isnan(d)]
    if len(d) == 0:
        return np.nan
    r = stats.rankdata(np.abs(d))
    tot = r.sum()
    return 0.0 if tot == 0 else (r[d > 0].sum() - r[d < 0].sum()) / tot


def hodges_lehmann(d):
    d = np.asarray(d, float)
    d = d[~np.isnan(d)]
    w = (d[:, None] + d[None, :]) / 2
    return float(np.median(w[np.triu_indices(len(d))]))


def paired_test(a, b, boot=True, seed=1):
    """B - A 짝 비교. 주 검정 Wilcoxon 부호순위(양측, zero_method='pratt')."""
    a, b = np.asarray(a, float), np.asarray(b, float)
    ok = ~np.isnan(a) & ~np.isnan(b)
    a, b = a[ok], b[ok]
    d = b - a
    res = dict(n=len(d), mean_a=a.mean(), mean_b=b.mean(), median_a=np.median(a), median_b=np.median(b),
               mean_diff=d.mean(), hl=hodges_lehmann(d), n_up=int((d > 0).sum()), n_down=int((d < 0).sum()),
               n_tie=int((d == 0).sum()))
    if np.all(d == 0):
        res.update(p=1.0, r_rb=0.0, dz=0.0, ci=(0, 0), r_ci=(0, 0))
        return res
    w = stats.wilcoxon(d, zero_method="pratt", alternative="two-sided")
    res["p"] = float(w.pvalue)
    res["r_rb"] = rank_biserial_paired(d)
    sd = d.std(ddof=1)
    res["dz"] = d.mean() / sd if sd > 0 else np.nan
    if boot:
        res["ci"] = boot_ci(d)
        res["r_ci"] = boot_ci(d, rank_biserial_paired)
    return res


def mann_whitney(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float)
    x, y = x[~np.isnan(x)], y[~np.isnan(y)]
    if len(x) < 2 or len(y) < 2:
        return dict(n1=len(x), n2=len(y), p=np.nan, r_rb=np.nan)
    u = stats.mannwhitneyu(x, y, alternative="two-sided")
    return dict(n1=len(x), n2=len(y), p=float(u.pvalue), r_rb=2 * u.statistic / (len(x) * len(y)) - 1,
                med1=np.median(x), med2=np.median(y))


def spearman(x, y, boot=True, seed=1):
    x, y = np.asarray(x, float), np.asarray(y, float)
    ok = ~np.isnan(x) & ~np.isnan(y)
    x, y = x[ok], y[ok]
    if len(x) < 5 or np.std(x) == 0 or np.std(y) == 0:
        return dict(n=len(x), rho=np.nan, p=np.nan, tau=np.nan, ci=(np.nan, np.nan))
    r = stats.spearmanr(x, y)
    t = stats.kendalltau(x, y)
    out = dict(n=len(x), rho=float(r.statistic), p=float(r.pvalue), tau=float(t.statistic))
    if boot:
        out["ci"] = boot_ci(x, lambda a, b: stats.spearmanr(a, b).statistic, paired_y=y, n=3000, seed=seed)
    return out


def cronbach_alpha(df):
    df = df.dropna()
    k = df.shape[1]
    if k < 2 or len(df) < 3:
        return np.nan
    if k == 2:  # 2문항: Spearman-Brown
        r = df.iloc[:, 0].corr(df.iloc[:, 1])
        return 2 * r / (1 + r)
    v = df.var(ddof=1)
    return k / (k - 1) * (1 - v.sum() / df.sum(axis=1).var(ddof=1))


def alpha_ci(df, n=2000, seed=1):
    df = df.dropna().to_numpy()
    if len(df) < 5:
        return (np.nan, np.nan)
    rng = np.random.default_rng(seed)
    b = []
    for _ in range(n):
        s = df[rng.integers(0, len(df), len(df))]
        b.append(cronbach_alpha(pd.DataFrame(s)))
    b = np.array(b)
    b = b[~np.isnan(b)]
    return tuple(np.percentile(b, [2.5, 97.5]))


def wilson(k, n):
    if n == 0:
        return (np.nan, np.nan)
    return proportion_confint(k, n, method="wilson")


def grade(score):
    for cut, g in GRADES:
        if score >= cut:
            return g
    return "F"


# --------------------------------------------------------------------------- 형식 점검
def _num(v):
    try:
        x = float(str(v).strip())
        return x
    except ValueError:
        return None


def validate(raw, cb, key=None):
    """응답 형식이 약속(DESIGN.md §8)과 맞는지 본다. 어긋나면 ValueError 로 멈춘다."""
    bad = []
    for col in raw.columns:
        if col not in cb.index:
            continue
        t, opts = cb.at[col, "type"], cb.at[col, "options_list"]
        for rid, v in zip(raw.get("rid", raw.index), raw[col]):
            if v is None or (isinstance(v, float) and math.isnan(v)) or str(v).strip() == "":
                continue
            sv = str(v).strip()
            if t in ("likert7", "trust7", "seq7"):
                x = _num(sv)
                ok = x is not None and x == int(x) and 1 <= x <= 7
            elif t == "kano":
                ok = sv in opts
            elif t in ("single", "consent"):
                x = _num(sv)
                if col == "FL_PREF" and sv not in opts:
                    ok = x is not None and x == int(x) and -2 <= x <= 2
                else:
                    ok = sv in opts or (x is not None and x == int(x) and 1 <= x <= len(opts) and col not in ("EV_PREF", "CN_PREF"))
            elif t == "multi":
                ok = all(p in opts for p in split_multi(sv))
            else:
                ok = True
            if not ok:
                bad.append(f"{rid}/{col}='{sv}'")
    for item, ans in (key or {}).items():
        if item not in cb.index or ans not in cb.at[item, "options_list"]:
            bad.append(f"key {item}='{ans}' (선택지에 없음)")
    if bad:
        raise ValueError("응답 형식이 약속과 달라요 (" + str(len(bad)) + "칸): " + "; ".join(bad[:15]))


# 이벤트에서 나오는 열. events 가 없으면 모두 빈 값(NaN)으로 두고, 그 값이 필요한 분석은 건너뛴다.
EVENT_COLS = ["total_sec", "scenario_ms", "services_connected", "service_info_opened", "evidence_opened", "photo_viewed",
              "map_opened", "proactive_shown", "proactive_accepted", "completed", "final_place", "objective_match",
              "final_match", "own_first_is_final", "visible_conditions", "hid_any", "vote_script", "fl_left", "rg_first"]


# --------------------------------------------------------------------------- 불러오기와 점수
def derive_events(ev):
    """이벤트 → 시도(rid, attempt_id)별 파생 값."""
    rows = []
    if ev is None or ev.empty:
        return pd.DataFrame()
    keys = ["rid", "attempt_id"] if "attempt_id" in ev.columns else ["rid"]
    ev = ev.sort_values(keys + ["ts"])
    for kv, g in ev.groupby(keys, sort=False):
        kv = kv if isinstance(kv, tuple) else (kv,)
        pl = [json.loads(p) if isinstance(p, str) and p else {} for p in g["payload"]]
        types = list(g["type"])
        ts = list(g["ts"])
        d = dict(zip(keys, kv))
        d["first_ts"] = ts[0]
        t0 = next((t for t, ty in zip(ts, types) if ty == "session_start"), None)
        t1 = next((t for t, ty in zip(ts, types) if ty == "session_end"), None)
        d["total_sec"] = (t1 - t0) / 1000 if t0 is not None and t1 is not None else np.nan
        st = next((p for p, ty in zip(pl, types) if ty == "session_start"), {})
        d["cb"] = st.get("cb", np.nan)
        d["vote_script"] = st.get("vote", None)
        d["fl_left"] = st.get("fl_left", None)
        d["rg_first"] = st.get("rg_first", None)
        d["scenario_ms"] = next((p.get("ms") for p, ty in zip(pl, types) if ty == "scenario_viewed"), np.nan)
        on = set()
        for p, ty in zip(pl, types):
            if ty == "service_toggle":
                (on.add if p.get("on") else on.discard)(p.get("service"))
        d["services_connected"] = len(on)
        d["service_info_opened"] = sum(ty == "service_info_opened" for ty in types)
        d["evidence_opened"] = sum(ty == "evidence_opened" for ty in types)
        d["photo_viewed"] = sum(ty == "photo_viewed" for ty in types)
        d["map_opened"] = sum(ty == "map_opened" for ty in types)
        d["proactive_shown"] = int(any(ty == "proactive_card_shown" for ty in types))
        d["proactive_accepted"] = int(any(ty == "proactive_card_accepted" for ty in types)) if d["proactive_shown"] else np.nan
        # H4: 마지막으로 보여 준 후보 전체의 조건 일치 평균 (최종 장소 하나가 아니라)
        matches = {}
        last_shown = []
        for p, ty in zip(pl, types):
            if ty == "candidates_shown":
                last_shown = [c.get("match") for c in p.get("candidates", []) if c.get("match") is not None]
                for c in p.get("candidates", []):
                    matches[c.get("id")] = c.get("match")
        d["objective_match"] = float(np.mean(last_shown)) if last_shown else np.nan
        fin = next((p for p, ty in zip(pl, types) if ty == "final_place"), None)
        d["completed"] = int(fin is not None)
        d["final_place"] = fin.get("place") if fin else None
        d["final_match"] = fin.get("match", matches.get(fin.get("place"), np.nan)) if fin else np.nan
        first_vote = next((p.get("place") for p, ty in zip(pl, types) if ty == "vote_cast" and p.get("voter") == "me"), None)
        d["own_first_is_final"] = (int(first_vote == d["final_place"]) if first_vote and d["final_place"] else np.nan)
        # N3 정답: 마지막 conditions_set 의 공개 목록에, 그 뒤 공개 설정 변경을 차례로 반영
        last_set = max((k for k, ty in enumerate(types) if ty == "conditions_set"), default=None)
        if last_set is None:
            d["visible_conditions"] = np.nan
        else:
            vis = list(pl[last_set].get("visible", []))
            for p, ty in list(zip(pl, types))[last_set + 1:]:
                if ty == "condition_visibility_change" and p.get("item"):
                    if p.get("visible") and p["item"] not in vis:
                        vis.append(p["item"])
                    elif not p.get("visible") and p["item"] in vis:
                        vis.remove(p["item"])
            d["visible_conditions"] = ";".join(vis)
        d["hid_any"] = int(any(ty == "condition_visibility_change" and p.get("visible") is False
                               for p, ty in zip(pl, types)))
        rows.append(d)
    return pd.DataFrame(rows)


def apply_exclusions(df):
    """DESIGN.md §9 의 다섯 기준. 앞 기준에 걸린 사람은 뒤 기준에서 세지 않는다."""
    log = []
    keep = pd.Series(True, index=df.index)

    def mark(mask, why):
        mask = mask & keep
        log.append((why, int(mask.sum())))
        keep[mask] = False

    dup = df.duplicated("rid", keep="first")  # score() 가 completed_at 순으로 정렬해 둔다
    mark(dup, "같은 링크로 두 번째 이후 시도")
    if df["completed"].notna().any():
        mark(df["completed"].fillna(0) != 1, "시연을 끝내지 못함")
    if df["ATT1"].notna().any():  # 짧은 판에는 주의 확인 문항이 없다
        mark(df["ATT1"] != 6, "주의 확인 문항 실패")
    if df["total_sec"].notna().any():
        cut = max(360.0, float(df.loc[keep, "total_sec"].median()) / 3)
        mark((df["total_sec"] < cut) | (df["scenario_ms"].fillna(1e9) < 5000),
             f"너무 빠름(전체 {cut/60:.1f}분 미만 = max(6분, 중앙값/3), 또는 시나리오 5초 미만)")
    lik = [c for c in df.columns if c in LIKERT_COLS]
    answered = df[lik].notna().sum(axis=1)
    straight = (answered >= 15) & (df[lik].nunique(axis=1) == 1)
    mark(straight, "7점 문항 모두 같은 값")
    return df[keep].copy(), log


LIKERT_COLS = set()


def _full_item_cols():
    """2판 items.json(이 파일 옆 v2/)의 문항 id 전부.

    짧은 판(C6 앱 설문)은 일부 문항만 묻는다. 빠진 문항은 빈 열로 채워, 그 문항을 쓰는 지표는 n=0으로 비게 둔다.
    """
    here = os.path.dirname(os.path.abspath(__file__))
    for path in (os.path.join(here, "v2", "items.json"), os.path.join(here, "..", "..", "..", "survey", "v2", "items.json")):
        try:
            with open(path, encoding="utf-8") as fh:
                return [i["id"] for i in json.load(fh)["items"] if i.get("type") != "info"]
        except (OSError, ValueError, KeyError):
            continue
    # items.json을 찾지 못하면(이 파일을 저장소 survey/에 둔 경우 등) 이 스크립트가 직접 쓰는 문항 열만 빈 열로 채운다.
    return list(FALLBACK_ITEM_COLS)


# 이 스크립트의 점수·지표·그림이 직접 쓰는 문항 id(2판 전체 판 기준). 가설·탐색 이름(H1~H4, X1~X14)과 Kano 분류 글자는 넣지 않는다.
FALLBACK_ITEM_COLS = (
    ["A1", "A2", "A3", "A4", "ATT1"]
    + [f"B{i}" for i in range(1, 9)]
    + [f"C{i}" for i in range(1, 5)]
    + ["CN_A_KNOW", "CN_A_OK", "CN_A_SEL", "CN_B_KNOW", "CN_B_OK", "CN_B_SEL", "CN_PREF"]
    + [f"D{i}" for i in range(1, 10)]
    + [f"E{i}" for i in range(1, 8)]
    + ["EV_A1", "EV_A2", "EV_A3", "EV_B1", "EV_B2", "EV_B3", "EV_PREF", "EV_WHY"]
    + [f"F{i}" for i in range(1, 11)]
    + ["FL_PREF", "K_TOP"]
    + [f"N{i}" for i in range(1, 5)]
    + [f"O{i}" for i in range(1, 6)]
    + [f"PRE{i}" for i in range(1, 10)]
    + ["RG_A1", "RG_A2", "RG_B1", "RG_B2", "SCN_CHECK"]
    + [f"SEQ{i}" for i in range(1, 6)]
    + [f"T{i}" for i in range(1, 5)]
)

FULL_ITEM_COLS = _full_item_cols()


def score(raw, cb, events=None, key=None, check=True):
    global LIKERT_COLS
    if check:
        validate(raw, cb, key)
    df = pd.DataFrame({"rid": raw["rid"].astype(str)})
    for col in raw.columns:
        if col not in cb.index:
            if col not in ("rid",):
                df[col] = raw[col]
            continue
        t, opts = cb.at[col, "type"], cb.at[col, "options_list"]
        if t in ("likert7", "trust7", "seq7"):
            df[col] = pd.to_numeric(raw[col], errors="coerce")
        elif col == "FL_PREF":
            df[col] = [to_index(v, opts) if str(v).strip() in opts else (_num(v) + 3 if _num(v) is not None else np.nan)
                       for v in raw[col]]
        elif t in ("single", "consent"):
            df[col] = [to_index(v, opts) for v in raw[col]]
        elif t == "kano":
            df[col] = [to_index(v, opts) - 1 if not pd.isna(to_index(v, opts)) else np.nan for v in raw[col]]
        elif t == "multi":
            df[col] = raw[col]
        else:
            df[col] = raw[col]
    LIKERT_COLS = {i for i in cb.index if cb.at[i, "type"] in ("likert7", "trust7") and i != "ATT1"}
    if "completed_at" in df:
        df = df.sort_values("completed_at", kind="stable").reset_index(drop=True)
    if events is not None and not events.empty:
        dv = derive_events(events)
        on = ["rid", "attempt_id"] if ("attempt_id" in dv and "attempt_id" in df) else ["rid"]
        if on == ["rid"] and "attempt_id" in dv:
            dv = dv.sort_values("first_ts").drop_duplicates("rid", keep="first")
        for c in on:
            dv[c] = dv[c].astype(str)
            df[c] = df[c].astype(str)
        df = df.merge(dv, on=on, how="left", suffixes=("", "_ev"))
        if "cb_ev" in df:
            df["cb"] = df["cb"].fillna(df["cb_ev"])
    for c in EVENT_COLS:
        if c not in df:
            df[c] = np.nan
    for c in FULL_ITEM_COLS:  # 짧은 판에서 빠진 문항
        if c not in df:
            df[c] = np.nan
    df = df.copy()
    m = lambda cols: df[[c for c in cols if c in df]].mean(axis=1)  # noqa: E731
    df["umux"] = ((df["A1"] - 1) + (df["A2"] - 1)) * 100 / 12
    df["ev_a"], df["ev_b"] = m(["EV_A1", "EV_A2", "EV_A3"]), m(["EV_B1", "EV_B2", "EV_B3"])
    df["rg_a"], df["rg_b"] = m(["RG_A1", "RG_A2"]), m(["RG_B1", "RG_B2"])
    df["cn_a_ok"], df["cn_b_ok"] = df.get("CN_A_OK"), df.get("CN_B_OK")
    for side in ("A", "B"):
        df[f"cn_{side.lower()}_n"] = [sum(s in SERVICES for s in split_multi(v)) for v in df[f"CN_{side}_SEL"]]
    df["trust"] = m(["C1", "C2", "C3"])
    df["bi"] = m(["F4", "F5", "F6"])
    df["iuipc"] = m(["T1", "T2", "T3", "T4"])
    df["fair"] = m(["E1", "E3", "E4"])
    df["host"] = df["PRE6"].map({1: 1, 2: 1, 3: 0, 4: 0})
    df["fl"] = df["FL_PREF"] - 3
    cbn = pd.to_numeric(df["cb"], errors="coerce") if "cb" in df else pd.Series(np.nan, index=df.index)
    df["ev_a_first"] = cbn.isin([1, 2]).astype(float).where(cbn.notna())
    df["cn_a_first"] = cbn.isin([1, 3]).astype(float).where(cbn.notna())
    rgf = df["rg_first"]
    df["rg_a_first"] = (rgf == "A").astype(float).where(rgf.notna())
    return df


# --------------------------------------------------------------------------- 분석
def confirmatory(df, boot=True, h1_ref=UMUX_BENCH):
    out = {}
    u = df["umux"].dropna().to_numpy()
    t = stats.ttest_1samp(u, h1_ref, alternative="greater")
    wl = stats.wilcoxon(u - h1_ref, zero_method="pratt", alternative="greater") if np.any(u != h1_ref) else None
    p_w = float(wl.pvalue) if wl else 1.0
    # 사전 규칙: t 검정이 모의 점검에서 조금 후하게 나와(약 .064) 두 p 중 큰 값을 H1의 p로 쓴다
    out["H1"] = dict(n=len(u), mean=u.mean(), sd=u.std(ddof=1), median=np.median(u),
                     p=max(float(t.pvalue), p_w), p_t=float(t.pvalue), p_wilcoxon=p_w, d=(u.mean() - h1_ref) / u.std(ddof=1),
                     ci=boot_ci(u) if boot else (np.nan, np.nan), grade=grade(u.mean()))
    out["H2"] = paired_test(df["ev_a"], df["ev_b"], boot=boot)
    out["H3"] = paired_test(df["cn_a_n"], df["cn_b_n"], boot=boot)
    out["H4"] = spearman(df["objective_match"], df["B1"], boot=boot)
    ps = [out[h]["p"] for h in ("H1", "H2", "H3", "H4")]
    ok = [not np.isnan(p) for p in ps]
    adj = np.full(4, np.nan)
    if any(ok):
        adj[np.array(ok)] = multipletests(np.array(ps)[np.array(ok)], method="holm")[1]
    for h, a in zip(("H1", "H2", "H3", "H4"), adj):
        out[h]["p_holm"] = a
    return out


def order_checks(df):
    """두 카드를 본 순서가 차이를 바꿨는지 (Mann-Whitney, 참고용)."""
    res = {}
    for name, a, b, flag in (("EV", "ev_a", "ev_b", "ev_a_first"), ("CN", "cn_a_n", "cn_b_n", "cn_a_first")):
        d = df[b] - df[a]
        f = df[flag]
        if f.notna().sum() < 4:
            continue
        r = mann_whitney(d[f == 1], d[f == 0])
        r["mean_diff_a_first"], r["mean_diff_b_first"] = d[f == 1].mean(), d[f == 0].mean()
        res[name] = r
    return res


def first_card(df):
    """민감도 분석(사전 등록): 처음 본 카드 점수만 써서 사람 사이 비교. 순서·익숙함의 영향이 없는 대신 검정력은 낮다."""
    res = {}
    for name, a, b, flag in (("EV", "ev_a", "ev_b", "ev_a_first"), ("CN", "cn_a_n", "cn_b_n", "cn_a_first"),
                             ("RG", "rg_a", "rg_b", "rg_a_first")):
        f = df[flag]
        if f.notna().sum() < 6:
            continue
        r = mann_whitney(df.loc[f == 0, b], df.loc[f == 1, a])  # B 를 먼저 본 사람의 B vs A 를 먼저 본 사람의 A
        r.update(mean_b=df.loc[f == 0, b].mean(), mean_a=df.loc[f == 1, a].mean())
        res[name] = r
    return res


def preference(df, col, a_val=1, b_val=3):
    v = df[col].dropna()
    ka, kb, kt = int((v == a_val).sum()), int((v == b_val).sum()), int((v == 2).sum())
    p = stats.binomtest(kb, ka + kb, 0.5).pvalue if ka + kb else np.nan
    return dict(A=ka, same=kt, B=kb, p=float(p), B_share=kb / (ka + kb) if ka + kb else np.nan,
                ci=wilson(kb, ka + kb))


def exploratory(df, boot=True):
    E = []

    def add(xid, label, kind, res):
        res = dict(res)
        res.update(id=xid, label=label, kind=kind)
        E.append(res)

    add("X1", "주최 경험 있음 vs 없음: 다시 쓸 마음(F4~F6)", "MW", mann_whitney(df.loc[df.host == 1, "bi"], df.loc[df.host == 0, "bi"]))
    add("X2a", "개인정보 걱정(IUIPC) ↔ 실제 연결 수", "rho", spearman(df["iuipc"], df["services_connected"], boot))
    shown = df["proactive_shown"] == 1
    add("X2b", "개인정보 걱정(IUIPC) ↔ 선제 제안 도움(D6), 제안을 본 사람만", "rho",
        spearman(df.loc[shown, "iuipc"], df.loc[shown, "D6"], boot))
    acc = df["proactive_accepted"]
    add("X2c", "선제 제안 받아들임 vs 넘김: 개인정보 걱정(IUIPC)", "MW",
        mann_whitney(df.loc[shown & (acc == 1), "iuipc"], df.loc[shown & (acc == 0), "iuipc"]))
    add("X3", "근거 열어 본 횟수 ↔ 신뢰(C1~C3)", "rho", spearman(df["evidence_opened"], df["trust"], boot))
    add("X4a", "네이버 지도 사용 빈도 ↔ 실제 연결 수", "rho", spearman(df["PRE3"], df["services_connected"], boot))
    add("X4b", "네이버 지도 사용 빈도 ↔ 다시 쓸 마음", "rho", spearman(df["PRE3"], df["bi"], boot))
    add("X5", "카카오톡 대비 사용 의향(F7) ↔ AI 사용 빈도", "rho", spearman(df["F7"], df["PRE8"], boot))
    add("X6", "내 첫 선택 = 최종 장소 여부: 공정성·만족(E1,E3,E4). 투표 대본(갈림/몰림)으로 생김", "MW",
        mann_whitney(df.loc[df["own_first_is_final"] == 1, "fair"], df.loc[df["own_first_is_final"] == 0, "fair"]))
    add("X11", "조율 번거로움(E7) ↔ 다시 쓸 마음", "rho", spearman(df["E7"], df["bi"], boot))
    add("X12", "초대받는 입장(F9) vs 주최자(F8) 다시 쓸 마음", "paired", paired_test(df["F8"], df["F9"], boot))
    add("X13", "지역 안내 B vs A (RG)", "paired", paired_test(df["rg_a"], df["rg_b"], boot))
    fl = df["fl"].dropna()
    kb, ka = int((fl > 0).sum()), int((fl < 0).sum())
    add("X14", "메뉴 먼저(B) vs 가게 바로(A) 선호", "sign",
        dict(n=len(fl), B=kb, A=ka, same=int((fl == 0).sum()), p=float(stats.binomtest(kb, ka + kb).pvalue) if ka + kb else np.nan,
             B_share=kb / (ka + kb) if ka + kb else np.nan))
    # X7 단계별 쉬움, X10 친밀도별 공개: Friedman
    for xid, cols, label in (("X7", SEQ_COLS, "단계별 쉬움(SEQ1~5) 차이"),
                             ("X10", ["D7", "D8", "D9"], "친밀도별 조건 공개 수용(D7~D9) 차이")):
        sub = df[cols].dropna()
        if len(sub) >= 5:
            fr = stats.friedmanchisquare(*[sub[c] for c in cols])
            W = fr.statistic / (len(sub) * (len(cols) - 1))
            add(xid, label, "friedman", dict(n=len(sub), chi2=fr.statistic, p=float(fr.pvalue), W=W,
                                            medians={c: float(sub[c].median()) for c in cols}))
    ps = np.array([e["p"] for e in E], float)
    ok = ~np.isnan(ps)
    adj = np.full(len(ps), np.nan)
    if ok.any():
        adj[ok] = multipletests(ps[ok], method="fdr_bh")[1]
    for e, a in zip(E, adj):
        e["q_bh"] = a
    return E


def pairwise_friedman(df, cols):
    rows = []
    for i in range(len(cols)):
        for j in range(i + 1, len(cols)):
            r = paired_test(df[cols[i]], df[cols[j]], boot=False)
            rows.append(dict(pair=f"{cols[i]}→{cols[j]}", mean_diff=r["mean_diff"], r_rb=r["r_rb"], p=r["p"]))
    if rows:
        adj = multipletests([r["p"] for r in rows], method="holm")[1]
        for r, a in zip(rows, adj):
            r["p_holm"] = a
    return rows


def kano(df, cb, seed=1):
    feats = sorted({i[1:-1] for i in cb.index if cb.at[i, "type"] == "kano"}, key=int)
    names = {i[1:-1]: (cb.at[i, "short"] if "short" in cb and cb.at[i, "short"] else SHORT_K.get(i[1:-1], i))
             for i in cb.index if cb.at[i, "type"] == "kano"}
    rows = []
    for f in feats:
        fc, dc = f"K{f}f", f"K{f}d"
        if fc not in df or dc not in df:
            continue
        pair = df[[fc, dc]].dropna().astype(int)
        cats = np.array([KANO_TABLE[a][b] for a, b in zip(pair[fc], pair[dc])])
        cnt = {k: int((cats == k).sum()) for k in "AOMIRQ"}

        def bw(c):
            den = sum((c == k).sum() for k in "AOMI")
            if den == 0:
                return (np.nan, np.nan)
            return (((c == "A").sum() + (c == "O").sum()) / den, -((c == "O").sum() + (c == "M").sum()) / den)

        better, worse = bw(cats)
        rng = np.random.default_rng(seed)
        bs = np.array([bw(cats[rng.integers(0, len(cats), len(cats))]) for _ in range(2000)]) if len(cats) else np.empty((0, 2))
        valid = sum(cnt[k] for k in "AOMI")
        top = max("AOMI", key=lambda k: cnt[k]) if valid else ""
        second = sorted("AOMI", key=lambda k: -cnt[k])[1] if valid else ""
        rows.append(dict(feature=f, name=names[f], n=len(cats), **cnt, better=better, worse=worse,
                         better_ci=tuple(np.nanpercentile(bs[:, 0], [2.5, 97.5])) if len(bs) else (np.nan,) * 2,
                         worse_ci=tuple(np.nanpercentile(bs[:, 1], [2.5, 97.5])) if len(bs) else (np.nan,) * 2,
                         top=top, top_share=cnt[top] / valid if valid else np.nan,
                         clear=bool(valid and cnt[top] - cnt[second] >= 0.1 * valid)))
    return rows


def noticing(df, cb, key):
    rows = []
    for item in ("N1", "N4"):
        if item in key and item in df:
            opts = cb.at[item, "options_list"]
            ans = opts.index(key[item]) + 1  # validate() 가 선택지에 있는지 이미 확인
            v = df[item].dropna()
            k = int((v == ans).sum())
            rows.append(dict(item=item, what=cb.at[item, "ko"], k=k, n=len(v), p=k / len(v) if len(v) else np.nan, ci=wilson(k, len(v))))
    if "N2" in df and "N2" in cb.index:
        opts = cb.at["N2", "options_list"]
        for o in opts[:-1]:
            v = df["N2"].dropna()
            k = sum(o in split_multi(x) for x in v)
            rows.append(dict(item="N2", what=f"근거에서 '{o}'를 봤다고 답함", k=k, n=len(v), p=k / len(v) if len(v) else np.nan, ci=wilson(k, len(v))))
    if "N3" in df and df["visible_conditions"].notna().any():
        accs = []
        for said, truth in zip(df["N3"], df["visible_conditions"]):
            if pd.isna(said) or not isinstance(truth, str):
                continue
            said_l = split_multi(said)
            if "잘 모르겠다" in said_l:  # 모른다고 답하면 맞힌 것으로 치지 않는다
                accs.append(0.0)
                continue
            s, t = set(said_l), set(split_multi(truth))
            accs.append(1.0 if not s and not t else len(s & t) / len(s | t))
        if accs:
            k = sum(a == 1 for a in accs)
            rows.append(dict(item="N3", what="친구에게 보인 내 조건을 정확히 맞힘 (완전 일치)", k=k, n=len(accs), p=k / len(accs),
                             ci=wilson(k, len(accs)), mean_jaccard=float(np.mean(accs))))
    return rows


def descriptives(df, cb):
    rows = []
    for i in cb.index:
        if cb.at[i, "type"] not in ("likert7", "trust7", "seq7") or i not in df or i == "ATT1":
            continue
        v = df[i].dropna()
        if len(v) == 0:
            continue
        rows.append(dict(id=i, ko=cb.at[i, "ko"], n=len(v), median=v.median(), q1=v.quantile(.25), q3=v.quantile(.75),
                         mean=v.mean(), sd=v.std(ddof=1), ci=boot_ci(v.to_numpy(), n=2000),
                         top2=(v >= 6).mean(), bottom2=(v <= 2).mean()))
    return rows


def reliability(df):
    scales = {"UMUX-LITE (A1,A2)": ["A1", "A2"], "추천 이유 A (EV_A1~3)": ["EV_A1", "EV_A2", "EV_A3"],
              "추천 이유 B (EV_B1~3)": ["EV_B1", "EV_B2", "EV_B3"], "신뢰 S-TIAS (C1~C3)": ["C1", "C2", "C3"],
              "사용 의도 (F4~F6)": ["F4", "F5", "F6"], "개인정보 걱정 IUIPC (T1~T4)": ["T1", "T2", "T3", "T4"],
              "공정·만족 (E1,E3,E4)": ["E1", "E3", "E4"]}
    rows = []
    for name, cols in scales.items():
        if all(c in df for c in cols):
            sub = df[cols]
            rows.append(dict(scale=name, k=len(cols), n=len(sub.dropna()), alpha=cronbach_alpha(sub), ci=alpha_ci(sub)))
    return rows


# --------------------------------------------------------------------------- 그림
COL = dict(s1="#257de0", s2="#f47230", s3="#00b894", text="#191919", text2="#666666", grid="#e6e6e6",
           neg2="#c63536", neg1="#ef9a9a", mid="#d9d9d9", pos1="#9dc8f7", pos2="#1b64be")


def setup_mpl():
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib import font_manager
    for path in ("/usr/share/fonts/truetype/nanum/NanumGothic.ttf", "/usr/share/fonts/truetype/nanum/NanumBarunGothic.ttf"):
        if os.path.exists(path):
            font_manager.fontManager.addfont(path)
            plt.rcParams["font.family"] = font_manager.FontProperties(fname=path).get_name()
            break
    plt.rcParams.update({"axes.unicode_minus": False, "axes.edgecolor": COL["grid"], "axes.labelcolor": COL["text2"],
                         "xtick.color": COL["text2"], "ytick.color": COL["text2"], "axes.spines.top": False,
                         "axes.spines.right": False, "font.size": 10, "figure.dpi": 150})
    return plt


def stamp(fig, simulated):
    if simulated:
        fig.text(0.99, 0.01, "가짜 데이터로 만든 예시 그림", ha="right", va="bottom", fontsize=8, color=COL["neg2"])


def fig_paired(plt, df, pairs, path, simulated):
    fig, axes = plt.subplots(1, len(pairs), figsize=(3.3 * len(pairs), 3.6))
    axes = np.atleast_1d(axes)
    rng = np.random.default_rng(0)
    for ax, (title, a, b, ylab) in zip(axes, pairs):
        sub = df[[a, b]].dropna()
        jit = rng.uniform(-0.06, 0.06, len(sub))
        for (_, r), j in zip(sub.iterrows(), jit):
            c = COL["s1"] if r[b] > r[a] else (COL["s2"] if r[b] < r[a] else COL["text2"])
            ax.plot([0 + j, 1 + j], [r[a], r[b]], color=c, lw=1, alpha=0.45)
        ax.scatter(np.zeros(len(sub)) + jit, sub[a], s=14, color=COL["text2"], zorder=3, edgecolor="white", lw=0.6)
        ax.scatter(np.ones(len(sub)) + jit, sub[b], s=14, color=COL["text2"], zorder=3, edgecolor="white", lw=0.6)
        ax.plot([0, 1], [sub[a].mean(), sub[b].mean()], color=COL["text"], lw=2.5, marker="o", ms=7, zorder=4)
        ax.set_xticks([0, 1], ["A 지금", "B 개선안"])
        ax.set_xlim(-0.4, 1.4)
        ax.set_title(title, fontsize=10, color=COL["text"])
        ax.set_ylabel(ylab)
        ax.grid(axis="y", color=COL["grid"], lw=0.6)
    fig.text(0.01, 0.01, "선: 응답자 한 명(파랑 B가 높음, 주황 A가 높음, 회색 같음). 굵은 선: 평균", fontsize=7.5, color=COL["text2"])
    stamp(fig, simulated)
    fig.tight_layout(rect=(0, 0.04, 1, 1))
    fig.savefig(path)
    plt.close(fig)


def fig_likert(plt, df, cb, items, path, simulated):
    items = [i for i in items if i in df and i in cb.index and df[i].notna().any()]  # 짧은 판에서 빠진 문항은 뺀다
    labels = [f"{i}  {cb.at[i, 'ko'][:30]}{'…' if len(cb.at[i, 'ko']) > 30 else ''}" for i in items]
    shares = []
    for i in items:
        v = df[i].dropna()
        n = len(v)
        shares.append([((v <= 2).sum()) / n, ((v == 3)).sum() / n, (v == 4).sum() / n, ((v == 5)).sum() / n, (v >= 6).sum() / n])
    shares = np.array(shares)
    fig, ax = plt.subplots(figsize=(9, 0.42 * len(items) + 1.3))
    y = np.arange(len(items))[::-1]
    left = -(shares[:, 0] + shares[:, 1] + shares[:, 2] / 2)
    cols = [COL["neg2"], COL["neg1"], COL["mid"], COL["pos1"], COL["pos2"]]
    names = ["1~2", "3", "4", "5", "6~7"]
    for k in range(5):
        ax.barh(y, shares[:, k], left=left, color=cols[k], height=0.62, edgecolor="white", lw=1.5, label=names[k])
        left = left + shares[:, k]
    for yy, s in zip(y, shares):
        ax.text(1.02, yy, f"6~7: {s[4]*100:.0f}%", va="center", fontsize=8, color=COL["text2"])
    ax.axvline(0, color=COL["text2"], lw=0.8)
    ax.set_yticks(y, labels, fontsize=8.5)
    ax.set_xlim(-1, 1.18)
    ax.set_xticks([-1, -.5, 0, .5, 1], ["100%", "50%", "0", "50%", "100%"])
    ax.legend(ncol=5, loc="lower center", bbox_to_anchor=(0.45, 1.0), frameon=False, fontsize=8)
    ax.spines["left"].set_visible(False)
    stamp(fig, simulated)
    fig.tight_layout(rect=(0, 0.035, 1, 1))
    fig.savefig(path)
    plt.close(fig)


def fig_seq(plt, df, path, simulated):
    cols = SEQ_COLS
    names = ["연결·내 조건", "친구 조건 확인", "만날 지역", "식당·투표", "예약"]
    fig, ax = plt.subplots(figsize=(6.8, 3.4))
    rng = np.random.default_rng(1)
    for k, c in enumerate(cols):
        v = df[c].dropna()
        ax.scatter(k + rng.uniform(-0.12, 0.12, len(v)), v + rng.uniform(-0.12, 0.12, len(v)), s=12, color=COL["s1"], alpha=0.5,
                   edgecolor="white", lw=0.5)
        lo, hi = boot_ci(v.to_numpy(), n=2000)
        ax.errorbar(k, v.mean(), yerr=[[v.mean() - lo], [hi - v.mean()]], color=COL["text"], marker="o", ms=7, capsize=4, lw=2)
        ax.text(k + 0.2, v.mean(), f"{v.mean():.1f}", va="center", fontsize=9, color=COL["text"])
    ax.set_xticks(range(len(cols)), names, fontsize=8.5)
    ax.set_ylim(0.5, 7.5)
    ax.set_ylabel("쉬움 (1 매우 어려움 ~ 7 매우 쉬움)")
    ax.grid(axis="y", color=COL["grid"], lw=0.6)
    ax.set_title("단계별 쉬움: 점은 응답자, 검은 점과 막대는 평균과 95% CI", fontsize=10, color=COL["text"])
    stamp(fig, simulated)
    fig.tight_layout(rect=(0, 0.035, 1, 1))
    fig.savefig(path)
    plt.close(fig)


def fig_kano(plt, rows, path, simulated):
    fig, ax = plt.subplots(figsize=(6.4, 5.4))
    for r in rows:
        x = -r["worse"]
        ax.errorbar(x, r["better"], xerr=[[x + r["worse_ci"][1]], [-r["worse_ci"][0] - x]],
                    yerr=[[r["better"] - r["better_ci"][0]], [r["better_ci"][1] - r["better"]]], fmt="o", color=COL["s1"],
                    ecolor="#9dc8f7", ms=7, capsize=2, lw=1)
        ax.annotate(f"K{r['feature']}", (-r["worse"], r["better"]), xytext=(6, 5), textcoords="offset points",
                    fontsize=9, color=COL["text"], fontweight="bold")
    ax.axhline(0.5, color=COL["text2"], lw=0.7, ls="--")
    ax.axvline(0.5, color=COL["text2"], lw=0.7, ls="--")
    for (x, y, t) in ((0.02, 0.97, "매력"), (0.98, 0.97, "일원(많을수록 좋음)"), (0.98, 0.03, "당연"), (0.02, 0.03, "무관심")):
        ax.text(x, y, t, transform=ax.transAxes, ha="left" if x < .5 else "right", va="top" if y > .5 else "bottom", fontsize=9, color=COL["text2"])
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.set_xlabel("없을 때 불만 |Worse|")
    ax.set_ylabel("있을 때 만족 Better")
    ax.set_title("기능별 Kano 계수 (막대: 부트스트랩 95% CI, 30명이라 넓다)", fontsize=10, color=COL["text"])
    parts = [f"K{r['feature']} {r['name']}" for r in rows]
    names = "   ".join(parts[:4]) + "\n" + "   ".join(parts[4:])
    fig.text(0.01, 0.035, names, fontsize=7.5, color=COL["text2"], va="bottom")
    stamp(fig, simulated)
    fig.tight_layout(rect=(0, 0.1, 1, 1))
    fig.savefig(path)
    plt.close(fig)


def fig_corr(plt, df, path, simulated):
    cols = {"umux": "쓰기 쉬움", "trust": "신뢰", "bi": "사용 의도", "iuipc": "개인정보 걱정", "B1": "체감 적합",
            "objective_match": "실제 조건 일치", "services_connected": "실제 연결 수", "evidence_opened": "근거 열람",
            "E7": "조율 번거로움", "PRE3": "네이버 사용"}
    cols = {k: v for k, v in cols.items() if k in df and df[k].notna().sum() > 5}
    m = df[list(cols)].astype(float).corr(method="spearman")
    fig, ax = plt.subplots(figsize=(6.8, 5.6))
    from matplotlib.colors import LinearSegmentedColormap
    cmap = LinearSegmentedColormap.from_list("div", [COL["neg2"], "#efefef", COL["pos2"]])
    ax.imshow(m.values, cmap=cmap, vmin=-1, vmax=1)
    n = len(cols)
    for i in range(n):
        for j in range(n):
            ax.text(j, i, f"{m.values[i, j]:.2f}", ha="center", va="center", fontsize=7.5,
                    color="white" if abs(m.values[i, j]) > 0.6 else COL["text"])
    ax.set_xticks(range(n), list(cols.values()), rotation=45, ha="right", fontsize=8)
    ax.set_yticks(range(n), list(cols.values()), fontsize=8)
    ax.set_title("Spearman 상관 (탐색용, 보정 전 값. |ρ|<0.5는 30명에서 불안정)", fontsize=9.5, color=COL["text"])
    for s in ax.spines.values():
        s.set_visible(False)
    stamp(fig, simulated)
    fig.tight_layout(rect=(0, 0.035, 1, 1))
    fig.savefig(path)
    plt.close(fig)


# --------------------------------------------------------------------------- 보고서
def f(x, d=2):
    if x is None or (isinstance(x, float) and np.isnan(x)):
        return "–"
    return f"{x:.{d}f}"


def fp(p):
    if p is None or np.isnan(p):
        return "–"
    return "<.001" if p < .001 else f"{p:.3f}"


def fci(ci, d=2):
    return f"[{f(ci[0], d)}, {f(ci[1], d)}]"


def write_report(out, df, n_raw, excl, C, orders, fc, prefs, X, pw, K, N, desc, rel, simulated):
    L = []
    a = L.append
    h = C
    sig = [k for k in ("H1", "H2", "H3", "H4") if h[k]["p_holm"] < .05]
    a("# 설문 분석 결과" + (" (가짜 데이터 예시)" if simulated else ""))
    a("")
    a(f"**한 줄 결론:** 분석 대상 {len(df)}명(받은 응답 {n_raw}명). 확증 가설 4개 중 Holm 보정 후 유의한 것은 "
      f"{', '.join(sig) if sig else '없음'}. UMUX-LITE 평균 {f(h['H1']['mean'],1)}점(등급 {h['H1']['grade']}), "
      f"추천 이유 카드 B−A 평균 차 {f(h['H2']['mean_diff'])}점, 연결 서비스 수 B−A {f(h['H3']['mean_diff'])}개, "
      f"실제 조건 일치와 체감 적합의 ρ={f(h['H4']['rho'])}.")
    if simulated:
        a("")
        a("> **주의:** 이 보고서는 `analysis.py --simulate`로 만든 가짜 데이터의 결과다. 효과 크기를 미리 넣어 만든 데이터이므로 숫자 자체는 의미가 없고, 스크립트가 끝까지 돌아가고 표가 어떻게 나오는지 보여 주는 용도다.")
    a("")
    a("**출처:** 응답 `responses.csv`, 기록 `events.csv`, 문항 `CODEBOOK.csv`, 방법 `ANALYSIS-PLAN.md`.")
    a("")
    a("## 1. 제외")
    a("")
    a("| 기준 | 제외 수 |")
    a("|---|---|")
    for why, k in excl:
        a(f"| {why} | {k} |")
    a(f"| **분석 대상** | **{len(df)}** |")
    a("")
    a("## 2. 확증 가설 (Holm 보정, 유의수준 .05)")
    a("")
    a("| 가설 | 측정 | 결과 | 효과 크기 [95% CI] | p | p(Holm) |")
    a("|---|---|---|---|---|---|")
    H1 = h["H1"]
    a(f"| H1 UMUX-LITE > 68 | A1·A2 → 0~100 | 평균 {f(H1['mean'],1)} (SD {f(H1['sd'],1)}), 중앙값 {f(H1['median'],1)}, 등급 {H1['grade']} | "
      f"평균 95% CI {fci(H1['ci'],1)}, d={f(H1['d'])} | {fp(H1['p'])} (t {fp(H1['p_t'])}, Wilcoxon {fp(H1['p_wilcoxon'])} 중 큰 값) | {fp(H1['p_holm'])} |")
    for k, label, meas, unit in (("H2", "H2 추천 이유 B > A", "EV 3문항 평균(1~7)", "점"), ("H3", "H3 연결 화면 B > A", "연결하겠다는 서비스 수(0~6)", "개")):
        r = h[k]
        a(f"| {label} | {meas} | A {f(r['mean_a'])} → B {f(r['mean_b'])} (B 높음 {r['n_up']}, 같음 {r['n_tie']}, A 높음 {r['n_down']}) | "
          f"평균 차 {f(r['mean_diff'])}{unit} {fci(r.get('ci',(np.nan,np.nan)))}, HL {f(r['hl'])}{unit}, r_rb={f(r['r_rb'])} {fci(r.get('r_ci',(np.nan,np.nan)))}, dz={f(r['dz'])} | {fp(r['p'])} | {fp(r['p_holm'])} |")
    H4 = h["H4"]
    a(f"| H4 실제 일치 ↔ 체감 적합 | 로그 objective_match ↔ B1 | n={H4['n']} | ρ={f(H4['rho'])} {fci(H4.get('ci',(np.nan,np.nan)))}, τ-b={f(H4['tau'])} | {fp(H4['p'])} | {fp(H4['p_holm'])} |")
    a("")
    a("**읽는 법:** HL은 차이의 Hodges–Lehmann 중앙 추정(순위 검정과 짝을 이루는 크기). r_rb는 짝 순위양분상관(−1~1, 0 차이 포함, "
      "0.1 작음·0.3 중간·0.5 큼 정도로 읽는다). dz는 차이의 평균을 차이의 표준편차로 나눈 값. "
      "비교 카드는 시연 전에 보여 줘 '방금 써 본 화면'이라는 익숙함은 줄였지만, 같은 사람이 A와 B를 나란히 보므로 차이가 커 보일 수 있다. "
      "아래 '처음 본 카드만' 결과와 방향이 같을 때만 차이를 믿는다. H1의 기준 68은 SUS 평균이라 이 서비스에 대한 기대보다 낮을 수 있어, p보다 평균의 95% CI를 먼저 읽는다. "
      "확증 4개를 Holm으로 묶은 실제 검정력은 각 약 .73~.86이다(ANALYSIS-PLAN §5).")
    a("")
    a("### 순서 효과 점검 (참고)")
    a("")
    a("| 비교 | A 먼저 본 사람의 평균 차 | B 먼저 본 사람의 평균 차 | Mann-Whitney p |")
    a("|---|---|---|---|")
    for k, r in orders.items():
        a(f"| {k} | {f(r['mean_diff_a_first'])} | {f(r['mean_diff_b_first'])} | {fp(r['p'])} |")
    a("")
    a("### 처음 본 카드만 비교 (사전 등록 민감도 분석)")
    a("")
    a("| 비교 | 처음 A를 본 사람의 A | 처음 B를 본 사람의 B | n (A먼저/B먼저) | r_rb | Mann-Whitney p |")
    a("|---|---|---|---|---|---|")
    for k, r in fc.items():
        a(f"| {k} | {f(r['mean_a'])} | {f(r['mean_b'])} | {r['n2']}/{r['n1']} | {f(r['r_rb'])} | {fp(r['p'])} |")
    a("")
    a("사람 사이 비교라 15:15일 때 d≈1.06 정도의 큰 차이만 잡힌다. 방향 확인용이다.")
    a("")
    a("### 선호 한 문항")
    a("")
    a("| 문항 | A | 비슷 | B | B 비율(같음 제외) [95% CI] | 부호 검정 p |")
    a("|---|---|---|---|---|---|")
    for k, r in prefs.items():
        a(f"| {k} | {r['A']} | {r['same']} | {r['B']} | {f(r['B_share']*100 if not np.isnan(r['B_share']) else np.nan,0)}% "
          f"[{f(r['ci'][0]*100,0)}, {f(r['ci'][1]*100,0)}] | {fp(r['p'])} |")
    a("")
    a("## 3. 탐색 (BH 보정 q. 가설을 만드는 단서로만)")
    a("")
    a("| ID | 내용 | n | 결과 | p | q(BH) |")
    a("|---|---|---|---|---|---|")
    for e in X:
        if e["kind"] == "rho":
            res = f"ρ={f(e['rho'])} {fci(e.get('ci',(np.nan,np.nan)))}"
            n = e["n"]
        elif e["kind"] == "MW":
            res = f"중앙값 {f(e.get('med1'))} vs {f(e.get('med2'))}, r_rb={f(e['r_rb'])} (n {e['n1']}/{e['n2']})"
            n = e["n1"] + e["n2"]
        elif e["kind"] == "paired":
            res = f"{f(e['mean_a'])} → {f(e['mean_b'])}, 차 {f(e['mean_diff'])} {fci(e.get('ci',(np.nan,np.nan)))}, r_rb={f(e['r_rb'])}"
            n = e["n"]
        elif e["kind"] == "sign":
            res = f"B {e['B']}, 같음 {e['same']}, A {e['A']}"
            n = e["n"]
        else:
            res = f"χ²={f(e['chi2'])}, Kendall W={f(e['W'])}, 중앙값 " + ", ".join(f"{k} {v:g}" for k, v in e["medians"].items())
            n = e["n"]
        a(f"| {e['id']} | {e['label']} | {n} | {res} | {fp(e['p'])} | {fp(e['q_bh'])} |")
    a("")
    if pw:
        a("단계별 쉬움 짝 비교 (Holm):")
        a("")
        a("| 짝 | 평균 차 | r_rb | p(Holm) |")
        a("|---|---|---|---|")
        for r in pw:
            a(f"| {r['pair']} | {f(r['mean_diff'])} | {f(r['r_rb'])} | {fp(r['p_holm'])} |")
        a("")
    a("## 4. Kano (기능별 유형 분포)")
    a("")
    a("| 기능 | n | 매력 A | 일원 O | 당연 M | 무관심 I | 역방향 R | 모순 Q | 가장 많은 유형 (뚜렷함) | Better [CI] | Worse [CI] |")
    a("|---|---|---|---|---|---|---|---|---|---|---|")
    for r in K:
        a(f"| K{r['feature']} {r['name']} | {r['n']} | {r['A']} | {r['O']} | {r['M']} | {r['I']} | {r['R']} | {r['Q']} | "
          f"{KANO_NAMES.get(r['top'], '')} {f(r['top_share']*100,0)}% ({'뚜렷' if r['clear'] else '갈림'}) | {f(r['better'])} {fci(r['better_ci'])} | {f(r['worse'])} {fci(r['worse_ci'])} |")
    a("")
    a("'뚜렷'은 가장 많은 유형이 두 번째보다 응답 10%p 이상 많은 경우. 30명에서는 유형을 하나로 확정하지 않고 분포로 보고한다(ANALYSIS-PLAN §6).")
    a("")
    a("## 5. 화면에서 알아챈 것 (목표 80%)")
    a("")
    a("30명에서 비율의 Wilson 구간은 비대칭이다. 예: 24/30(80%)이면 63~90%로, 아래로 17%p·위로 10%p 넓다.")
    a("")
    a("| 문항 | 내용 | 맞힘 | 비율 [Wilson 95% CI] |")
    a("|---|---|---|---|")
    for r in N:
        extra = f", 평균 Jaccard {f(r['mean_jaccard'])}" if "mean_jaccard" in r else ""
        a(f"| {r['item']} | {r['what']} | {r['k']}/{r['n']} | {f(r['p']*100,0)}% [{f(r['ci'][0]*100,0)}, {f(r['ci'][1]*100,0)}]{extra} |")
    a("")
    a("## 6. 척도 신뢰도 (참고)")
    a("")
    a("| 척도 | 문항 수 | n | α [부트스트랩 95% CI] |")
    a("|---|---|---|---|")
    for r in rel:
        a(f"| {r['scale']} | {r['k']} | {r['n']} | {f(r['alpha'])} {fci(r['ci'])} |")
    a("")
    a("2문항(UMUX-LITE)은 상관에 Spearman-Brown 공식을 적용한 값. 번역 척도라 원 척도의 α와 직접 비교하지 않는다.")
    a("")
    a("## 7. 문항별 기술 통계")
    a("")
    a("| 문항 | n | 중앙값 [IQR] | 평균 (SD) [95% CI] | 6~7점 | 1~2점 |")
    a("|---|---|---|---|---|---|")
    for r in desc:
        a(f"| {r['id']} {r['ko'][:28]} | {r['n']} | {f(r['median'],1)} [{f(r['q1'],1)}, {f(r['q3'],1)}] | {f(r['mean'])} ({f(r['sd'])}) {fci(r['ci'])} | "
          f"{f(r['top2']*100,0)}% | {f(r['bottom2']*100,0)}% |")
    a("")
    a("## 8. 그림")
    a("")
    for fn, cap in (("fig_paired.png", "지금 화면(A)과 개선안(B) 짝 비교"), ("fig_seq.png", "단계별 쉬움"),
                    ("fig_likert.png", "주요 문항 응답 분포"), ("fig_kano.png", "Kano Better–Worse"), ("fig_corr.png", "주요 변수 상관")):
        a(f"- `{fn}`: {cap}")
    with open(os.path.join(out, "REPORT.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(L))


# --------------------------------------------------------------------------- 가짜 데이터
def simulate(n, cb, seed=7, effects=True, bad=True):
    """응답자 n명의 가짜 응답과 이벤트. effects=False 면 H2·H3·H4 의 참값이 0(귀무)."""
    rng = np.random.default_rng(seed)
    opts = lambda i: cb.at[i, "options_list"]  # noqa: E731

    def lik(mu, sd=0.9):
        return int(np.clip(np.round(mu + rng.normal(0, sd)), 1, 7))

    R, EV = [], []
    places = [f"p{i:02d}" for i in range(15)]
    for k in range(n):
        rid = f"r{k+1:02d}"
        u = rng.normal()
        cbcell = k % 4 + 1                       # EV·CN 순서 4칸
        vote = "split" if (k // 4) % 2 == 0 else "against"   # 투표 대본 2종 (DESIGN §4-3)
        fl_left = "A" if rng.random() < .5 else "B"
        rg_first = "A" if rng.random() < .5 else "B"
        row = dict(rid=rid, attempt_id=f"{rid}-1", completed_at=f"2027-01-{1 + k // 10:02d}T{10 + k % 10:02d}:00:00")
        row.update(S1="예", S2="있다", S3="동의해요", SCN_CHECK=opts("SCN_CHECK")[0])
        row["PRE1"] = opts("PRE1")[min(4, int(abs(rng.normal(0.8, 1.0))))]
        row["PRE2"] = rng.choice(opts("PRE2"), p=[.55, .4, .05])
        nav = int(np.clip(np.round(3.2 + 0.4 * u + rng.normal(0, 1)), 1, 5))
        row["PRE3"] = opts("PRE3")[nav - 1]
        row["PRE4"] = ";".join(o for o in opts("PRE4") if rng.random() < (.8 if o == "네이버 지도" else .35))
        row["PRE5"] = opts("PRE5")[rng.integers(1, 4)]
        host_opt = rng.choice(5, p=[.3, .15, .3, .2, .05])
        row["PRE6"] = opts("PRE6")[host_opt]
        row["PRE7"] = opts("PRE7")[0] + ";" + opts("PRE7")[2]
        row["PRE8"] = opts("PRE8")[int(np.clip(np.round(3.3 + rng.normal(0, 1.1)), 1, 5)) - 1]
        row["PRE9"] = "" if rng.random() < .6 else "단톡방에서 각자 가능한 곳을 말하고 투표로 정했다."
        for i in range(1, 6):
            row[f"SEQ{i}"] = lik(5.4 - (0.7 if i == 4 else 0) - (0.3 if i == 3 else 0) + 0.6 * u)
        # 알아챈 것
        row["N1"] = opts("N1")[1] if rng.random() < .78 else opts("N1")[rng.choice([0, 2, 3, 4])]
        row["N2"] = ";".join(o for o, p in zip(opts("N2")[:-1], (.85, .6, .55, .7)) if rng.random() < p) or opts("N2")[-1]
        start_vis = ["못 먹는 음식", "피하고 싶은 것", "예산"]
        hidden = [o for o in start_vis if rng.random() < .15]
        visible = [o for o in start_vis if o not in hidden]
        said = [o for o in opts("N3")[:-1] if (o in visible and rng.random() < .85) or (o not in visible and rng.random() < .1)]
        row["N3"] = ";".join(said) if said else "잘 모르겠다"
        row["N3b"] = opts("N3b")[0 if rng.random() < .75 else 1]
        row["N4"] = opts("N4")[0] if rng.random() < .75 else opts("N4")[rng.choice([1, 2, 3])]
        # 일반 평가
        row["A1"], row["A2"] = lik(5.6 + 0.9 * u, 0.8), lik(5.7 + 0.9 * u, 0.8)
        row["A3"], row["A4"] = lik(5.0 + 0.8 * u), lik(5.2 + 0.7 * u)
        match = rng.uniform(0.3, 1.0)
        zm = (match - 0.65) / 0.2
        rho_t = 0.55 if effects else 0.0
        row["B1"] = int(np.clip(np.round(5.0 + 1.1 * (rho_t * zm + math.sqrt(1 - rho_t ** 2) * rng.normal())), 1, 7))
        for c, mu in (("B2", 5.1), ("B3", 4.7), ("B4", 4.8), ("B5", 4.4), ("B6", 5.3)):
            row[c] = lik(mu + 0.7 * u)
        row["B7"] = opts("B7")[rng.choice(4, p=[.25, .25, .4, .1])]
        row["B8"] = opts("B8")[rng.choice(7, p=[.35, .15, .2, .15, .05, .08, .02])]
        tr = 4.8 + 0.8 * u
        for c in ("C1", "C2", "C3"):
            row[c] = lik(tr, 0.6)
        row["C4"] = lik(4.9 + 0.6 * u)
        priv = rng.normal()
        for c, mu in (("D1", 5.2), ("D2", 4.6), ("D3", 4.9), ("D4", 5.0), ("D5", 5.0), ("D6", 4.7 - 0.5 * priv)):
            row[c] = lik(mu + 0.6 * u)
        for c, mu in (("D7", 6.0), ("D8", 4.8), ("D9", 3.6)):
            row[c] = lik(mu - 0.5 * priv, 1.0)
        for c, mu in (("E1", 5.0), ("E2", 5.4), ("E3", 5.0), ("E4", 5.3), ("E5", 4.4), ("E6", 5.0)):
            row[c] = lik(mu + 0.6 * u)
        ev_rows_attempt = f"{rid}-1"
        hassle = lik(3.8 - 0.6 * u, 1.1)
        row["E7"] = hassle
        for c, mu in (("F1", 5.0), ("F2", 4.8), ("F3", 5.3)):
            row[c] = lik(mu + 0.7 * u)
        row["ATT1"] = 6
        bi = 4.6 + 0.6 * u - 0.25 * (hassle - 4) + 0.2 * (nav - 3)
        for c in ("F4", "F5", "F6"):
            row[c] = lik(bi, 0.6)
        row["F7"] = opts("F7")[int(np.clip(np.round(2.6 + 0.6 * u + rng.normal(0, .9)), 1, 5)) - 1]
        f8 = int(np.clip(np.round(3.5 + 0.7 * u + rng.normal(0, .7)), 1, 5))
        row["F8"] = str(f8)
        row["F9"] = str(int(np.clip(f8 - (rng.random() < .45), 1, 5)))
        row["F10"] = lik(4.6)
        # 비교 카드
        base = 4.2 + 0.6 * u
        slope = (0.55 if effects else 0.0) + rng.normal(0, 0.45 if effects else 0.0)
        a_first = cbcell in (1, 2)
        order_bump = 0.1 if effects else 0.0
        for j in (1, 2, 3):
            row[f"EV_A{j}"] = lik(base + (order_bump if not a_first else 0))
            row[f"EV_B{j}"] = lik(base + slope)
        ev_diff = np.mean([row[f"EV_B{j}"] for j in (1, 2, 3)]) - np.mean([row[f"EV_A{j}"] for j in (1, 2, 3)])
        row["EV_PREF"] = opts("EV_PREF")[2 if ev_diff > 0.3 else (0 if ev_diff < -0.3 else 1)]
        row["EV_WHY"] = ""
        pa = np.clip(rng.beta(2.5, 2.5) - 0.15 * priv, 0.02, 0.98)
        pb = np.clip(pa + (0.15 if effects else 0.0), 0, 0.99)
        selA = [s for s in SERVICES if rng.random() < pa]
        selB = [s for s in SERVICES if rng.random() < pb]
        row["CN_A_SEL"] = ";".join(selA) if selA else "연결하지 않겠다"
        row["CN_B_SEL"] = ";".join(selB) if selB else "연결하지 않겠다"
        row["CN_A_OK"], row["CN_B_OK"] = lik(4.0 + 0.5 * u), lik(4.0 + 0.5 * u + (0.7 if effects else 0))
        row["CN_A_KNOW"], row["CN_B_KNOW"] = lik(3.6), lik(3.6 + (1.2 if effects else 0))
        row["CN_PREF"] = opts("CN_PREF")[2 if rng.random() < (.7 if effects else .4) else rng.choice([0, 1])]
        rgb = 4.3 + 0.5 * u
        row["RG_A1"], row["RG_A2"] = lik(rgb), lik(rgb)
        row["RG_B1"], row["RG_B2"] = lik(rgb + (0.6 if effects else 0)), lik(rgb + (0.4 if effects else 0))
        flv = int(rng.choice(5, p=[.08, .15, .22, .3, .25])) - 2
        row["FL_PREF"] = opts("FL_PREF")[flv + 2] if k % 2 else str(flv)  # 글과 -2~2 숫자 두 형식 모두 점검
        # Kano: 기능별 유형 확률로 유형을 뽑고 그에 맞는 답 짝을 만든다
        kp = {1: [.30, .35, .20, .15], 2: [.25, .25, .30, .20], 3: [.20, .25, .35, .20], 4: [.40, .20, .10, .30],
              5: [.25, .10, .10, .55], 6: [.35, .10, .05, .50], 7: [.40, .15, .05, .40], 8: [.20, .30, .30, .20]}
        pairs = {"A": [(0, 2), (0, 3), (0, 1)], "O": [(0, 4)], "M": [(1, 4), (2, 4), (3, 4)], "I": [(2, 2), (1, 2), (2, 3), (3, 3)]}
        for fi in range(1, 9):
            cat = rng.choice(list("AOMI"), p=kp[fi])
            if rng.random() < 0.05:
                fa, da = (4, 0)  # 역방향
            else:
                fa, da = pairs[cat][rng.integers(len(pairs[cat]))]
            row[f"K{fi}f"], row[f"K{fi}d"] = opts(f"K{fi}f")[fa], opts(f"K{fi}d")[da]
        row["K_TOP"] = opts("K_TOP")[rng.choice(9, p=[.2, .2, .15, .15, .08, .07, .07, .06, .02])]
        for c, t in (("O1", "후보를 고를 때"), ("O2", "근거를 볼 때"), ("O3", ""), ("O4", "정리는 편했다"), ("O5", "사진")):
            row[c] = t
        for c in ("T1", "T2", "T3", "T4"):
            row[c] = lik(5.0 + 0.9 * priv, 0.7)
        # 이벤트
        t = 0
        evs = []

        def e(ty, **p):
            nonlocal t
            t += int(rng.integers(2000, 25000))
            evs.append(dict(rid=rid, attempt_id=ev_rows_attempt, ts=t, type=ty, payload=json.dumps(p, ensure_ascii=False)))

        e("session_start", cb=cbcell, vote=vote, fl_left=fl_left, rg_first=rg_first)
        e("scenario_viewed", ms=int(rng.integers(8000, 40000)))
        connected = [s for s in SERVICES if rng.random() < np.clip(pa + 0.1, 0, 1)]
        for s in connected:
            e("service_toggle", service=s, on=True)
        if rng.random() < .5:
            e("service_info_opened", service="페이")
        e("conditions_set", visible=start_vis)
        for o in hidden:
            e("condition_visibility_change", item=o, visible=False)
        e("friends_ready", friends=["minji", "seoyeon"])  # 이미 초대·참여한 상태로 시작
        e("friend_cond_arrived", friend="minji")
        e("friend_cond_arrived", friend="seoyeon")
        e("region_shown", region="사당", basis="환승 적음")
        cands = rng.choice(places, 5, replace=False)
        cm = {c: float(np.clip(match + rng.normal(0, 0.1), 0, 1)) for c in cands}
        cm[cands[-1]] = float(np.clip(match - 0.3, 0, 1))  # 일부러 덜 맞는 후보 1곳 (DESIGN §5)
        e("candidates_shown", candidates=[dict(id=c, match=round(cm[c], 3)) for c in cands])
        for _ in range(int(rng.poisson(1.0 + max(0.8 * u, 0)))):
            e("evidence_opened", place=str(rng.choice(cands)))
        e("photo_viewed", place=str(cands[0]))
        e("friend_change_request_shown", friend="seoyeon")
        e("friend_change_request_handled", how="re-search")
        if rng.random() < .7:
            e("proactive_card_shown", kind="time")
            if rng.random() < np.clip(.6 - .15 * priv, 0, 1):
                e("proactive_card_accepted", kind="time")
        mine = str(cands[0])
        e("vote_cast", voter="me", place=mine)
        if vote == "split":
            e("vote_cast", voter="minji", place=str(cands[1]))
            e("vote_cast", voter="seoyeon", place=str(cands[2]))
            final = mine if rng.random() < .85 else str(cands[1])
        else:
            e("vote_cast", voter="minji", place=str(cands[1]))
            e("vote_cast", voter="seoyeon", place=str(cands[1]))
            final = mine if rng.random() < .3 else str(cands[1])
        e("final_place", place=final, match=round(cm[final] if final in cm else match, 3))
        e("reservation_submitted")
        t += 9 * 60 * 1000
        e("session_end")
        EV.extend(evs)
        R.append(row)
    resp = pd.DataFrame(R)
    ev = pd.DataFrame(EV)
    if bad and n >= 8:
        # 품질 문제 응답 4개를 섞는다
        resp.loc[0, "ATT1"] = 3
        ev = ev[~((ev.rid == "r02") & (ev.type == "final_place"))]
        ev.loc[(ev.rid == "r03") & (ev.type == "session_end"), "ts"] = ev.loc[(ev.rid == "r03") & (ev.type == "session_start"), "ts"].iloc[0] + 200000
        lik_cols = [c for c in resp.columns if c in cb.index and cb.at[c, "type"] in ("likert7", "trust7") and c != "ATT1"]
        resp.loc[3, lik_cols] = 7
        # 같은 링크로 두 번 한 사람: r05 의 두 번째 시도(나중 완료)를 덧붙인다 → 첫 시도만 남아야 한다
        dup = resp.loc[[4]].copy()
        dup["attempt_id"], dup["completed_at"] = "r05-2", "2027-02-01T10:00:00"
        resp = pd.concat([resp, dup], ignore_index=True)
        dev = ev[ev.attempt_id == "r05-1"].copy()
        dev["attempt_id"] = "r05-2"
        dev["ts"] = dev["ts"] + 10 ** 9
        ev = pd.concat([ev, dev], ignore_index=True)
    key = {"N1": opts("N1")[1], "N4": opts("N4")[0]}
    return resp, ev, key


# --------------------------------------------------------------------------- 자가 점검
def selftest(cb, reps=400, n=30):
    """귀무(효과 0)에서 1종 오류율, 대립(설계 효과)에서 검정력을 모의로 확인."""
    print(f"자가 점검: 반복 {reps}회, 매번 {n}명 (제외 없음)")
    # H1 귀무값: 같은 생성기로 만든 UMUX 의 모평균을 큰 표본으로 구한다
    big, _, _ = simulate(4000, cb, seed=999, effects=False, bad=False)
    sb = score(big, cb, check=False)
    h1_null_ref = sb["umux"].mean()
    rej = {"null": np.zeros(4), "alt": np.zeros(4)}
    for mode in ("null", "alt"):
        for r in range(reps):
            resp, ev, _ = simulate(n, cb, seed=10_000 + r + (0 if mode == "null" else 50_000), effects=(mode == "alt"), bad=False)
            df = score(resp, cb, ev, check=False)
            C = confirmatory(df, boot=False, h1_ref=h1_null_ref if mode == "null" else UMUX_BENCH)
            rej[mode] += [C[h]["p"] < .05 for h in ("H1", "H2", "H3", "H4")]
    rej = {k: v / reps for k, v in rej.items()}
    se = math.sqrt(.05 * .95 / reps)
    print(f"H1 귀무 기준값(생성기 모평균) = {h1_null_ref:.2f}")
    print("가설  귀무에서 기각률(.05±%.3f 안이면 통과, 표준오차 3배)  대립에서 기각률(검정력)" % (3 * se))
    for i, hname in enumerate(("H1", "H2", "H3", "H4")):
        print(f"{hname}   {rej['null'][i]:.3f}                      {rej['alt'][i]:.3f}")
    ok = all(abs(x - .05) <= 3 * se for x in rej["null"])
    print("판정:", "1종 오류율이 명목 수준 안에 있음" if ok else "1종 오류율 점검 필요")
    return rej, ok


# --------------------------------------------------------------------------- 실행
def run(resp, ev, key, cb, out, simulated):
    os.makedirs(out, exist_ok=True)
    n_raw = len(resp)
    df_all = score(resp, cb, ev, key=key)
    df, excl = apply_exclusions(df_all)
    C = confirmatory(df)
    orders = order_checks(df)
    fc = first_card(df)
    prefs = {"EV_PREF 추천 이유": preference(df, "EV_PREF"), "CN_PREF 연결 화면": preference(df, "CN_PREF")}
    X = exploratory(df)
    pw = pairwise_friedman(df, SEQ_COLS)
    K = kano(df, cb)
    N = noticing(df, cb, key or {})
    desc = descriptives(df, cb)
    rel = reliability(df)
    plt = setup_mpl()
    fig_paired(plt, df, [("추천 이유 카드 (H2)", "ev_a", "ev_b", "3문항 평균 (1~7)"),
                         ("연결 화면 (H3)", "cn_a_n", "cn_b_n", "연결하겠다는 서비스 수"),
                         ("지역 안내 (X13)", "rg_a", "rg_b", "2문항 평균 (1~7)")], os.path.join(out, "fig_paired.png"), simulated)
    fig_seq(plt, df, os.path.join(out, "fig_seq.png"), simulated)
    fig_likert(plt, df, cb, ["A1", "A2", "B1", "B2", "B3", "B5", "C1", "C4", "D2", "D4", "D5", "E3", "E5", "E6", "F4"],
               os.path.join(out, "fig_likert.png"), simulated)
    fig_kano(plt, K, os.path.join(out, "fig_kano.png"), simulated)
    fig_corr(plt, df, os.path.join(out, "fig_corr.png"), simulated)
    df.to_csv(os.path.join(out, "scored.csv"), index=False, encoding="utf-8-sig")
    write_report(out, df, n_raw, excl, C, orders, fc, prefs, X, pw, K, N, desc, rel, simulated)
    return df, C, X


def summarize_study(resp, cb, out):
    resp = summarize_version(resp, cb, out, 4)
    return summarize_version(resp, cb, out, 3)


def summarize_version(resp, cb, out, version):
    prefix = f"V{version}_"
    first = prefix + "POST_1"
    scale = "12345" if version == 4 else "1234567"
    stem = "study-v4" if version == 4 else "study"
    """플로우 A 응답은 단계별로 문항 원점수를 요약한다. 구판 가설 검정에는 넣지 않는다."""
    columns = [key for key in resp if key.startswith(prefix)]
    if not columns:
        return resp
    selected = resp[columns].notna().any(axis=1)
    if "progress" in resp:
        selected |= resp["progress"].fillna("").str.contains('"version":' + str(version), regex=False)
    if not selected.any():
        return resp
    scores = [key for key in columns if key != first]
    if len(scores) != 19 or first not in columns:
        raise ValueError("플로우 A의 응답 열 20개가 모두 필요해요.")
    study = resp.loc[selected].copy()
    complete = study["completed_at"].notna() & study[first].fillna("").str.strip().ne("")
    complete &= study[scores].isin(list(scale)).all(axis=1)
    complete &= study["S3"].eq("동의해요")
    if "override" in study:
        complete &= study["override"].ne("1")
    valid = study.loc[complete].sort_values("completed_at", kind="stable").drop_duplicates("rid")
    os.makedirs(out, exist_ok=True)
    rows = []
    for key in scores:
        series = pd.to_numeric(valid[key])
        rows.append(dict(id=key, ko=cb.at[key, "ko"] if key in cb.index else "", n=len(series),
                         mean=series.mean(), median=series.median(),
                         **{str(n): int(series.eq(n).sum()) for n in range(1, len(scale) + 1)}))
    pd.DataFrame(rows).to_csv(os.path.join(out, stem + "-scores.csv"), index=False, encoding="utf-8-sig")
    valid[["rid", "attempt_id", first]].to_csv(os.path.join(out, "study-v4-features.csv" if version == 4 else "study-open.csv"), index=False, encoding="utf-8-sig")
    print(f"플로우 A는 {len(study)}건 중 {len(valid)}명의 첫 완료 응답을 요약했어요. 결과는 {out}/study-*.csv에 있어요.")
    return resp.loc[~selected]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--data")
    ap.add_argument("--events")
    ap.add_argument("--key")
    ap.add_argument("--codebook")
    ap.add_argument("--out", default="out")
    ap.add_argument("--simulate", type=int)
    ap.add_argument("--null", action="store_true", help="--simulate 와 함께: 효과 0 데이터")
    ap.add_argument("--seed", type=int, default=7)
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--reps", type=int, default=400)
    a = ap.parse_args()
    cb = load_codebook(a.codebook)
    if a.selftest:
        _, ok = selftest(cb, reps=a.reps)
        sys.exit(0 if ok else 1)
    if a.simulate:
        resp, ev, key = simulate(a.simulate, cb, seed=a.seed, effects=not a.null)
        os.makedirs(a.out, exist_ok=True)
        resp.to_csv(os.path.join(a.out, "responses_fake.csv"), index=False, encoding="utf-8-sig")
        ev.to_csv(os.path.join(a.out, "events_fake.csv"), index=False, encoding="utf-8-sig")
        json.dump(key, open(os.path.join(a.out, "key_fake.json"), "w"), ensure_ascii=False)
        simulated = True
    else:
        if not a.data:
            ap.error("--data 또는 --simulate 가 필요해요")
        resp = pd.read_csv(a.data, encoding="utf-8-sig", dtype=str)
        resp = summarize_study(resp, cb, a.out)
        if resp.empty:
            return
        ev = pd.read_csv(a.events, encoding="utf-8-sig") if a.events else None
        if ev is not None and "attempt_id" in ev and "attempt_id" in resp:
            ev = ev.loc[ev["attempt_id"].isin(resp["attempt_id"])]
        if ev is None:
            print("경고: events 파일이 없어 H4, X2~X4, X6, 시간 기준 제외를 계산하지 못해요")
        key = json.load(open(a.key)) if a.key else {}
        simulated = False
    df, C, X = run(resp, ev, key, cb, a.out, simulated)
    print(f"분석 대상 {len(df)}명. 보고서: {os.path.join(a.out, 'REPORT.md')}")
    for h in ("H1", "H2", "H3", "H4"):
        print(h, "p =", fp(C[h]["p"]), "Holm =", fp(C[h]["p_holm"]))


if __name__ == "__main__":
    main()
