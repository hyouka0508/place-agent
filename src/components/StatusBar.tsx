/**
 * 화면 맨 위의 상태 표시줄 그림(9:41, 신호, 와이파이, 배터리)입니다. 402×52.
 * 데스크톱의 휴대폰 틀에서만 보여 주고, 휴대폰에서는 휴대폰의 상태 표시줄이 있으므로 그리지 않습니다.
 */
import {uiImages} from '../assets';
import {useIsPhoneScreen} from './useIsPhoneScreen';

export default function StatusBar() {
  const isPhoneScreen = useIsPhoneScreen();
  if (isPhoneScreen) return null;
  return <img src={uiImages.statusBar} alt="" width={402} height={52} />;
}
