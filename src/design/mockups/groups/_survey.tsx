/**
 * 설문·진행자 묶음(G12, G12.1, G12.2, G13, G13.1)만 같이 쓰는 작은 부품입니다(design/mockups-survey).
 * 이름이 g로 시작하지 않아 묶음 목록에는 잡히지 않습니다. 공통 부품(_shared)은 고치지 않습니다.
 * 문항 글·보기 글·척도 수는 src/survey/study.ts에서 그대로 가져옵니다(복사해서 고치지 않음).
 */
import type {CSSProperties, ReactNode} from 'react';
import type {SurveyItem} from '../../../survey/types';
import {AppIcon, type AppIconName} from '../../index';
import {AgentSays, Btn, Col, InfoRow, MockCard, Row, SP, T} from '../_shared/parts';
import {HUBS} from '../_fixtures/data';
import {Chat, Spinner, Turn} from './_polish';

const HUB = HUBS[0];

/** 척도 양 끝 이름('1 매우 싫어요' → '매우 싫어요'). 가운데 점수에는 이름을 지어 붙이지 않습니다. */
export function ends(item: SurveyItem) {
  const [low, high] = item.options ?? [];
  return {low: low?.replace(/^\d+ /, '') ?? '', high: high?.replace(/^\d+ /, '') ?? ''};
}
const radioName = (item: SurveyItem, n: number) => {
  const {low, high} = ends(item);
  return `${n}점${n === 1 ? `, ${low}` : n === 5 ? `, ${high}` : ''}`;
};

/** 가로 5칸 척도(지금 방향 그대로). 칸은 회색 채움·선 없음, 고르면 파랑 채움에 흰 숫자. 양 끝 이름은 칸 아래 micro 12/16. */
export function Scale5({item, picked, height = 52, endsOnTop}: {item: SurveyItem; picked?: number; height?: number; endsOnTop?: boolean}) {
  const {low, high} = ends(item);
  const names = (
    <Row style={{justifyContent: 'space-between'}} aria-hidden>
      <T role="micro" tone="secondary">{low}</T>
      <T role="micro" tone="secondary">{high}</T>
    </Row>
  );
  return (
    <Col gap="text">
      {endsOnTop && names}
      <div role="radiogroup" aria-label={item.ko} style={{display: 'flex', gap: SP.chips}}>
        {[1, 2, 3, 4, 5].map((n) => {
          const isOn = picked === n;
          return (
            <span key={n} role="radio" aria-checked={isOn} aria-label={radioName(item, n)}
              style={{flex: 1, minWidth: 0, height, borderRadius: 'var(--pa-radius-field)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: isOn ? 'var(--color-accent)' : 'var(--color-background-muted)', color: isOn ? 'var(--color-on-accent)' : 'var(--color-text-primary)',
                fontSize: 'var(--pa-text-label-size)', lineHeight: 'var(--pa-text-label-leading)', fontWeight: 700, fontVariantNumeric: 'tabular-nums'}}>
              {n}
            </span>
          );
        })}
      </div>
      {!endsOnTop && names}
    </Col>
  );
}

/** 세로 척도: 줄 52, 왼쪽 점수, 1·5 줄에만 끝 이름, 오른쪽 동그라미. 방향이 바뀌므로 지금 응답과 비교가 흔들립니다. */
export function ScaleRows({item, picked}: {item: SurveyItem; picked?: number}) {
  const {low, high} = ends(item);
  return (
    <div role="radiogroup" aria-label={item.ko} style={{display: 'flex', flexDirection: 'column', gap: SP.tight}}>
      {[5, 4, 3, 2, 1].map((n) => {
        const isOn = picked === n;
        const name = n === 1 ? low : n === 5 ? high : '';
        return (
          <Row key={n} gap="component" style={{minHeight: 52, paddingInline: SP.gutter, borderRadius: 'var(--pa-radius-field)', backgroundColor: isOn ? 'var(--color-accent-muted)' : 'var(--color-background-muted)'}}>
            <span role="radio" aria-checked={isOn} aria-label={radioName(item, n)} style={{display: 'contents'}}>
              <T role="label" weight="bold" tone={isOn ? 'accent' : 'primary'} style={{width: 16, fontVariantNumeric: 'tabular-nums'}}>{n}</T>
              <T role="body" tone={isOn ? 'accent' : 'secondary'} style={{flex: 1}}>{name}</T>
              {isOn && <AppIcon name="check" size="md" tone="accent" />}
            </span>
          </Row>
        );
      })}
    </div>
  );
}

/** 설문 뒤에 보이는 방금 본 화면(중간 장소 카드). */
export function Behind({top = 'top'}: {top?: 'top' | 'bottom'}) {
  return (
    <Chat placeholder="다른 지역이 좋으면 말해 주세요" anchor={top}>
      <Col gap="block" style={{paddingTop: SP.chips}}>
        <Turn>
          <AgentSays>{`${HUB.name}로 모이면 세 분 모두 ${HUB.longest}분 안에 와요.`}</AgentSays>
          <MockCard>
            <Col gap="component">
              <T role="subtitle" weight="bold" as="h3">{`${HUB.station} · 가장 먼 분 ${HUB.longest}분`}</T>
              {HUB.legs.map((l) => <InfoRow key={l.who} label={`${l.name} 님`} value={`${l.minutes}분`} />)}
            </Col>
          </MockCard>
        </Turn>
      </Col>
    </Chat>
  );
}

