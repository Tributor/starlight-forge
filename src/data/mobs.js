// 몬스터 기본형. art 는 스프라이트 시트 키 (그림이 없으면 자동 생성 그림으로 대체).
// ai: melee(근접 돌진) | ranged(거리 유지 후 투사체) | charger(돌진형)
export const MOBS = {
  moss:      { n: '이끼방울', hp: 28, atk: 5, spd: 1.4, exp: 6, gold: 4, r: 0.38, col: 0x8ad66b, ai: 'melee', art: 'mob_moss', drop: [['jelly', .6], ['fiber', .4]] },
  bunny:     { n: '뿔토끼', hp: 34, atk: 7, spd: 2.3, exp: 7, gold: 5, r: 0.36, col: 0xfbf7ef, ai: 'melee', art: 'mob_bunny', drop: [['leather', .5], ['fiber', .25]] },
  shroom:    { n: '버섯꼬마', hp: 42, atk: 8, spd: 1.6, exp: 8, gold: 6, r: 0.38, col: 0xff8a7a, ai: 'melee', art: 'mob_shroom', drop: [['spore', .55], ['herb', .2]] },
  frog:      { n: '호숫가 두꺼비', hp: 60, atk: 10, spd: 1.7, exp: 11, gold: 7, r: 0.44, col: 0x6fc2a5, ai: 'charger', art: 'mob_frog', drop: [['leather', .45], ['jelly', .4]] },
  bat:       { n: '솜깃 박쥐', hp: 44, atk: 12, spd: 2.8, exp: 11, gold: 8, r: 0.34, col: 0xa99be0, ai: 'melee', art: 'mob_bat', fly: true, drop: [['feather', .6]] },
  wisp:      { n: '안개 혼불', hp: 50, atk: 14, spd: 2.0, exp: 13, gold: 9, r: 0.36, col: 0x8fe6ff, ai: 'ranged', art: 'mob_wisp', fly: true, shot: 0xbff3ff, drop: [['essence', .5]] },
  fox:       { n: '달그림자 여우', hp: 85, atk: 17, spd: 3.1, exp: 17, gold: 12, r: 0.4, col: 0x6a6fb8, ai: 'charger', art: 'mob_fox', drop: [['leather', .55]] },
  golem:     { n: '광석 골렘', hp: 150, atk: 20, spd: 1.25, exp: 22, gold: 16, r: 0.52, col: 0xb9a184, ai: 'melee', art: 'mob_golem', drop: [['ore', .8]] },
  wraith:    { n: '잿빛 망령', hp: 100, atk: 24, spd: 2.0, exp: 22, gold: 16, r: 0.4, col: 0xd9d3f0, ai: 'ranged', art: 'mob_wraith', fly: true, shot: 0xe9e4ff, drop: [['essence', .3]] },
  spider:    { n: '수정 거미', hp: 130, atk: 22, spd: 2.2, exp: 25, gold: 18, r: 0.46, col: 0x8f7ad6, ai: 'ranged', art: 'mob_spider', shot: 0xf1edff, drop: [['fiber', .6]] },
  lantern:   { n: '등불 도깨비불', hp: 110, atk: 25, spd: 1.9, exp: 24, gold: 17, r: 0.36, col: 0xffb35c, ai: 'ranged', art: 'mob_lantern', fly: true, shot: 0xffd27a, drop: [['essence', .5], ['dust', .25]] },
  drake:     { n: '별비늘 도마뱀', hp: 190, atk: 28, spd: 2.0, exp: 30, gold: 22, r: 0.52, col: 0xff8f6b, ai: 'charger', art: 'mob_drake', drop: [['leather', .5], ['dust', .3]] },
  snowpup:   { n: '눈뭉치 늑대', hp: 200, atk: 36, spd: 3.2, exp: 40, gold: 30, r: 0.42, col: 0xf4f8ff, ai: 'charger', art: 'mob_snowpup', drop: [['leather', .5]] },
  frostslime:{ n: '서리방울', hp: 190, atk: 33, spd: 1.6, exp: 37, gold: 28, r: 0.42, col: 0xa9dcff, ai: 'melee', art: 'mob_frostslime', drop: [['jelly', .5]] },
  icegolem:  { n: '얼음 골렘', hp: 300, atk: 42, spd: 1.25, exp: 50, gold: 36, r: 0.56, col: 0xbfe3ff, ai: 'melee', art: 'mob_icegolem', drop: [['ore', .6]] }
};

// 변종 등급: 같은 그림을 이름·색·능력치로 바꿔 101층을 채운다
export const MOB_TIERS = [
  { k: 'n', n: '', m: 1, tint: null },
  { k: 'v', n: '변종 ', m: 1.25, tint: 0x7ee0ff },
  { k: 'e', n: '정예 ', m: 1.8, tint: 0xffd166, elite: true },
  { k: 'a', n: '고대 ', m: 2.4, tint: 0xffb35c },
  { k: 'c', n: '타락한 ', m: 3.2, tint: 0xc36bff }
];
