/**
 * 설문·진행자 묶음(G12, G12.1, G12.2, G13, G13.1)만 같이 쓰는 작은 부품입니다(design/mockups-survey).
 * 이름이 g로 시작하지 않아 묶음 목록에는 잡히지 않습니다. 공통 부품(_shared)은 고치지 않습니다.
 * 문항 글·보기 글·척도 수는 src/survey/study.ts에서 그대로 가져옵니다(복사해서 고치지 않음).
 */
import type {CSSProperties, ReactNode} from 'react';
import {motion} from 'motion/react';
import type {SurveyItem} from '../../../survey/types';
import {AppIcon, type AppIconName} from '../../index';
import {AgentSays, Btn, Col, MockCard, Row, SP, T, Tag, TextBtn} from '../_shared/parts';
import {DUR, EASE, PRESS, useMotion} from '../_shared/motion';
import {Chat, Spinner, Turn} from './_polish';
import {GANGNAM, GYODAE, SADANG, type Hub} from './places/data';
import {PlacesMap, type MapHub} from './places/map';

/** 설문 바로 앞에 본 지역(교대). 값은 지역 카드(G5)와 같은 places/data에서 가져옵니다. */
export const HUB = GYODAE;

/* 움직임(정한 것 15): 값은 _shared/motion의 DUR·EASE·PRESS만 씁니다. 색 바뀜은 150ms standard. */
const ease = (d: number, e: readonly number[] = EASE.standard) => `${Math.round(d * 1000)}ms cubic-bezier(${e.join(',')})`;
/** 고름·상태 색 바뀜(150ms). */
export const COLOR_TR = `background-color ${ease(DUR.quick)}, color ${ease(DUR.quick)}, box-shadow ${ease(DUR.quick)}`;
/** 막대 길이 바뀜(250ms). */
export const WIDTH_TR = `width ${ease(DUR.medium)}`;
/** 누르는 동안 줄어듦(100ms). 움직임 줄이기면 없음. motion 요소의 whileTap에 넣어요. */
export function useTap(kind: keyof typeof PRESS = 'button') {
  const {isReduced, t} = useMotion();
  return isReduced ? undefined : {scale: PRESS[kind], transition: {duration: t(DUR.press), ease: EASE.standard}};
}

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
  const tap = useTap('button');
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
            <motion.span key={n} role="radio" aria-checked={isOn} aria-label={radioName(item, n)} whileTap={tap}
              style={{transition: COLOR_TR, flex: 1, minWidth: 0, height, borderRadius: 'var(--pa-radius-field)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: isOn ? 'var(--color-accent)' : 'var(--color-background-muted)', color: isOn ? 'var(--color-on-accent)' : 'var(--color-text-primary)',
                fontSize: 'var(--pa-text-label-size)', lineHeight: 'var(--pa-text-label-leading)', fontWeight: 700, fontVariantNumeric: 'tabular-nums'}}>
              {n}
            </motion.span>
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
          <Row key={n} gap="component" style={{minHeight: 52, paddingInline: SP.gutter, borderRadius: 'var(--pa-radius-field)', backgroundColor: isOn ? 'var(--color-accent-muted)' : 'var(--color-background-muted)', transition: COLOR_TR}}>
            <span role="radio" aria-checked={isOn} aria-label={radioName(item, n)} style={{display: 'contents'}}>
              <T role="label" weight="bold" tone={isOn ? 'accent' : 'primary'} style={{width: 16, fontVariantNumeric: 'tabular-nums'}}>{n}</T>
              <T role="body" tone={isOn ? 'accent' : 'secondary'} style={{flex: 1}}>{name}</T>
              {isOn && <AppIcon name="check" size="md" tone="accent" />/* CheckPop(md)은 이 줄 안에서 13×13으로 그려져 점검에 걸려 공통 부품 확인을 요청함 */}
            </span>
          </Row>
        );
      })}
    </div>
  );
}

/* 설문 뒤에 보이는 방금 본 화면: 2차에서 고른 지역 카드 G5 C(지도 232 + 지역 한 칸 + 점 + 정하기 버튼)를 같은 값으로 옮겨 그립니다. */
const REGIONS: Hub[] = [GYODAE, SADANG, GANGNAM];
const LABEL_AT: Record<string, MapHub['labelAt']> = {gyodae: 'below', sadang: 'left', gangnam: 'above'};
const transferTag = (h: Hub) => (h.transfers ? `환승 최대 ${h.transfers}회` : '환승 없이');

