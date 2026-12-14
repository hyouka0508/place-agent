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
