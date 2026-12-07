/**
 * 자매수산 주변 탭 사진입니다. 캡처(@2x)에서 잘라 냈습니다.
 * 파일 번호는 (가게 순서 - 1) × 4 + 사진 순서입니다. 사진 위 작성자 이름과 place+ 표시는 지우고 화면에서 다시 그립니다.
 * 사람 얼굴이 보이는 사진은 자르지 않았고, 그 자리는 null(회색 칸)입니다.
 */
import around01 from './around-01.webp';
import around02 from './around-02.webp';
import around03 from './around-03.webp';
import around04 from './around-04.webp';
import around08 from './around-08.webp';
import around09 from './around-09.webp';
import around10 from './around-10.webp';
import around11 from './around-11.webp';
import around12 from './around-12.webp';
import around13 from './around-13.webp';
import around14 from './around-14.webp';
import around15 from './around-15.webp';
import around16 from './around-16.webp';
import around17 from './around-17.webp';
import around18 from './around-18.webp';
import around19 from './around-19.webp';
import around20 from './around-20.webp';
import around21 from './around-21.webp';
import around22 from './around-22.webp';
import around23 from './around-23.webp';
import around25 from './around-25.webp';
import around26 from './around-26.webp';
import around27 from './around-27.webp';
import around28 from './around-28.webp';
import around29 from './around-29.webp';
import around30 from './around-30.webp';
import around31 from './around-31.webp';
import around32 from './around-32.webp';
import around33 from './around-33.webp';
import around34 from './around-34.webp';
import around35 from './around-35.webp';
import around36 from './around-36.webp';
import around37 from './around-37.webp';
import around38 from './around-38.webp';
import around39 from './around-39.webp';
import around40 from './around-40.webp';
import around41 from './around-41.webp';
import around42 from './around-42.webp';
import around43 from './around-43.webp';
import around44 from './around-44.webp';
import around45 from './around-45.webp';
import around46 from './around-46.webp';
import around47 from './around-47.webp';
import around49 from './around-49.webp';
import around50 from './around-50.webp';
import around51 from './around-51.webp';
import around52 from './around-52.webp';
import around53 from './around-53.webp';
import around54 from './around-54.webp';
import around55 from './around-55.webp';
import around56 from './around-56.webp';
import around57 from './around-57.webp';
import around58 from './around-58.webp';
import around59 from './around-59.webp';
import around60 from './around-60.webp';
import around61 from './around-61.webp';
import around62 from './around-62.webp';
import around63 from './around-63.webp';
import around64 from './around-64.webp';
import around65 from './around-65.webp';
import around66 from './around-66.webp';
import around67 from './around-67.webp';
import around68 from './around-68.webp';
import around69 from './around-69.webp';
import around70 from './around-70.webp';
import around71 from './around-71.webp';
import around72 from './around-72.webp';
import around73 from './around-73.webp';
import around74 from './around-74.webp';
import around75 from './around-75.webp';
import around76 from './around-76.webp';
import around77 from './around-77.webp';
import around78 from './around-78.webp';
import around79 from './around-79.webp';
import around80 from './around-80.webp';
import around81 from './around-81.webp';
import around82 from './around-82.webp';
import around83 from './around-83.webp';
import around84 from './around-84.webp';
import around85 from './around-85.webp';
import around86 from './around-86.webp';
import around87 from './around-87.webp';
import around88 from './around-88.webp';
import around89 from './around-89.webp';
import around90 from './around-90.webp';
import around91 from './around-91.webp';
import around92 from './around-92.webp';
import around93 from './around-93.webp';
import around94 from './around-94.webp';
import around95 from './around-95.webp';
import around96 from './around-96.webp';

type Photo = {src: string; alt: string};

