/**
 * 묶음 목록. groups/ 폴더의 g1.tsx~g13.tsx가 각자 `export const group: Group`을 내보내면 여기서 번호 순서로 모읍니다.
 * 새 묶음 파일을 더해도 이 파일은 고치지 않습니다(두 사람이 나눠 그릴 때 부딪히지 않게).
 */
import type {Group} from '../types';

const files = import.meta.glob<Group>('./g*.tsx', {eager: true, import: 'group'});

export const GROUPS: Group[] = Object.values(files).sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
