const FOOD_ITEMS = [
  {
    id: 'krabby_patty',
    name: '게살버거',
    src: '/img/catchFood-19.png', // 이미지 경로를 확인해주세요!
    score: 20, // 좋아하는 음식 (플러스 점수)
    type: 'like',
  },
  {
    id: 'drink',
    name: '음료',
    src: '/img/catchFood-15.png',
    score: 5,
    type: 'like',
  },
  {
    id: 'ice_cream',
    name: '아이스크림',
    src: '/img/catchFood-16.png',
    score: 5,
    type: 'like',
  },
  {
    id: 'kelp_salad',
    name: '해초 샐러드',
    src: '/img/catchFood-14.png',
    score: -10, // 싫어하는 음식 (마이너스 점수)
    type: 'dislike',
  },
  {
    id: 'a spoiled hamburger',
    name: '상한 햄버거',
    src: '/img/catchFood-18.png',
    score: -20, // 싫어하는 음식 (마이너스 점수)
    type: 'dislike',
  },
  {
    id: 'french_fries',
    name: '감자튀김',
    src: '/img/catchFood-17.png',
    score: 10, 
    type: 'dislike',
  }
];

export default FOOD_ITEMS;