export const aroundPhotos: Record<string, (Photo | null)[]> = {
  traga: [{src: around01, alt: '트라가 강남역점 사진 1'}, {src: around02, alt: '트라가 강남역점 사진 2'}, {src: around03, alt: '트라가 강남역점 사진 3'}, {src: around04, alt: '트라가 강남역점 사진 4'}],
  gonggamBlack: [null, null, null, {src: around08, alt: '공감블랙 신사 사진 4'}],
  udongKinoya: [{src: around09, alt: '우동키노야 강남신논현역점 사진 1'}, {src: around10, alt: '우동키노야 강남신논현역점 사진 2'}, {src: around11, alt: '우동키노야 강남신논현역점 사진 3'}, {src: around12, alt: '우동키노야 강남신논현역점 사진 4'}],
  lpZeppelin: [{src: around13, alt: 'LP바 제플린 사진 1'}, {src: around14, alt: 'LP바 제플린 사진 2'}, {src: around15, alt: 'LP바 제플린 사진 3'}, {src: around16, alt: 'LP바 제플린 사진 4'}],
  outback: [{src: around17, alt: '아웃백스테이크하우스 강남교보타워점 사진 1'}, {src: around18, alt: '아웃백스테이크하우스 강남교보타워점 사진 2'}, {src: around19, alt: '아웃백스테이크하우스 강남교보타워점 사진 3'}, {src: around20, alt: '아웃백스테이크하우스 강남교보타워점 사진 4'}],
  onsen: [{src: around21, alt: '온센 강남점 사진 1'}, {src: around22, alt: '온센 강남점 사진 2'}, {src: around23, alt: '온센 강남점 사진 3'}, null],
  odengOsaek: [{src: around25, alt: '오뎅오색 강남역점 사진 1'}, {src: around26, alt: '오뎅오색 강남역점 사진 2'}, {src: around27, alt: '오뎅오색 강남역점 사진 3'}, {src: around28, alt: '오뎅오색 강남역점 사진 4'}],
  veneti: [{src: around29, alt: '베네티 사진 1'}, {src: around30, alt: '베네티 사진 2'}, {src: around31, alt: '베네티 사진 3'}, {src: around32, alt: '베네티 사진 4'}],
  omonja: [{src: around33, alt: '오몬자 사진 1'}, {src: around34, alt: '오몬자 사진 2'}, {src: around35, alt: '오몬자 사진 3'}, {src: around36, alt: '오몬자 사진 4'}],
  mellowGarden: [{src: around37, alt: '멜로우가든 강남점 사진 1'}, {src: around38, alt: '멜로우가든 강남점 사진 2'}, {src: around39, alt: '멜로우가든 강남점 사진 3'}, {src: around40, alt: '멜로우가든 강남점 사진 4'}],
  flatNine: [{src: around41, alt: '플랫나인 사진 1'}, {src: around42, alt: '플랫나인 사진 2'}, {src: around43, alt: '플랫나인 사진 3'}, {src: around44, alt: '플랫나인 사진 4'}],
  eunhaenggol: [{src: around45, alt: '은행골 강남역점 사진 1'}, {src: around46, alt: '은행골 강남역점 사진 2'}, {src: around47, alt: '은행골 강남역점 사진 3'}, null],
  variegataAd: [{src: around49, alt: '바리에가타 신논현 사진 1'}, {src: around50, alt: '바리에가타 신논현 사진 2'}, {src: around51, alt: '바리에가타 신논현 사진 3'}, {src: around52, alt: '바리에가타 신논현 사진 4'}],
  saloon4350: [{src: around53, alt: '살룬4350 사진 1'}, {src: around54, alt: '살룬4350 사진 2'}, {src: around55, alt: '살룬4350 사진 3'}, {src: around56, alt: '살룬4350 사진 4'}],
  yeonnamToma: [{src: around57, alt: '연남토마 강남점 사진 1'}, {src: around58, alt: '연남토마 강남점 사진 2'}, {src: around59, alt: '연남토마 강남점 사진 3'}, {src: around60, alt: '연남토마 강남점 사진 4'}],
  variegata: [{src: around61, alt: '바리에가타 신논현 사진 1'}, {src: around62, alt: '바리에가타 신논현 사진 2'}, {src: around63, alt: '바리에가타 신논현 사진 3'}, {src: around64, alt: '바리에가타 신논현 사진 4'}],
  kkua: [{src: around65, alt: '꾸아 강남역CGV점 사진 1'}, {src: around66, alt: '꾸아 강남역CGV점 사진 2'}, {src: around67, alt: '꾸아 강남역CGV점 사진 3'}, {src: around68, alt: '꾸아 강남역CGV점 사진 4'}],
  midoin: [{src: around69, alt: '미도인 강남 사진 1'}, {src: around70, alt: '미도인 강남 사진 2'}, {src: around71, alt: '미도인 강남 사진 3'}, {src: around72, alt: '미도인 강남 사진 4'}],
  kobeGyukatsu: [{src: around73, alt: '고베규카츠 서울 강남점 사진 1'}, {src: around74, alt: '고베규카츠 서울 강남점 사진 2'}, {src: around75, alt: '고베규카츠 서울 강남점 사진 3'}, {src: around76, alt: '고베규카츠 서울 강남점 사진 4'}],
  soboki: [{src: around77, alt: '소보키 강남점 사진 1'}, {src: around78, alt: '소보키 강남점 사진 2'}, {src: around79, alt: '소보키 강남점 사진 3'}, {src: around80, alt: '소보키 강남점 사진 4'}],
  hansabal: [{src: around81, alt: '한사발포차 논현점 사진 1'}, {src: around82, alt: '한사발포차 논현점 사진 2'}, {src: around83, alt: '한사발포차 논현점 사진 3'}, {src: around84, alt: '한사발포차 논현점 사진 4'}],
  pub29: [{src: around85, alt: '29펍 강남역점 UK Classic 사진 1'}, {src: around86, alt: '29펍 강남역점 UK Classic 사진 2'}, {src: around87, alt: '29펍 강남역점 UK Classic 사진 3'}, {src: around88, alt: '29펍 강남역점 UK Classic 사진 4'}],
  natseonCheonjang: [{src: around89, alt: '낯선천장 논현본점 사진 1'}, {src: around90, alt: '낯선천장 논현본점 사진 2'}, {src: around91, alt: '낯선천장 논현본점 사진 3'}, {src: around92, alt: '낯선천장 논현본점 사진 4'}],
  maltHouse: [{src: around93, alt: '더몰트하우스 강남역점 사진 1'}, {src: around94, alt: '더몰트하우스 강남역점 사진 2'}, {src: around95, alt: '더몰트하우스 강남역점 사진 3'}, {src: around96, alt: '더몰트하우스 강남역점 사진 4'}],
};
