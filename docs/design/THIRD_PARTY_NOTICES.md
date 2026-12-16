# 디자인 자료의 제3자 고지

디자인 기반(design/foundation)에서 새로 들여온 아이콘, 글꼴 그림, 스킬 문서, 레퍼런스 사진의 출처와 라이선스입니다. 새로 들여올 때 이 표에 한 줄을 더합니다.

## 앱에 들어가는 것

| 이름 | 쓰는 곳 | 라이선스 | 지킬 것 |
| --- | --- | --- | --- |
| Seed Icon (`@karrotmarket/react-monochrome-icon` 1.38) | `src/design/icons.ts`, `AppIcon` | Apache-2.0, Copyright 2025 주식회사 당근마켓 | 라이선스 사본과 NOTICE를 함께 배포합니다(패키지 안 `LICENSE`, `NOTICE`, 아래 원문). 당근 로고·캐릭터 같은 브랜드 리소스는 쓰지 않습니다. 당근 제품이나 제휴처럼 보이게 쓰지 않습니다. |
| Lucide (`lucide-react`, 이미 쓰던 것) | 링크·외부 링크 아이콘, 기존 화면 | ISC, Copyright (c) Lucide Icons and Contributors | 저작권 고지를 지우지 않습니다(패키지 안 `LICENSE`). |
| 토스페이스(Tossface, 이미 쓰던 것) | `src/components/Tossface.tsx` | 토스 토스페이스 라이선스 | 첫 화면 아래 "이 페이지에는 토스팀에서 제공한 토스페이스가 적용되어 있습니다." 문장을 지우지 않습니다(`src/pages/Onboarding.tsx`). 이모지를 고쳐 그리거나 색을 바꾸지 않습니다. |

### Seed Icon NOTICE 원문(요약 없이 옮김)

```
Seed Icon
Copyright 2025 주식회사 당근마켓

이 저장소가 제공하는 아이콘과 코드는 Apache License 2.0에 따라 배포됩니다.
아래에서 정하는 "브랜드 리소스"를 제외하고는 상업적 목적을 포함하여 자유롭게
사용, 수정, 재배포할 수 있으며, 이때 Apache License 2.0 제4조에 따라 라이선스
사본과 이 고지를 함께 제공해야 합니다.

이 저장소에서 제공하는 "브랜드 리소스"는 주식회사 당근마켓(이하 "당근마켓")의 자산으로 대한민국 상표법의 보호를 받습니다.
브랜드 리소스란 로고, 상호명, 캐릭터 등 당근마켓이나 당근마켓의 제품으로 식별될 수 있는 모든 요소를 의미합니다.

당근마켓과 사전 협의가 없는 경우 비상업적 목적으로만 사용이 허가되며 [당근마켓 브랜드 리소스 가이드라인]을 준수해야합니다.
상표 사용 허가는 당근마켓의 요청에 따라 언제든지 철회될 수 있습니다.

또한 브랜드 리소스의 사용 여부와 관계없이, 이 저장소의 아이콘을 다음과 같은
방식으로 사용할 수 없습니다.

- 당근마켓을 사칭하거나, 당근마켓이 제공하는 제품 또는 서비스인 것처럼
  오인하게 하는 사용
- 당근마켓의 제품 또는 서비스와 제휴, 후원, 보증, 그 밖의 관련이 있는 것처럼
  오인하게 하는 사용
```

## 문서로만 두는 것(앱에 들어가지 않음)

| 폴더 | 원본 | 라이선스 | 함께 둔 고지 |
| --- | --- | --- | --- |
| `skills/impeccable/` | github.com/pbakaus/impeccable | Apache-2.0 | `LICENSE`, `NOTICE.md`(ios·android 문서는 ehmo/platform-design-skills, MIT 파생) |
| `skills/ui-ux-pro-max/` | github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT | `LICENSE` |
| `skills/taste-skill/` | github.com/Leonxlnx/taste-skill, taste-skill-classics | MIT | `LICENSE`, `classics/LICENSE` |
| `skills/frontend-design/` | github.com/anthropics/skills | Apache-2.0 | `LICENSE.txt` |
| `skills/webapp-testing/` | github.com/anthropics/skills | Apache-2.0 | `LICENSE.txt` |
| `skills/toss-design/` | github.com/toss/apps-in-toss-harness | BSD-3-Clause, Copyright (c) 2026 Viva Republica, Inc. | `LICENSE` |
| `skills/toss-ux-writing/` | github.com/toss/apps-in-toss-harness | BSD-3-Clause, Copyright (c) 2026 Viva Republica, Inc. | `LICENSE` |

각 폴더의 `SOURCE.md`에 커밋 번호, 복사한 파일, 뺀 파일(실행 스크립트 등)을 적었습니다. 고칠 때는 고친 사실을 `SOURCE.md`에 적습니다(Apache-2.0 제4조).

`skills/toss-design/assets/project/icons/*.svg`는 앱인토스 미니앱용 참고 자료입니다. 우리 앱 화면에는 쓰지 않습니다.

## 레퍼런스 사진

`references/img/`의 사진 57장은 각 서비스의 화면을 줄인 것이고, 저작권은 각 서비스에 있습니다. 디자인을 비교하려는 내부 참고용이며 제품 화면, 마케팅, 발표 자료에 쓰지 않습니다. 사진마다 서비스 이름과 수집한 사이트를 `references/README.md`의 표에 적었습니다. 권리자가 빼 달라고 하면 바로 지웁니다.
