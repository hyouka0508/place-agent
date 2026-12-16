/**
 * G12 설문 패널(StudyPanel·SurveyGate·사후 설문) — 배치만. 명세 §4 G12, 추천 A.
 * 문항 글, 보기 글, 척도 수, 순서는 src/survey/study.ts를 그대로 불러와 씁니다(복사해서 고치지 않음).
 * 버튼 글('이전', '다음', '완료', '설문 제출하기', '다시 제출하기')과 오류 글도 지금 것을 그대로 둡니다(설문 기록 비교).
 * 척도 양 끝 말고는 이름이 없으므로 가운데 점수에 뜻을 지어 붙이지 않습니다.
 */
import type {ReactNode} from 'react';
import {questions, sections, type Section} from '../../../survey/study';
import type {SurveyItem} from '../../../survey/types';
import {AppIcon} from '../../index';
import {AgentSays, Btn, Col, InfoRow, Mark, MockCard, Row, SP, T, TextBtn} from '../_shared/parts';
import {HUBS} from '../_fixtures/data';
import type {Group} from '../types';
import {Chat, Spinner, Turn} from './_polish';

const REGION = questions('region');
const POST = questions('post');
const HUB = HUBS[0];

/** 설문 뒤에 보이는 방금 본 화면(지역 카드 위쪽). 시트 위로 카드 머리가 보이게 둡니다. */
function Behind() {
  return (
    <Chat placeholder="다른 지역이 좋으면 말해 주세요" anchor="top">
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

function scaleOf(item: SurveyItem) {
  const [low, high] = item.options ?? [];
  return {low: low?.replace(/^\d+ /, ''), high: high?.replace(/^\d+ /, '')};
}

/** 세로 척도(R38): 줄 52, 왼쪽 점수와 양 끝 이름, 오른쪽 동그라미. 고른 줄은 회색 바탕. */
function VerticalScale({item, picked}: {item: SurveyItem; picked?: number}) {
  const {low, high} = scaleOf(item);
  return (
    <div role="radiogroup" aria-label={item.ko}>
      {[1, 2, 3, 4, 5].map((n) => {
        const name = n === 1 ? low : n === 5 ? high : undefined;
        const isOn = picked === n;
        return (
          <Row key={n} gap="component" style={{minHeight: 52, paddingInline: SP.component, borderRadius: 'var(--pa-radius-field)', backgroundColor: isOn ? 'var(--color-background-muted)' : undefined}}>
            <span role="radio" aria-checked={isOn} aria-label={`${n}점${name ? `, ${name}` : ''}`} style={{display: 'contents'}}>
              <T role="label" weight="bold" style={{width: 16, fontVariantNumeric: 'tabular-nums'}}>{n}</T>
              <T role="body" tone="secondary" style={{flex: 1}}>{name ?? ''}</T>
              <Mark isOn={isOn} />
            </span>
          </Row>
        );
      })}
    </div>
  );
}

type PanelOpts = {section: Section; index: number; picked?: number; busy?: boolean; error?: boolean};
function PanelA({section, index, picked, busy, error}: PanelOpts) {
  const items = questions(section);
  const item = items[index];
  const last = index === items.length - 1;
  const label = error ? '다시 제출하기' : !last ? '다음' : section === 'remind' ? '사후 설문 시작하기' : '완료';
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Behind />
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />
      <div role="dialog" aria-label={`${sections[section]} 설문`} style={{position: 'absolute', insetInline: 0, bottom: 0, top: 180, zIndex: 5, borderRadius: '24px 24px 0 0', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', display: 'flex', flexDirection: 'column'}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '8px auto 0'}} />
        <Row style={{paddingInline: SP.gutter, paddingTop: SP.chips, justifyContent: 'space-between'}}>
          <Row gap="chips">
            <T role="caption" weight="bold" tone="secondary">{sections[section]} 설문</T>
            <T role="caption" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{index + 1} / {items.length}</T>
          </Row>
          <button type="button" aria-label="설문 접기" aria-expanded style={{minHeight: 'var(--pa-touch-target)', display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 0, padding: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--pa-text-body-size)', fontWeight: 700}}>
            접기 <AppIcon name="chevronDown" size="sm" tone="secondary" />
          </button>
        </Row>
        <Col style={{flex: 1, paddingInline: SP.gutter, paddingTop: SP.chips}}>
          <T role="subtitle" weight="bold" as="h2" isMultiline>{item.ko}</T>
          {index === 0 && <T role="caption" tone="secondary" style={{marginTop: SP.text}}>접으면 방금 본 화면을 다시 볼 수 있어요.</T>}
          <div style={{marginTop: SP.block}}><VerticalScale item={item} picked={picked} /></div>
          {error && <T role="body" tone="critical" isMultiline as="p" style={{marginTop: SP.component}}>답변을 저장하지 못했어요. 연결을 확인하고 다시 제출해 주세요.</T>}
        </Col>
        <Row gap="chips" style={{padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)'}}>
          {index > 0 && <div style={{flex: 1}}><Btn label="이전" kind="secondary" size="lg" /></div>}
          <div style={{flex: 2}}>
            {busy ? (
              <div aria-label="보내는 중" style={{height: 52, borderRadius: 'var(--pa-radius-button-lg)', backgroundColor: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Spinner size={20} /></div>
            ) : (
              <Btn label={label} size="lg" isDisabled={!picked} />
            )}
          </div>
        </Row>
      </div>
    </div>
  );
}

/** 사후 설문(전체 화면). 1쪽은 기능 고르기, 2쪽은 문항 4개. */
function PostA({page, picked = []}: {page: 0 | 1; picked?: string[]}) {
  const items = page === 0 ? POST.slice(0, 1) : POST.slice(1);
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Col gap="text" style={{padding: SP.gutter, paddingTop: SP.block}}>
        <Row style={{justifyContent: 'space-between'}}>
          <T role="caption" weight="bold" tone="secondary">사후 설문</T>
          <T role="caption" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{page + 1} / 2</T>
        </Row>
      </Col>
      <div style={{flex: 1, overflow: 'hidden', paddingInline: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.section}}>
        {items.map((item) => (
          <Col key={item.id} gap="component">
            <T role="subtitle" weight="bold" as="h2" isMultiline>{item.ko}</T>
            {item.type === 'multi' ? (
              <Col>
                {item.options!.map((o) => (
                  <Row key={o} gap="component" style={{minHeight: 52, paddingInline: SP.component, borderRadius: 'var(--pa-radius-field)', backgroundColor: picked.includes(o) ? 'var(--color-background-muted)' : undefined}}>
                    <T role="label" style={{flex: 1}}>{o}</T>
                    <span role="checkbox" aria-checked={picked.includes(o)} aria-label={o} style={{display: 'contents'}}><Mark isOn={picked.includes(o)} /></span>
                  </Row>
                ))}
              </Col>
            ) : (
              <HorizontalCompact item={item} />
            )}
          </Col>
        ))}
      </div>
      <Row gap="chips" style={{padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)'}}>
        {page === 1 && <div style={{flex: 1}}><Btn label="이전" kind="secondary" size="lg" /></div>}
        <div style={{flex: 2}}><Btn label={page === 0 ? '다음 문항 보기' : '설문 제출하기'} size="lg" isDisabled={page === 0 && !picked.length} /></div>
      </Row>
    </div>
  );
}

/** 한 쪽에 문항이 여럿일 때는 세로 목록이 길어져서 지금처럼 가로 5칸을 쓰되 높이 44와 양 끝 이름을 지킵니다. */
function HorizontalCompact({item}: {item: SurveyItem}) {
  const {low, high} = scaleOf(item);
  return (
    <Col gap="text">
      <div role="radiogroup" aria-label={item.ko} style={{display: 'flex', gap: SP.chips}}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} role="radio" aria-checked={false} aria-label={`${n}점${n === 1 ? `, ${low}` : n === 5 ? `, ${high}` : ''}`}
            style={{flex: 1, height: 'var(--pa-touch-target)', borderRadius: 'var(--pa-radius-field)', border: '1px solid var(--color-border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>{n}</span>
        ))}
      </div>
      <Row style={{justifyContent: 'space-between'}}><T role="caption" tone="secondary">{low}</T><T role="caption" tone="secondary">{high}</T></Row>
    </Col>
  );
}

/* ---------- B 구조 재편: 한 화면 한 문항, 고르면 넘어감 ---------- */

function OnePerScreenB() {
  const item = REGION[0];
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <div aria-hidden style={{height: 4, backgroundColor: 'var(--color-background-muted)', margin: SP.gutter, borderRadius: 4}}>
        <div style={{width: '33%', height: '100%', backgroundColor: 'var(--color-accent)', borderRadius: 4}} />
      </div>
      <Col gap="block" style={{paddingInline: SP.gutter, paddingTop: SP.section}}>
        <T role="caption" weight="bold" tone="secondary">{sections.region} 설문 · 1 / 3</T>
        <T role="title" weight="bold" as="h1" isMultiline>{item.ko}</T>
        <VerticalScale item={item} />
        <T role="caption" tone="secondary">고르면 다음 문항으로 넘어가요.</T>
      </Col>
    </div>
  );
}

/* ---------- C 대담: 엄지 두 가지 + 이유 칩 ---------- */

function ThumbsC() {
  const item = REGION[0];
  const Thumb = ({label, icon}: {label: string; icon: ReactNode}) => (
    <Col gap="text" style={{flex: 1, alignItems: 'center', paddingBlock: SP.block, borderRadius: 'var(--radius-page, 16px)', border: '1px solid var(--color-border)'}}>
      {icon}
      <T role="label" weight="bold">{label}</T>
    </Col>
  );
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Behind />
      <div role="dialog" aria-label="빠른 설문" style={{position: 'absolute', insetInline: 0, bottom: 0, zIndex: 5, borderRadius: '24px 24px 0 0', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.block}}>
        <T role="label" weight="bold" as="h2" isMultiline>{item.ko}</T>
        <Row gap="component">
          <Thumb label="좋아요" icon={<AppIcon name="thumbUp" size="lg" tone="accent" />} />
          <Thumb label="별로예요" icon={<span style={{transform: 'rotate(180deg)', display: 'inline-flex'}}><AppIcon name="thumbUp" size="lg" tone="secondary" /></span>} />
        </Row>
        <TextBtn label="건너뛰기" tone="secondary" />
      </div>
    </div>
  );
}

export const group: Group = {
  id: 'g12',
  title: '설문 패널',
  pick: 'A',
  why: '문항·보기·척도·순서는 그대로 두고, 척도를 세로 목록(줄 52)으로 바꿔 누르기 쉽게 하고, 진행을 "1 / 3" 숫자로만 보여 줘요. 시트 위로 방금 본 카드 머리가 보여요.',
  now: ['g12-survey'],
  caution: '설문은 오늘 실사용 중이라 문항 글은 시안에서도 바꾸지 않았어요. 척도 방향(가로 → 세로)을 바꾸면 지난 응답과 비교에 영향이 없는지 연구 쪽 확인이 먼저예요.',
  variants: [
    {
      key: 'A',
      idea: '불투명 시트, 위에 "중간 장소 설문 1 / 3"과 접기, 문항 18/24, 세로 척도 5줄',
      refs: 'R37, R38, R39',
      risk: '척도 방향이 바뀌어 연구 쪽 확인이 필요해요',
      render: () => <PanelA section="region" index={0} />,
      states: [
        {label: '고름(4점)', render: () => <PanelA section="region" index={0} picked={4} />},
        {label: '마지막 문항', render: () => <PanelA section="region" index={2} picked={5} />},
        {label: '보내는 중', render: () => <PanelA section="region" index={2} picked={5} busy />},
        {label: '보내기 실패', render: () => <PanelA section="region" index={2} picked={5} error />},
        {label: '사후 설문 첫 화면', render: () => <PostA page={0} picked={['중간 장소 추천', '식당 추천 근거']} />},
        {label: '사후 설문 2쪽', render: () => <PostA page={1} />},
      ],
    },
    {
      key: 'B',
      idea: '한 화면에 한 문항, 고르면 다음 문항으로 넘어감',
      refs: 'R37',
      risk: '응답 방식이 달라져 오늘 설문과 비교할 수 없어요(다음 회차용)',
      render: () => <OnePerScreenB />,
    },
    {
      key: 'C',
      idea: '엄지 위·아래 두 가지 빠른 답',
      refs: 'R39',
      risk: '5점 척도가 바뀌어 이번 연구에서는 쓸 수 없어요',
      render: () => <ThumbsC />,
    },
  ],
};
