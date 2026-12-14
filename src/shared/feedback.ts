/** 응답하지 않은 항목은 비워 둡니다. 0은 해당 단계를 경험하지 않았다는 명시적인 답입니다. */
export const RATINGS = [
  {key: 'ease', title: '이번에 맡은 일을 끝내기가 어땠나요?', low: '매우 어려웠어요', high: '매우 쉬웠어요'},
  {key: 'clarity', title: '다음에 내가 할 일이 얼마나 분명했나요?', low: '전혀 몰랐어요', high: '매우 분명했어요'},
  {key: 'fit', title: '추천한 장소가 내 조건에 얼마나 맞았나요?', low: '전혀 안 맞았어요', high: '매우 잘 맞았어요'},
] as const;
export const COMMENT = '가장 기억에 남는 순간은 언제였나요? 그때 어떤 생각이 들었나요?';
export type RatingKey = (typeof RATINGS)[number]['key'];
export type Feedback = Partial<Record<RatingKey, number>> & {comment?: string};

export function ratingText(value?: number) {
  if (value === undefined) return '미응답';
  return value === 0 ? '경험하지 않음' : `${value} / 5`;
}
