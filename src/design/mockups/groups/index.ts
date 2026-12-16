/**
 * 묶음 목록. groups/ 폴더의 gN.tsx가 각자 `export const group: Group`을 내보내면 여기서 모읍니다.
 * 새 묶음 파일을 더해도 이 파일은 고치지 않아도 됩니다(아래 FLOW에 없으면 번호 순서로 끝에 붙어요).
 * 화면 흐름 순서(FLOW)는 통합 담당이 정합니다.
 * 번호 나눔(2026-12-16): 시작·연결·메뉴 g20~g29, 지역·후보·지도 g14~g19, 설문·진행자 g30~g39, 투표·예약·가게 g40~g49, 조건 g50~g59.
 */
import type {Group} from '../types';

const files = import.meta.glob<Group>('./g*.tsx', {eager: true, import: 'group'});

/** 사용자가 실제로 만나는 순서. */
const FLOW = ['g1', 'g20', 'g2', 'g3', 'g4', 'g21', 'g6', 'g5', 'g7', 'g14', 'g8', 'g9', 'g10', 'g11', 'g30', 'g31', 'g32', 'g33', 'g34'];

/** 다시 그린 묶음으로 바뀐 옛 묶음. 파일은 기록으로 두고 목록에서만 뺍니다(g12 → g30~g32, g13 → g33·g34). */
const REPLACED = new Set(['g12', 'g13']);
const rank = (id: string) => {
  const i = FLOW.indexOf(id);
  return i === -1 ? FLOW.length + Number(id.slice(1)) : i;
};

export const GROUPS: Group[] = Object.values(files).filter((g) => !REPLACED.has(g.id)).sort((a, b) => rank(a.id) - rank(b.id));