/** 불투명 바텀 시트(정한 것 10: 시트는 흰 바탕). 위 모서리 24, 손잡이 36×5, 뒤는 32% 어둡게. */
export function Sheet({children, top = 200, footer, isDim = true, label}: {children: ReactNode; top?: number | string; footer?: ReactNode; isDim?: boolean; label: string}) {
  return (
    <>
      {isDim && <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />}
      <div role="dialog" aria-label={label} style={{position: 'absolute', insetInline: 0, bottom: 0, top, zIndex: 5, borderRadius: '24px 24px 0 0', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', display: 'flex', flexDirection: 'column'}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '8px auto 0', flexShrink: 0}} />
        <div style={{flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>{children}</div>
        {footer && <Row gap="chips" style={{padding: SP.gutter, paddingTop: SP.component, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)'}}>{footer}</Row>}
      </div>
    </>
  );
}

/** 아래 버튼 한 쌍: '이전'(회색, 1) + 주 버튼(파랑, 2). 보내는 중이면 주 버튼 자리에 진행 원. */
export function Pair({prev, main, isDisabled, isBusy}: {prev?: string; main: string; isDisabled?: boolean; isBusy?: boolean}) {
  return (
    <>
      {prev && <div style={{flex: 1}}><Btn label={prev} kind="secondary" size="lg" /></div>}
      <div style={{flex: 2}}>{isBusy ? <BusyButton label={`${main} 중`} /> : <Btn label={main} size="lg" isDisabled={isDisabled} />}</div>
    </>
  );
}
export function BusyButton({label}: {label: string}) {
  return (
    <div role="status" aria-label={label} style={{height: 'var(--pa-button-lg-height)', borderRadius: 'var(--pa-radius-button-lg)', backgroundColor: 'var(--color-accent)', opacity: 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Spinner size={20} />
    </div>
  );
}

/** 실패 안내 세 마디(정한 것 10): 무엇이 안 됐는지 → 바뀐 것 없음 → 다시 하는 방법. */
export function FailLine({what, kept, how}: {what: string; kept: string; how?: string}) {
  return (
    <Row gap="chips" align="flex-start" style={{padding: SP.component, borderRadius: 'var(--pa-radius-field)', backgroundColor: 'var(--color-background-muted)'}}>
      <AppIcon name="error" size="sm" tone="critical" style={{marginTop: 3, flexShrink: 0}} />
      <Col gap="tight">
        <T role="body" weight="bold" tone="critical">{what}</T>
        <T role="caption" tone="secondary" isMultiline>{how ? `${kept} ${how}` : kept}</T>
      </Col>
    </Row>
  );
}

/** 칸 진행 막대(섹션 3칸, 사후 2칸 등). 지난 칸과 지금 칸은 파랑, 남은 칸은 회색. */
export function Segments({total, done, style}: {total: number; done: number; style?: CSSProperties}) {
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label={`${total}개 중 ${done}번째`} style={{display: 'flex', gap: SP.tight, ...style}}>
      {Array.from({length: total}, (_, i) => (
        <span key={i} style={{flex: 1, height: 4, borderRadius: 4, backgroundColor: i < done ? 'var(--color-accent)' : 'var(--color-background-muted)'}} />
      ))}
    </div>
  );
}

/** 아이콘 원(40, 회색 바탕). 기능 예시·끝 화면 줄 앞에 씁니다. */
export function IconDisc({icon, tone = 'secondary', size = 40}: {icon: AppIconName; tone?: 'secondary' | 'accent' | 'onAccent'; size?: number}) {
  return (
    <span aria-hidden style={{width: size, height: size, borderRadius: size, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: tone === 'onAccent' ? 'var(--color-accent)' : tone === 'accent' ? 'var(--color-accent-muted)' : 'var(--color-background-muted)'}}>
      <AppIcon name={icon} size="md" tone={tone} />
    </span>
  );
}

/** 사후 설문 1번 기능 다섯 개에 붙일 SEED 아이콘과 지금 예시 카드의 제목(src/survey/FeatureVote.tsx와 같은 글). */
export const FEATURE_LOOK: Record<string, {icon: AppIconName; example: string}> = {
  '조건 자동 입력': {icon: 'link', example: '연결한 기록으로 조건을 채웠어요'},
  '중간 장소 추천': {icon: 'pin', example: '강남역에서 만나면 어때요?'},
  '조건 취합': {icon: 'people', example: '세 분의 조건을 모았어요'},
  '식당 추천 근거': {icon: 'restaurant', example: '이 식당을 추천하는 이유예요'},
  '출발 알림': {icon: 'bell', example: '이제 출발할 시간이에요'},
};
