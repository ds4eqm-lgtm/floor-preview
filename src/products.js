// 제품 목록 파일
// 제품 하나당 중괄호 한 묶음, 묶음 사이에는 쉼표
// name    화면에 보이는 제품 이름 (모델명)
// code    주소 뒤에 ?item=코드 붙이면 그 제품이 먼저 선택됨 (영문 숫자만)
// category 색상 고르기 위 분류 탭 이름 (같은 이름끼리 한 탭에 모임, 탭 순서는 아래 CATEGORY_ORDER, 거기 없는 이름은 뒤에 목록에 처음 나온 순서)
// image   tiles 폴더의 제품 이미지 (타일 한 장을 위에서 정면으로 찍은 이미지, tiles4 가 없을 때 씀)
// planks  planks 폴더의 우드 판재 묶음 (판재 여러 장을 긴 쪽이 가로가 되게 위아래로 쌓은 이미지, 판재마다 무작위로 골라 엇갈려 깖)
// tiles4  tiles4 폴더의 무늬 4장 세트 (서로 다른 무늬 4장을 2×2로 줄눈 없이 붙인 이미지, 바닥에 4장을 무작위로 섞어 깖)
// thumb   thumbs 폴더의 작은 미리보기 이미지 (색상 고르기 칸에 보임)
// width   타일 가로 실제 길이 mm
// height  타일 세로 실제 길이 mm
// pattern grid 바둑판 시공, half 반장 엇갈림, stagger 우드 엇갈림 랜덤 시공,
//         herringbone 헤링본 시공 (image 는 헤링본으로 깔린 모습을 위에서 본 이음매 없이 반복되는 그림, width height 는 그 그림 한 장의 실제 크기 mm)
// plankW plankH 헤링본처럼 그림 한 장에 판재가 여러 장일 때 판재 한 장 크기 mm (제품 정보에 보임)
// url     제품 판매 페이지 주소 (없으면 빈칸 "")

// 분류 탭 순서 (처음 열면 맨 앞 탭의 첫 제품이 선택됨)
window.CATEGORY_ORDER = ["프리미엄600", "뉴에코홈", "프리미엄450", "프리미엄 우드"];
// 처음 예시 화면에 깔려 있을 컬러 (주소에 ?item= 이 있으면 그게 먼저)
window.DEFAULT_ITEM = "NPT16882";