function RegionCard({isLarge}: {isLarge?: boolean}) {
  const far = [...HUB.legs].sort((a, b) => b.minutes - a.minutes)[0];
  const next = REGIONS[1];
  return (
    <MockCard padding={false}>
      <PlacesMap mode="region" height={232} radius={0} label="세 분 출발지와 후보 지역 세 곳을 나타낸 지도"
        hubs={REGIONS.map((h) => ({id: h.id as MapHub['id'], label: h === HUB ? `${h.name} ${h.longest}분` : h.name, isOn: h === HUB, labelAt: LABEL_AT[h.id]}))}
        routesTo={HUB.id as MapHub['id']} expandLabel="지도 크게 보기" />
      <Col gap="component" style={{padding: SP.gutter}}>
        <Row gap="chips" align="stretch" style={{marginInlineEnd: 'calc(var(--pa-space-gutter) * -1)'}}>
          <div style={{flex: 1, minWidth: 0, padding: SP.component, borderRadius: 'var(--pa-radius-photo)', border: '1.5px solid var(--color-accent)', display: 'flex', flexDirection: 'column', gap: SP.tight}}>
            <Row gap="text" style={{justifyContent: 'space-between'}}><T role="label" weight="bold">{`${HUB.station} 근처`}</T><Tag label={transferTag(HUB)} /></Row>
            <T role="title" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`가장 먼 분 ${HUB.longest}분`}</T>
            <T role="caption" tone="secondary">{`${far.name} 님 · ${far.origin} · 서로 ${HUB.gap}분 차이`}</T>
          </div>
          <div aria-hidden style={{width: 56, borderRadius: '12px 0 0 12px', backgroundColor: 'var(--color-background-muted)', padding: SP.component, paddingInline: SP.chips, display: 'flex', flexDirection: 'column', gap: SP.tight}}>
            <T role="label" weight="bold">{next.name}</T>
            <T role="caption" tone="secondary">{`${next.longest}분`}</T>
          </div>
        </Row>
        {isLarge ? <WrapButton label={`${HUB.name}로 정하기`} /> : <Btn label={`${HUB.name}로 정하기`} size="lg" />}
      </Col>
    </MockCard>
  );
}

/** 설문 뒤에 보이는 방금 본 화면(G5 C 지역 카드). */
export function Behind({top = 'top', isLarge}: {top?: 'top' | 'bottom'; isLarge?: boolean}) {
  return (
    <Chat placeholder="다른 지역이 좋으면 말해 주세요" anchor={top}>
      <Turn>
        <AgentSays>옆으로 넘겨 세 지역을 비교해 보세요.</AgentSays>
        <RegionCard isLarge={isLarge} />
      </Turn>
    </Chat>
  );
}

/**
 * 설문 패널 머리(G4 A 시트 머리와 같은 짜임): 왼쪽 이름 + 번호, 오른쪽 글 버튼 '접기'(body 14 B 회색, 누르는 영역 44).
 * 시트 제목(title 20) 자리는 문항이 쓰므로 머리는 caption으로 낮춥니다.
 */
export function PanelHead({name, at, total, isOpen = true}: {name: string; at: number; total: number; isOpen?: boolean}) {
  return (
    <Row style={{minHeight: 'var(--pa-touch-target)', paddingInline: SP.gutter, justifyContent: 'space-between'}}>
      <Row gap="text">
        <T role="caption" weight="bold" tone="secondary">{name}</T>
        <T role="caption" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}} aria-label={`${total}문항 중 ${at}번째`}>{`${at}/${total}`}</T>
      </Row>
      <TextBtn label={isOpen ? '접기' : '펼치기'} tone="secondary" center={false} />
    </Row>
  );
}

/**
 * 전체 화면 설문 머리(G4 A 헤더와 같은 높이: 위 8 + 줄 56). 왼쪽 제목 title 20, 오른쪽 쪽 번호, 아래 칸 진행 막대.
 * Screen top={8}과 같이 씁니다.
 */
export function PageHead({title, page, total}: {title: string; page?: number; total?: number}) {
  return (
    <Col gap="component" style={{paddingBottom: SP.block}}>
      <Row style={{minHeight: 56, justifyContent: 'space-between'}}>
        <T role="title" weight="bold" as="h1">{title}</T>
        {page !== undefined && total && <T role="caption" weight="bold" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{`${page}/${total}`}</T>}
      </Row>
      {page !== undefined && total && <Segments total={total} done={page} />}
    </Col>
  );
}

