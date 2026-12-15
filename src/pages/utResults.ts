import {COMMENT, RATINGS} from '../shared/feedback';
import {USER_IDS, participantLabel} from '../shared/people';
import {PLACES} from '../shared/places';
import {hostOf, isHostChosen, type Person, type Room} from '../shared/room';
import {SURVEY, answerText} from '../shared/survey';

export function feedbackState(person: Person) {
  if (!person.feedback) return '미제출';
  return Object.keys(person.feedback).length ? '제출' : '건너뜀';
}

// 한글 Excel용 UTF-8 BOM. 자유 입력은 따옴표와 수식 접두어를 처리합니다.
function csvCell(value: string | number) {
  const text = String(value);
  const safe = /^[\s\uFEFF]*[=+@\-＝＋＠－]/u.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function resultsCsv(room: Room) {
  const header = [
    '방 생성 시각 (UTC)',
    '버전',
    '참가자',
    '역할',
    '선정 방식',
    '초대',
    '조건 제출',
    '투표 완료',
    '재투표 완료',
    '최종 장소',
    '예약 완료',
    '동행자 예약 확인 열람',
    ...SURVEY.map((q) => q.number + ' ' + q.title),
    '사후설문',
    ...RATINGS.map((q) => q.title + ' (1~5, 0=미경험)'),
    COMMENT,
  ];
  const rows = USER_IDS.map((id) => {
    const p = room.people[id];
    return [
      new Date(room.createdAt).toISOString(),
      room.version,
      participantLabel(id),
      !isHostChosen(room) ? '미정' : id === hostOf(room) ? '주최자' : '동행자',
      room.hostPick?.state === 'done' ? (room.hostPick.byAi ? 'AI' : '점수') : '',
      p.invite,
      Number(p.cond === 'submitted'),
      Number(p.voteDone),
      Number(Boolean(p.revote)),
      room.finalPlace ? PLACES[room.finalPlace].name : '',
      Number(Boolean(room.reservation)),
      room.reservation && p.invite === 'accepted' ? Number(p.reservedSeen) : '',
      ...SURVEY.map((q) => (p.survey ? answerText(p.survey, q.key) : '')),
      feedbackState(p),
      ...RATINGS.map((q) => p.feedback?.[q.key] ?? ''),
      p.feedback?.comment ?? '',
    ];
  });
  return '\uFEFF' + [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
}

export function downloadResults(room: Room) {
  const url = URL.createObjectURL(new Blob([resultsCsv(room)], {type: 'text/csv;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = `place-ut-${room.createdAt}-v${room.version}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- 2판 앱 안 설문 내보내기(C6) ---------- */

export type SurveyExportKind = 'responses' | 'events' | 'stages' | 'codebook' | 'key';

export const SURVEY_EXPORTS: {kind: SurveyExportKind; label: string; description: string}[] = [
  {kind: 'responses', label: '응답', description: '한 사람 한 줄, 문항별 답 (analysis.py --data)'},
  {kind: 'events', label: '행동 기록', description: '누른 것과 화면 이동, 시각 (--events)'},
  {kind: 'stages', label: '단계 시간', description: 'T1~T6 걸린 시간·기다린 시간·전환 수'},
  {kind: 'codebook', label: '코드북', description: '문항 정의 (--codebook)'},
  {kind: 'key', label: '정답 키', description: 'N1·N4 정답 (--key)'},
];

/** 진행자 비밀번호로 /api/log에서 파일을 받아 저장합니다. sid를 주면 그 응답자만 받습니다. */
export async function downloadSurveyExport(kind: SurveyExportKind, password: string, sid?: string): Promise<void> {
  const query = new URLSearchParams({export: kind});
  if (sid) query.set('sid', sid);
  const response = await fetch(`/api/log?${query}`, {
    cache: 'no-store',
    headers: {'x-admin-password': password},
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) {
    let message = `서버 응답 ${response.status}`;
    try {
      message = ((await response.json()) as {error?: string}).error ?? message;
    } catch {
      // 상태 번호만 알립니다.
    }
    throw new Error(message);
  }
  const blob = await response.blob();
  const name = /filename="([^"]+)"/.exec(response.headers.get('Content-Disposition') ?? '')?.[1] ?? `place-agent-${kind}`;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
