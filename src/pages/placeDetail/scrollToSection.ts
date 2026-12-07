/**
 * 음식점 상세 화면 안에서 한 구역이 탭 줄 바로 아래에 오도록 화면을 넘깁니다(예: 메뉴 분류 칩을 누르면 그 분류로).
 * CLAUDE.md에 적은 대로 scrollIntoView 대신 가장 가까운 넘기는 영역의 scrollTo를 씁니다.
 * 탭 줄은 PlaceDetailScreen에서 data-place-tabbar로 표시해 두었습니다.
 */
export function scrollToSection(element: HTMLElement | null) {
  if (!element) return;
  let scroller = element.parentElement;
  while (scroller && !/(auto|scroll)/.test(getComputedStyle(scroller).overflowY)) {
    scroller = scroller.parentElement;
  }
  if (!scroller) return;
  const tabBar = scroller.querySelector<HTMLElement>('[data-place-tabbar]');
  const offset = tabBar ? tabBar.getBoundingClientRect().height : 0;
  const top = element.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - offset;
  scroller.scrollTo({top, behavior: 'smooth'});
}