/** 불투명 바텀 시트(정한 것 10·13: 흰 바탕, 그림자 --pa-shadow-2). 위 모서리 24, 손잡이 36×5, 뒤는 32% 어둡게. */
export function Sheet({children, top = 200, footer, isDim = true, label}: {children: ReactNode; top?: number | string; footer?: ReactNode; isDim?: boolean; label: string}) {
  return (
    <>
      {isDim && <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />}
      <div role="dialog" aria-label={label} style={{position: 'absolute', insetInline: 0, bottom: 0, top, zIndex: 5, borderRadius: '24px 24px 0 0', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-2)', display: 'flex', flexDirection: 'column'}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '8px auto 0', flexShrink: 0}} />
        <div style={{flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>{children}</div>
        {footer && <Row gap="chips" style={{padding: SP.gutter, paddingTop: SP.component, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)'}}>{footer}</Row>}
      </div>
    </>
  );
}

/**
 * 아래 버튼 한 쌍: '이전'(회색, 1) + 주 버튼(파랑, 2). 보내는 중이면 주 버튼 자리에 진행 원.
 * isStacked(글자 크게): 한 줄에 둘을 두면 '사후 설문 시작하기'가 잘려서, 주 버튼을 위 한 줄 전체로, '이전'을 아래로 내립니다.
 */
export function Pair({prev, main, isDisabled, isBusy, isStacked}: {prev?: string; main: string; isDisabled?: boolean; isBusy?: boolean; isStacked?: boolean}) {
  const mainBtn = isBusy ? <BusyButton label={`${main} 중`} /> : <Btn label={main} size="lg" isDisabled={isDisabled} />;
  if (isStacked) {
    return (
      <Col gap="chips" style={{flex: 1}}>
        {isBusy ? mainBtn : <WrapButton label={main} isDisabled={isDisabled} />}
        {prev && <WrapButton label={prev} kind="secondary" />}
      </Col>
    );
  }
  return (
    <Row gap="chips" style={{flex: 1}}>
      {prev && <div style={{flex: 1}}><Btn label={prev} kind="secondary" size="lg" /></div>}
      <div style={{flex: 2}}>{mainBtn}</div>
    </Row>
  );
}
/**
 * 글자 크게(200%)용 큰 버튼: 높이는 52부터 글 줄 수만큼 늘고, 글은 낱말 단위로 줄을 바꿔요(잘리지 않음).
 * 운영 Button(Astryx)은 한 줄 말줄임이라, 이 모양을 쓰려면 버튼에 '두 줄 허용'을 더해야 해요(remaining).
 */
export function WrapButton({label, kind = 'primary', isDisabled}: {label: string; kind?: 'primary' | 'secondary'; isDisabled?: boolean}) {
  const isMain = kind === 'primary';
  const tap = useTap('button');
  return (
    <motion.button type="button" disabled={isDisabled} whileTap={isDisabled ? undefined : tap}
      style={{width: '100%', minHeight: 'var(--pa-button-lg-height)', paddingBlock: SP.component, paddingInline: SP.gutter, borderRadius: 'var(--pa-radius-button-lg)', border: 0,
        backgroundColor: isMain ? 'var(--color-accent)' : 'var(--pa-color-button-neutral)', color: isMain ? 'var(--color-on-accent)' : 'var(--color-text-primary)', opacity: isDisabled ? 0.4 : 1,
        fontSize: 'var(--pa-text-label-size)', lineHeight: 'var(--pa-text-label-leading)', fontWeight: 700, whiteSpace: 'normal', wordBreak: 'keep-all', textAlign: 'center'}}>
      {label}
    </motion.button>
  );
}

export function BusyButton({label}: {label: string}) {
  return (
    <div role="status" aria-label={label} style={{height: 'var(--pa-button-lg-height)', borderRadius: 'var(--pa-radius-button-lg)', backgroundColor: 'var(--color-accent)', opacity: 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Spinner size={20} />
    </div>
  );
}

/**
 * 실패 안내 세 마디(정한 것 10): 무엇이 안 됐는지 → 바뀐 것 없음 → 다시 하는 방법.
 * 글은 G4 A 대화 오류와 같은 짜임(error 16 + body 14 B 빨강 제목, 마침표 없음 + body 14 회색). 버튼 바로 위에 놓여 회색 안내 상자(모서리 12, 안쪽 12)로 묶어요.
 */
export function FailLine({what, kept, how}: {what: string; kept: string; how?: string}) {
  return (
    <Row gap="chips" align="flex-start" style={{padding: SP.component, borderRadius: 'var(--pa-radius-field)', backgroundColor: 'var(--color-background-muted)'}}>
      <AppIcon name="error" size="sm" tone="critical" style={{marginTop: 3, flexShrink: 0}} />
      <Col gap="tight">
        <T role="body" weight="bold" tone="critical" isMultiline>{what.replace(/\.$/, '')}</T>
        <T role="body" tone="secondary" isMultiline>{how ? `${kept} ${how}` : kept}</T>
      </Col>
    </Row>
  );
}

/** 칸 진행 막대(섹션 3칸, 사후 2칸 등). 지난 칸과 지금 칸은 파랑, 남은 칸은 회색. */
export function Segments({total, done, style}: {total: number; done: number; style?: CSSProperties}) {
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label={`${total}개 중 ${done}번째`} style={{display: 'flex', gap: SP.tight, ...style}}>
      {Array.from({length: total}, (_, i) => (
        <span key={i} style={{flex: 1, height: 4, borderRadius: 4, backgroundColor: i < done ? 'var(--color-accent)' : 'var(--color-background-muted)', transition: COLOR_TR}} />
      ))}
    </div>
  );
}

/** 아이콘 원(40, 회색 바탕). 기능 예시·끝 화면 줄 앞에 씁니다. */
export function IconDisc({icon, tone = 'secondary', size = 40}: {icon: AppIconName; tone?: 'secondary' | 'accent' | 'onAccent'; size?: number}) {
  return (
    <span aria-hidden style={{width: size, height: size, borderRadius: size, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: COLOR_TR, backgroundColor: tone === 'onAccent' ? 'var(--color-accent)' : tone === 'accent' ? 'var(--color-accent-muted)' : 'var(--color-background-muted)'}}>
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
