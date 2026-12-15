# 이어서 할 일 (Q1 중단 시점, 2026-12-15 17:50 KST)

> 2026-12-15 18:20 이후: 아래 남은 일 1~5는 처리했어요. 6(main 병합·배포)의 결과와 그 뒤 남은 일은 docs/HANDOFF-V2.md 5절에 있어요.

브랜치 `v2/q1-merge`(PR #1, draft)에서 이어 갑니다. main 병합·배포는 아직 안 했어요.

## 된 것
- C2~C6, D1 합침. 투표 2:1, 예약 문구, 이동 문구, 탭 제목, 주최자 예약 내역 제목 고침. R2 이동 시간 84칸 넣음.
- R1(장소 75곳, 사진 2,753장)을 견님이 다시 올린 한 커밋(2612fc9) 기준으로 합침. 예전 c01d006은 기록에 없음.
- `node scripts/import-data.mjs <data 폴더>`로 src/shared/v2/data/places.ts 다시 만듦(75곳). 빈 값(null)은 빼고, 예약은 모든 가게에 시연용 방문예약 상품을 넣음.
- 정보가 적은 15곳(dataQuality 'thin')과 다른 지점 정보뿐인 3곳(sameBranch false)은 순위에서 뒤로 뺌(src/shared/places.ts isDemoted).
- 걸음 분·예산·좌표·도로명·키워드 수가 없어도 화면이 깨지지 않게 고침(없으면 그 칸을 숨김, 'OO역 근처'). tsc 통과.

## 남은 일 (순서대로)
1. 사진 내보내기: 사진 주소는 `/places/<지역>/<NN>/photos/<파일>.webp`(photoUrl). vite.config.ts에 플러그인을 넣어 개발 서버는 data/places에서 바로 주고, 빌드 때 dist/places/로 복사해야 해요(public/에 복사하지 말 것, 340MB 중복). 카드 대표 사진은 cardHelpers.ts placePhoto가 R1 음식 사진을 쓰게 해 둠.
2. 검사: `npm run check:v2`, `npm run check:survey`, `npm run build`, `npm run lint`, `npx tsc -b`, 서버 tsc, `python3 -I data/places/tools/check.py data/places --quiet`.
3. 화면 다시 찍어 확인(402·360px): '(예시)' 이름과 회색 사진 칸이 사라졌는지, 기본 후보 3곳이 정보 있는 가게인지, 지도는 좌표가 없어 숨겨지는지.
4. 설문 비교 이미지 public/survey/ev-a.png, ev-b.png를 실제 가게 이름으로 다시 찍기(지금 '사당 해물탕(예시)').
5. docs/HANDOFF-V2.md '남은 일'과 사진 절 채우기. R1 좌표가 모두 비어 있어 지도 핀이 안 나오는 점 적기.
6. Vercel 미리보기 배포가 Ready인지 확인(사진 340MB로 배포 크기 확인) → PR #1을 main에 병합 → place-agent.vercel.app에서 첫 화면, 시연 흐름, 설문, 관리자 로그 확인. 깨지면 되돌리기.

## 지킬 것
비밀 값은 출력·클라이언트 코드에 넣지 않기. 배포된 place-agent:room 데이터는 건드리지 않기, 새 코드는 pa:v2: 접두어만. 실제 예약·결제 없음. 네이버 지도는 우회하지 않기. 공개 저장소이니 얼굴·리뷰어 이름·광고·원본 사진이 없게.