window.PRODUCTS = [
  {
    name: "NEH26182",
    code: "NEH26182",
    adj: { keep: 0.5, bright: 1 },
    category: "뉴에코홈",
    image: "tiles/NEH26182.jpg",
    tiles4: "tiles4/NEH26182.jpg",
    thumb: "thumbs/NEH26182.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NEH26192",
    code: "NEH26192",
    adj: { keep: 0.5, bright: 1.1 },
    category: "뉴에코홈",
    image: "tiles/NEH26192.jpg",
    tiles4: "tiles4/NEH26192.jpg",
    thumb: "thumbs/NEH26192.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NEH26132",
    code: "NEH26132",
    category: "뉴에코홈",
    image: "tiles/NEH26132.jpg",
    tiles4: "tiles4/NEH26132.jpg",
    thumb: "thumbs/NEH26132.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NEH26142",
    code: "NEH26142",
    category: "뉴에코홈",
    image: "tiles/NEH26142.jpg",
    tiles4: "tiles4/NEH26142.jpg",
    thumb: "thumbs/NEH26142.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NEH26162",
    code: "NEH26162",
    category: "뉴에코홈",
    image: "tiles/NEH26162.jpg",
    tiles4: "tiles4/NEH26162.jpg",
    thumb: "thumbs/NEH26162.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NEH26172",
    code: "NEH26172",
    category: "뉴에코홈",
    image: "tiles/NEH26172.jpg",
    tiles4: "tiles4/NEH26172.jpg",
    thumb: "thumbs/NEH26172.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16882",
    code: "NPT16882",
    adj: { keep: 0.55, bright: 1.03 },
    category: "프리미엄600",
    image: "tiles/NPT16882.jpg",
    tiles4: "tiles4/NPT16882.jpg",
    thumb: "thumbs/NPT16882.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16992",
    code: "NPT16992",
    adj: { keep: 0.5, bright: 1 },
    category: "프리미엄600",
    image: "tiles/NPT16992.jpg",
    tiles4: "tiles4/NPT16992.jpg",
    thumb: "thumbs/NPT16992.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16272",
    code: "NPT16272",
    category: "프리미엄600",
    image: "tiles/tile-02.jpg",
    tiles4: "tiles4/NPT16272.jpg",
    thumb: "thumbs/NPT16272.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16332",
    code: "NPT16332",
    adj: { keep: 0.5, bright: 1 },
    category: "프리미엄600",
    image: "tiles/tile-07.jpg",
    tiles4: "tiles4/NPT16332.jpg",
    thumb: "thumbs/NPT16332.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16342",
    code: "NPT16342",
    category: "프리미엄600",
    image: "tiles/tile-08.jpg",
    tiles4: "tiles4/NPT16342.jpg",
    thumb: "thumbs/NPT16342.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16362",
    code: "NPT16362",
    category: "프리미엄600",
    image: "tiles/tile-10.jpg",
    tiles4: "tiles4/NPT16362.jpg",
    thumb: "thumbs/NPT16362.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16372",
    code: "NPT16372",
    category: "프리미엄600",
    image: "tiles/tile-11.jpg",
    tiles4: "tiles4/NPT16372.jpg",
    thumb: "thumbs/NPT16372.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16302",
    code: "NPT16302",
    category: "프리미엄600",
    image: "tiles/tile-04.jpg",
    tiles4: "tiles4/NPT16302.jpg",
    thumb: "thumbs/NPT16302.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16312",
    code: "NPT16312",
    category: "프리미엄600",
    image: "tiles/tile-05.jpg",
    tiles4: "tiles4/NPT16312.jpg",
    thumb: "thumbs/NPT16312.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16352",
    code: "NPT16352",
    category: "프리미엄600",
    image: "tiles/tile-09.jpg",
    tiles4: "tiles4/NPT16352.jpg",
    thumb: "thumbs/NPT16352.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16252",
    code: "NPT16252",
    category: "프리미엄600",
    image: "tiles/tile-01.jpg",
    tiles4: "tiles4/NPT16252.jpg",
    thumb: "thumbs/NPT16252.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16320",
    code: "NPT16320",
    category: "프리미엄600",
    image: "tiles/tile-06.jpg",
    tiles4: "tiles4/NPT16320.jpg",
    thumb: "thumbs/NPT16320.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16382",
    code: "NPT16382",
    category: "프리미엄600",
    image: "tiles/tile-12.jpg",
    tiles4: "tiles4/NPT16382.jpg",
    thumb: "thumbs/NPT16382.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT16282",
    code: "NPT16282",
    category: "프리미엄600",
    image: "tiles/tile-03.jpg",
    tiles4: "tiles4/NPT16282.jpg",
    thumb: "thumbs/NPT16282.jpg",
    width: 600,
    height: 600,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06312",
    code: "NPT06312",
    category: "프리미엄450",
    image: "tiles/NPT06312.jpg",
    tiles4: "tiles4/NPT06312.jpg",
    thumb: "thumbs/NPT06312.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT10132",
    code: "NPT10132",
    category: "프리미엄450",
    image: "tiles/NPT10132.jpg",
    tiles4: "tiles4/NPT10132.jpg",
    thumb: "thumbs/NPT10132.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT10272",
    code: "NPT10272",
    category: "프리미엄450",
    image: "tiles/NPT10272.jpg",
    tiles4: "tiles4/NPT10272.jpg",
    thumb: "thumbs/NPT10272.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06162",
    code: "NPT06162",
    category: "프리미엄450",
    image: "tiles/NPT06162.jpg",
    tiles4: "tiles4/NPT06162.jpg",
    thumb: "thumbs/NPT06162.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06112",
    code: "NPT06112",
    category: "프리미엄450",
    image: "tiles/NPT06112.jpg",
    tiles4: "tiles4/NPT06112.jpg",
    thumb: "thumbs/NPT06112.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06322",
    code: "NPT06322",
    category: "프리미엄450",
    image: "tiles/NPT06322.jpg",
    tiles4: "tiles4/NPT06322.jpg",
    thumb: "thumbs/NPT06322.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT02812",
    code: "NPT02812",
    category: "프리미엄450",
    image: "tiles/NPT02812.jpg",
    tiles4: "tiles4/NPT02812.jpg",
    thumb: "thumbs/NPT02812.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06142",
    code: "NPT06142",
    category: "프리미엄450",
    image: "tiles/NPT06142.jpg",
    tiles4: "tiles4/NPT06142.jpg",
    thumb: "thumbs/NPT06142.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT10262",
    code: "NPT10262",
    category: "프리미엄450",
    image: "tiles/NPT10262.jpg",
    tiles4: "tiles4/NPT10262.jpg",
    thumb: "thumbs/NPT10262.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT08212",
    code: "NPT08212",
    category: "프리미엄450",
    image: "tiles/NPT08212.jpg",
    tiles4: "tiles4/NPT08212.jpg",
    thumb: "thumbs/NPT08212.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT10102",
    code: "NPT10102",
    category: "프리미엄450",
    image: "tiles/NPT10102.jpg",
    tiles4: "tiles4/NPT10102.jpg",
    thumb: "thumbs/NPT10102.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06152",
    code: "NPT06152",
    category: "프리미엄450",
    image: "tiles/NPT06152.jpg",
    tiles4: "tiles4/NPT06152.jpg",
    thumb: "thumbs/NPT06152.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06272",
    code: "NPT06272",
    category: "프리미엄450",
    image: "tiles/NPT06272.jpg",
    tiles4: "tiles4/NPT06272.jpg",
    thumb: "thumbs/NPT06272.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06332",
    code: "NPT06332",
    category: "프리미엄450",
    image: "tiles/NPT06332.jpg",
    tiles4: "tiles4/NPT06332.jpg",
    thumb: "thumbs/NPT06332.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06122",
    code: "NPT06122",
    category: "프리미엄450",
    image: "tiles/NPT06122.jpg",
    tiles4: "tiles4/NPT06122.jpg",
    thumb: "thumbs/NPT06122.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06130",
    code: "NPT06130",
    category: "프리미엄450",
    image: "tiles/NPT06130.jpg",
    tiles4: "tiles4/NPT06130.jpg",
    thumb: "thumbs/NPT06130.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT06282",
    code: "NPT06282",
    category: "프리미엄450",
    image: "tiles/NPT06282.jpg",
    tiles4: "tiles4/NPT06282.jpg",
    thumb: "thumbs/NPT06282.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT02822",
    code: "NPT02822",
    category: "프리미엄450",
    image: "tiles/NPT02822.jpg",
    tiles4: "tiles4/NPT02822.jpg",
    thumb: "thumbs/NPT02822.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT10252",
    code: "NPT10252",
    category: "프리미엄450",
    image: "tiles/NPT10252.jpg",
    tiles4: "tiles4/NPT10252.jpg",
    thumb: "thumbs/NPT10252.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPT08242",
    code: "NPT08242",
    category: "프리미엄450",
    image: "tiles/NPT08242.jpg",
    tiles4: "tiles4/NPT08242.jpg",
    thumb: "thumbs/NPT08242.jpg",
    width: 457,
    height: 457,
    pattern: "grid",
    url: ""
  },
  {
    name: "NPW08392",
    code: "NPW08392",
    category: "프리미엄 우드",
    image: "tiles/NPW08392.jpg",
    planks: "planks/NPW08392.jpg",
    thumb: "thumbs/NPW08392.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW61212",
    code: "NPW61212",
    category: "프리미엄 우드",
    image: "tiles/NPW61212.jpg",
    planks: "planks/NPW61212.jpg",
    thumb: "thumbs/NPW61212.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW10032",
    code: "NPW10032",
    category: "프리미엄 우드",
    image: "tiles/NPW10032.jpg",
    planks: "planks/NPW10032.jpg",
    thumb: "thumbs/NPW10032.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW61222",
    code: "NPW61222",
    category: "프리미엄 우드",
    image: "tiles/NPW61222.jpg",
    planks: "planks/NPW61222.jpg",
    thumb: "thumbs/NPW61222.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW10042",
    code: "NPW10042",
    category: "프리미엄 우드",
    image: "tiles/NPW10042.jpg",
    planks: "planks/NPW10042.jpg",
    thumb: "thumbs/NPW10042.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW12012",
    code: "NPW12012",
    category: "프리미엄 우드",
    image: "tiles/NPW12012.jpg",
    planks: "planks/NPW12012.jpg",
    thumb: "thumbs/NPW12012.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW61412",
    code: "NPW61412",
    category: "프리미엄 우드",
    image: "tiles/NPW61412.jpg",
    planks: "planks/NPW61412.jpg",
    thumb: "thumbs/NPW61412.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW08452",
    code: "NPW08452",
    category: "프리미엄 우드",
    image: "tiles/NPW08452.jpg",
    planks: "planks/NPW08452.jpg",
    thumb: "thumbs/NPW08452.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  {
    name: "NPW10072",
    code: "NPW10072",
    category: "프리미엄 우드",
    image: "tiles/NPW10072.jpg",
    planks: "planks/NPW10072.jpg",
    thumb: "thumbs/NPW10072.jpg",
    width: 950,
    height: 184,
    pattern: "stagger",
    url: ""
  },
  /* 헤링본 (프리미엄 우드 맨 뒤): 기존 NPW10072, NPW10042 와 같은 제품, 시공 방법만 헤링본
     그림 한 장 = 판재 950 × 184 mm 를 45도로 깐 반복 무늬 한 칸 (가로 950×√2, 세로 184×√2×5 mm) */
  {
    name: "NPW10042(헤링본)",
    code: "NPW10042HB",
    category: "프리미엄 우드",
    image: "tiles/NPW10042HB.jpg",
    thumb: "thumbs/NPW10042HB.jpg",
    width: 1343.5,
    height: 1301.1,
    plankW: 184,
    plankH: 950,
    pattern: "herringbone",
    url: ""
  },
  {
    name: "NPW10072(헤링본)",
    code: "NPW10072HB",
    category: "프리미엄 우드",
    image: "tiles/NPW10072HB.jpg",
    thumb: "thumbs/NPW10072HB.jpg",
    width: 1343.5,
    height: 1301.1,
    plankW: 184,
    plankH: 950,
    pattern: "herringbone",
    url: ""
  }
];

// 상단 가게 이름과 저장 사진 귀퉁이에 들어가는 문구
window.SHOP = {
  name: "새로고침",
  tagline: "구매 가이드"
};
