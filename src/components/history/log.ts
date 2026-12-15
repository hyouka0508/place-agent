/**
 * 대화 기록 서랍의 내부 기록입니다. 이름과 값은 C6 기록 규칙(공유 폴더 place-agent/v2/dev/LOG-SPEC.md §2)을 따릅니다.
 *
 * - history_opened {unread, from: menu|toast}: 서랍(또는 알림에서 바로 대화)을 열었을 때. 찾기 질문 NAV3의 정답입니다.
 * - history_thread_opened {thread, from: list|toast}: 친구 대화나 에이전트 대화를 열었을 때.
 * - history_toast_shown {thread}: 친구 답 알림이 떴을 때.
 * - history_closed {ms, thread, how}: 닫을 때. ms는 열려 있던 시간, how는 button(닫기·그린이에게 말하러 가기)|scrim|esc|swipe.
 * - 화면 전환(screen_enter): 'history'(목록), 'history:minji|seoyeon|agents'(대화), 닫으면 'chat'.
 *
 * 화면 기록 모듈(src/survey/log.ts, C6)이 있으면 그쪽(logEvent, logScreen)으로 보냅니다. 설문 화면이 정답 확인에 그 기록을 듣기 때문입니다.
 * 아직 그 모듈이 없는 브랜치에서는 방의 track 동작으로 서버 기록(room.log)에 남기고, 화면 전환은 남기지 않습니다.
 * 두 곳에 같이 남기지 않습니다(분석에서 두 번 세지 않도록).
 */
import type {Action} from '../../shared/actions';

type LogValue = string | number | boolean | null;
type LogPayload = Record<string, LogValue>;
type SurveyLog = {
  logEvent: (type: string, payload?: LogPayload) => void;
  logScreen: (screen: string, options?: {back?: boolean; from?: string}) => void;
};

// C6 모듈이 합쳐져 있으면 하나가 잡히고, 없으면 빈 목록입니다(빌드가 깨지지 않습니다).
const surveyLog = Object.values(import.meta.glob<SurveyLog>('../../survey/log.ts', {eager: true}))[0];

export type HistoryLog = {
  event: (type: string, payload?: LogPayload) => void;
  screen: (name: string, from?: string) => void;
};

export function makeHistoryLog(send: (action: Action) => unknown): HistoryLog {
  if (surveyLog) {
    return {
      event: (type, payload) => surveyLog.logEvent(type, payload),
      screen: (name, from) => surveyLog.logScreen(name, {from}),
    };
  }
  return {
    event: (type, payload) => void send({type: 'track', event: type, data: payload}),
    screen: () => {},
  };
}
