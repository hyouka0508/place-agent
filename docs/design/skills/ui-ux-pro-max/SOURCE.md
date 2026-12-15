# 출처
- 사이트: https://uupm.cc
- 저장소: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (commit 425e9b0, 2026-12-16), 경로 .claude/skills/ui-ux-pro-max/
- 라이선스: MIT (LICENSE)
- 복사한 것: SKILL.md, references/quick-reference.md, references/pro-rules.md, data/ 중 CSV 11종 + catalog-summary.json, data/stacks/{react,react-native,html-tailwind,shadcn}.csv
- 뺀 것: scripts/*.py (search.py 등), google-fonts.csv, google-font-licenses.json, phosphor-icons-upstream.json, 그 밖의 stacks CSV.
- SKILL.md의 `python scripts/search.py ...` 단계는 실행하지 않는다. 대신 data/*.csv 를 grep 으로 찾아 읽는다.
  예: grep -i "empty state" data/ux-guidelines.csv / grep -i "skeleton" data/app-interface.csv
