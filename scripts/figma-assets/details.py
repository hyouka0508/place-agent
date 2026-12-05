"""
음식점 상세 화면(네이버 플레이스 캡처) 조각을 피그마와 같은 모양으로 잘라 WebP로 저장하고,
코드에서 쓸 목록 파일(src/assets/places/details.ts)을 만듭니다.

사용: python3 -I details.py <manifest.json> <fills.json> <프로젝트 폴더>

manifest.json은 조각마다 아래 값을 가진 배열입니다. 피그마 MCP의 download_assets를 조각 노드마다
불러서 받은 파일로 만듭니다.
  place, tab, index      음식점(gugudang, jamaesusan), 탭(home, news 등), 위에서부터의 순서
  node, w, h             피그마 노드 번호와 조각의 크기 (402px 화면 기준)
  export                 피그마가 그린 1x 그림의 경로. 휴대폰 틀(높이 874) 밖은 잘려서 나오므로,
                         보이는 부분만 맞춰 봅니다.
  raw                    원본 그림 목록 [{hash, path, size: [가로, 세로]}]
  failed                 받지 못한 것이 있으면 적습니다

fills.json은 노드 번호마다 피그마의 이미지 채우기 설정입니다. use_figma로 읽습니다.
  {"노드 번호": {"mode": "FILL" 또는 "CROP", "hash": "이미지 해시 앞 8자리", "tr": CROP일 때 imageTransform}}
"""
import json
import os
import sys

from PIL import Image, ImageChops, ImageStat

manifest_path, fills_path, proj = sys.argv[1], sys.argv[2], sys.argv[3]
slices = json.load(open(manifest_path, encoding='utf-8'))
fills = json.load(open(fills_path, encoding='utf-8'))
SCALE = 2  # 402px 화면에 2배 해상도(804px)로 저장합니다.
LABELS = {'home': '홈', 'coupon': '쿠폰', 'news': '소식', 'menu': '메뉴', 'booking': '예약',
          'review': '리뷰', 'around': '주변', 'info': '정보'}
TAB_ORDER = ['home', 'coupon', 'news', 'menu', 'booking', 'review', 'around', 'info']


def crop_like_figma(im, w, h, fill):
    if fill['mode'] == 'CROP':
        # imageTransform은 노드 안의 위치(0~1)를 원본 그림 안의 위치(0~1)로 바꾸는 값입니다.
        (sx, _, tx), (_, sy, ty) = fill['tr']
        left, top = max(0.0, tx) * im.width, max(0.0, ty) * im.height
        right, bottom = min(1.0, tx + sx) * im.width, min(1.0, ty + sy) * im.height
        return im.crop((round(left), round(top), round(right), round(bottom)))
    # FILL: 비율을 지키며 w×h를 덮고, 넘치는 곳은 가운데를 기준으로 자릅니다.
    scale = max(w / im.width, h / im.height)
    cw, ch = w / scale, h / scale
    left, top = (im.width - cw) / 2, (im.height - ch) / 2
    return im.crop((round(left), round(top), round(left + cw), round(top + ch)))


def diff(a, b):
    return sum(ImageStat.Stat(ImageChops.difference(a.convert('RGB'), b.convert('RGB'))).mean) / 3


report, rows = [], []
for s in slices:
    if s.get('failed'):
        report.append(f"FAILED {s['place']}-{s['tab']}-{s['index']}: {s['failed']}")
        continue
    fill = fills[s['node']]
    raw = next(r for r in s['raw'] if r['hash'].startswith(fill['hash']))
    src = Image.open(raw['path']).convert('RGB')
    w, h = s['w'], s['h']
    crop = crop_like_figma(src, w, h, fill)
    out_w, out_h = round(w * SCALE), round(h * SCALE)
    out = crop.resize((out_w, out_h), Image.LANCZOS)

    # 피그마 그림에서 보이는 부분(휴대폰 틀 안)만 맞춰 봅니다.
    check = '맞춰 볼 부분 없음'
    ref = Image.open(s['export']).convert('RGB')
    if ref.width > 1 and ref.height > 1:
        mine = crop.resize((ref.width, round(h * ref.width / w)), Image.LANCZOS).crop((0, 0, ref.width, ref.height))
        d = diff(mine, ref)
        check = f'위쪽 {ref.height}px 차이 {d:.1f}' + ('  <-- 피그마와 차이가 큼' if d > 6 else '')

    rel = f"{s['place']}/{s['tab']}-{s['index']:02d}.webp"
    path = os.path.join(proj, 'src/assets/places', rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    out.save(path, 'WEBP', quality=80, method=6)
    report.append(f"{rel:26} {fill['mode']:4} {src.width}x{src.height} -> {out_w}x{out_h} "
                  f"{os.path.getsize(path) // 1024:4}KB  {check}")
    rows.append((s['place'], s['tab'], s['index'], rel, round(w), round(h)))

# 목록 파일 만들기
lines = [
    '/**',
    ' * 음식점 상세 화면(네이버 플레이스 모양)의 탭별 캡처 조각입니다.',
    ' * 팀 피그마의 완성 화면에서 내보냈고, 위에서 아래 순서로 이어 붙이면 한 탭의 화면이 됩니다.',
    ' * width와 height는 402px 화면 기준 크기입니다. 파일은 2배 해상도로 저장했습니다.',
    ' *',
    ' * 이 파일은 scripts/figma-assets/details.py로 만들었습니다. 직접 고치지 않습니다.',
    ' */',
]
names = {}
for place, tab, idx, rel, w, h in rows:
    var = f"{place}{tab.capitalize()}{idx:02d}"
    names[(place, tab, idx)] = var
    lines.append(f"import {var} from './{rel}';")
lines += [
    '',
    'export type PlaceDetailSlice = {src: string; width: number; height: number};',
    'export type PlaceDetailTab = {key: string; label: string; slices: PlaceDetailSlice[]};',
    '',
    '/** 상세 화면은 구구당 강남본점과 자매수산에만 있습니다. */',
    'export const placeDetails = {',
]
for place in ('gugudang', 'jamaesusan'):
    lines.append(f'  {place}: [')
    for tab in TAB_ORDER:
        tab_rows = sorted((r for r in rows if r[0] == place and r[1] == tab), key=lambda r: r[2])
        if not tab_rows:
            continue
        lines.append(f"    {{key: '{tab}', label: '{LABELS[tab]}', slices: [")
        for _, _, idx, _, w, h in tab_rows:
            lines.append(f"      {{src: {names[(place, tab, idx)]}, width: {w}, height: {h}}},")
        lines.append('    ]},')
    lines.append('  ],')
lines.append('} satisfies Record<string, PlaceDetailTab[]>;')
open(os.path.join(proj, 'src/assets/places/details.ts'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')

print('\n'.join(report))
total = sum(os.path.getsize(os.path.join(proj, 'src/assets/places', r[3])) for r in rows)
print(f"\n{len(rows)} slices, total {total / 1024 / 1024:.1f} MB")
