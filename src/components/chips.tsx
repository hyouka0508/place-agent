/**
 * 칩입니다. 피그마 A~F 화면에 나오는 칩을 종류별로 정리했습니다.
 *
 * StatusChip (Astryx Token, 누를 수 없음)
 * - done: 완료, 수락, 반영 (연한 파랑 바탕, 파란 글자 12 Bold)
 * - waiting: 대기 (회색 바탕, #555 글자 12 Bold)
 * - warning: 후보 3곳 중 2곳 (연한 주황 바탕, 주황 글자)
 * - condition: 조건 4개 중 4개 충족 (흰 바탕에 선, #444 글자 12 Medium)
 * - rank: 1순위, 내 투표 (파란 바탕, 흰 글자 11 Bold)
 * - rankSoft: 2순위, 3순위, 순위 올라감, 새 후보 (연한 파랑 바탕, 파란 글자 11 Bold)
 * - rankDown: 순위 내려감 (회색 바탕, #555 글자 11 Bold)
 * - pref: 불러온 내 취향 (연한 파랑 바탕, 파란 글자 11 Bold, 높이 25)
 * - map, mapCenter: 지역 카드 지도 위 이름표 (흰 바탕 / 초록 바탕, 글자 11 Bold, 높이 21)
 * - mapFirst: 후보 지도의 1순위 이름표 (파란 바탕, 흰 글자)
 *
 * ChoiceChips (Astryx ToggleButtonGroup, 누르면 선택)
 * - 높이 36, 모서리 999, 글자 14. 고르면 연한 파랑 바탕에 파란 선과 파란 글자로 바뀝니다.
 *
 * 색과 크기는 팀 테마(token, toggle-button)에서 정합니다.
 */
import type {ReactNode} from 'react';
import {ToggleButton, ToggleButtonGroup} from '@astryxdesign/core/ToggleButton';
import {Token} from '@astryxdesign/core/Token';

export type StatusChipKind =
  | 'done'
  | 'waiting'
  | 'warning'
  | 'condition'
  | 'rank'
  | 'rankSoft'
  | 'rankDown'
  | 'pref'
  | 'map'
  | 'mapCenter'
  | 'mapFirst';

const CHIP_STYLES = {
  done: {color: 'blue', size: 'md'},
  waiting: {color: 'gray', size: 'md'},
  warning: {color: 'warning', size: 'md'},
  condition: {color: 'outline', size: 'md'},
  rank: {color: 'accent', size: 'sm'},
  rankSoft: {color: 'blue', size: 'sm'},
  rankDown: {color: 'gray', size: 'sm'},
  pref: {color: 'pref', size: 'sm'},
  map: {color: 'map', size: 'sm'},
  mapCenter: {color: 'mapCenter', size: 'sm'},
  mapFirst: {color: 'mapFirst', size: 'sm'},
} as const satisfies Record<StatusChipKind, {color: string; size: 'sm' | 'md'}>;

type StatusChipProps = {
  label: string;
  kind: StatusChipKind;
};

export function StatusChip({label, kind}: StatusChipProps) {
  const style = CHIP_STYLES[kind];
  return <Token label={label} color={style.color} size={style.size} />;
}

export type ChoiceOption = {
  value: string;
  label: string;
  /** 글자 대신 보여 줄 내용입니다. 예: 이름 옆에 체크 표시 */
  content?: ReactNode;
};

type ChoiceChipsProps = {
  /** 화면 읽기 프로그램이 읽는 묶음 이름입니다. 예: '빼는 이유' */
  label: string;
  options: ChoiceOption[];
} & (
  | {type: 'single'; value: string | null; onChange: (value: string | null) => void}
  | {type: 'multiple'; value: string[]; onChange: (value: string[]) => void}
);

export function ChoiceChips(props: ChoiceChipsProps) {
  const {label, options} = props;
  const buttons = options.map((option) => (
    <ToggleButton key={option.value} value={option.value} label={option.label} size="sm">
      {option.content}
    </ToggleButton>
  ));
  // Astryx는 type에 따라 value의 모양(글 하나 / 글 목록)이 다르므로 두 경우를 나눠서 그립니다.
  if (props.type === 'single') {
    return (
      <ToggleButtonGroup label={label} type="single" value={props.value} onChange={props.onChange} size="sm">
        {buttons}
      </ToggleButtonGroup>
    );
  }
  return (
    <ToggleButtonGroup label={label} type="multiple" value={props.value} onChange={props.onChange} size="sm">
      {buttons}
    </ToggleButtonGroup>
  );
}
