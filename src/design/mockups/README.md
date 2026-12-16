# 화면 시안(mockups)

명세: `/mnt/project-files/design-research/screen-specs.md`를 옮긴 `docs/design/mockups.md`(작업 중)와 같은 내용입니다.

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

## 지금 사진 이름
g1-intro, g1-entry, g2-connect, g3-conditions, g4-chat, g5-region, g6-aggregate, g7-candidates, g7-candidates-final, g8-vote, g8-vote-wait, g8-vote-result, g9-final, g10-booking, g10-booking-status, g10-reserved, g11-detail, g12-survey, g13-admin
