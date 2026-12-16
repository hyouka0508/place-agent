# 화면 시안(mockups)

명세는 `docs/design/screen-specs.md`, 보는 법·추천은 `docs/design/mockups.md`에 있습니다.

## 보는 법
`npm run dev` → http://localhost:5173/mockups.html
- `#/g5` 지금·A·B·C 나란히(파란 테두리가 추천안), 아래에 추천안의 다른 상태
- `#/g5/B` 한 장(찍기용), `#/g5/B/1` 추천안 상태 1번

## 파일
- `groups/gN.tsx` 묶음 하나 = 파일 하나. `export const group: Group`(types.ts)만 내보내면 `groups/index.ts`가 알아서 모읍니다. 목록 파일은 고치지 않습니다.
- `_shared/parts.tsx` 공통 부품(토큰만 씀). `_fixtures/data.ts` 실제 흐름에서 나온 고정 값(교대, 유성옥 등).
- `now/*.webp` 지금 화면 사진. `node scripts/capture-now.mjs --out <폴더>`로 개발 서버에서 흐름을 돌려 찍고 webp로 바꿉니다.
- 묶음 파일은 자기 폴더 안에서만 바꿉니다. 공통 파일(Gallery.tsx, types.ts, _shared, _fixtures)을 고쳐야 하면 따로 알립니다.

## 나눠 그리기(2026-12-16)
- design/mockups: B 추천 6곳 G3 조건, G5 지역, G6 모인 조건, G7 후보, G8 투표, G10 예약 + 비교 페이지와 공통 파일
- design/mockups-polish(design/mockups에서 갈라짐): A 추천 7곳 G1 소개, G2 연결, G4 채팅 틀, G9 최종, G11 가게 상세, G12 설문 패널, G13 진행자 화면. 2026-12-16에 design/mockups로 합쳤습니다(c847b52). 이제 모두 design/mockups에서 고칩니다.

## 6곳 나눠 다듬기(2026-12-16 오후)
각 담당은 `design/mockups-<담당>` 브랜치에서 **자기 묶음 파일(groups/gN.tsx, 새 묶음이면 새 파일)만** 바꾸고, 끝나면 통합 담당(design/mockups)에게 알립니다. 공통 파일(Gallery.tsx, types.ts, mockups.css, _shared, _fixtures, scripts)은 통합 담당만 고칩니다. 공통 부품이 더 필요하면 자기 파일 안에 두거나 통합 담당에게 알립니다.

묶음마다 꼭 채울 것
- **세 안이 서로 달라야 합니다.** A는 지금 틀 그대로 세부만, B는 정보 구조(무엇을 먼저·어디에)를 바꾸고, C는 상호작용 방식(넘기기·시트·한 장 요약 등)을 바꿉니다. 색·간격만 다른 세 안은 다시 그립니다.
- `details`: 지금 화면 대비 추천안에서 바꾼 것을 한 줄씩. 무엇을, 몇 px·어떤 토큰·어떤 아이콘·어떤 문구로. 예: `'카드 안 간격 20→12(--pa-space-component)'`, `'"추천받기"→"먼저 추천받을게요"'`.
- `remaining`: 못 고쳤거나 팀이 정할 세부. 숨기지 않습니다.

세부 기준(모든 화면 같게)
- 간격은 `SP`(--pa-space-*)만. 글자는 `T`의 8단계 역할만(raw fontSize 금지, 행간도 역할 값).
- 아이콘은 `AppIcon`(SEED)만, 크기 xs12·sm16·md20·lg24. 이모지는 축하·빈 상태 그림 자리 하나(Tossface `Face`)만, 글 속에 넣지 않습니다(★ 대신 `AppIcon star`).
- 누르는 것은 44×44 이상. 카드 버튼 40·칩 34는 `Btn`·`Chip`이 보이지 않는 영역을 44로 늘려 줍니다(직접 만든 버튼은 minHeight `--pa-touch-target`).
- 리퀴드 글라스는 떠 있는 것(헤더 버튼, 입력창, 지도 위 버튼, 사진 위 버튼)에만. 카드·시트·설문에는 쓰지 않습니다.
- 문구는 해요체, 버튼은 동사로 끝("~하기"), 한 화면에 같은 설명 두 번 금지. 숫자는 "44분", "1인 2~3만 원", 날짜는 "12월 19일(토) 오후 7:00".
- 앱은 라이트 고정(themeModes place: light)이라 다크는 따로 그리지 않습니다.

점검 명령(개발 서버 켠 뒤, `CHROME_PATH`는 docs/design/README.md 참고)
```
node scripts/audit-mockups.mjs --out shots/audit.json            # 추천안·상태: 글자 역할, 44 터치, 넘침, 아이콘 크기, ~습니다체, 이모지
node scripts/audit-mockups.mjs --width 320 --out shots/audit320.json   # 작은 화면
node scripts/capture-mockups.mjs --out shots/mockups --only g5     # 찍어 보기
node scripts/build-mockups-html.mjs --out <파일>.html              # 모든 묶음을 HTML 한 파일로
```

## 지금 사진 이름
g1-intro, g1-entry, g2-connect, g3-conditions, g4-chat, g5-region, g6-aggregate, g7-candidates, g7-candidates-final, g8-vote, g8-vote-wait, g8-vote-result, g9-final, g10-booking, g10-booking-status, g10-reserved, g11-detail, g12-survey, g13-admin
