/**
 * R1 가게 사진을 앱이 읽는 곳(public/places/<앱 가게 id>/)으로 복사합니다(2026-12-15 C5).
 *
 * 실행: node src/pages/placeDetail/tools/import-place-photos.mjs <place-agent/data 폴더>
 *   예: node src/pages/placeDetail/tools/import-place-photos.mjs /mnt/project-files/place-agent/data
 *
 * - data/places/<R1 허브>/<slug>/photos/*  →  public/places/<앱 허브>-<slug>/photos/*
 *   앱 가게 id는 scripts/import-data.mjs와 같게 만듭니다(seoul-station→seoul, jongno3ga→jongno3).
 * - 장소 JSON의 photo 경로("photos/food-01.webp")는 그대로 두고, 화면이 public/places/<id>/ 아래에서 찾습니다
 *   (src/pages/placeDetail/generic/data.ts의 photoUrl).
 * - 사진은 번들에 넣지 않고 public에서 그대로 내려받게 해서, 사진이 늘어도 앱 자바스크립트 크기는 그대로입니다.
 * - JSON에 적혔는데 파일이 없는 사진은 끝에 이름을 적어 알려 줍니다.
 *
 * scripts/ 폴더는 C1 소유라 C5 폴더에 두었습니다. 합칠 때 scripts/import-data.mjs에 넣어도 됩니다.
 */
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync} from 'node:fs';
import {dirname, join} from 'node:path';

const root = process.argv[2];
if (!root || !existsSync(join(root, 'places'))) {
  console.error('사용법: node src/pages/placeDetail/tools/import-place-photos.mjs <place-agent/data 폴더>');
  process.exit(1);
}
const HUB_ALIAS = {'seoul-station': 'seoul', jongno3ga: 'jongno3'};
const placesDir = join(root, 'places');
let copied = 0;
const missing = [];

for (const hubDir of readdirSync(placesDir)) {
  const dir = join(placesDir, hubDir);
  if (!statSync(dir).isDirectory() || ['input', 'tools'].includes(hubDir)) continue;
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.json')) continue;
    const slug = name.replace(/\.json$/, '');
    const record = JSON.parse(readFileSync(join(dir, name), 'utf8'));
    const hub = HUB_ALIAS[record.hub] ?? record.hub;
    const id = `${hub}-${slug}`;
    const files = new Set([
      ...(record.photos ?? []).map((photo) => photo.file),
      ...(record.menu ?? []).map((item) => item.photo),
      ...(record.reviews ?? []).map((item) => item.photo),
      ...(record.news ?? []).map((item) => item.photo),
    ]);
    for (const file of files) {
      if (!file || /^(https?:)?\//.test(file)) continue;
      const from = join(dir, slug, file);
      if (!existsSync(from)) {
        missing.push(`${hubDir}/${slug}/${file}`);
        continue;
      }
      const to = join('public', 'places', id, file);
      mkdirSync(dirname(to), {recursive: true});
      copyFileSync(from, to);
      copied += 1;
    }
  }
}
console.log(`사진 ${copied}장을 public/places/로 복사했어요.`);
if (missing.length > 0) console.log(`파일이 없는 사진 ${missing.length}장:\n${missing.join('\n')}`);
