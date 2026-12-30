// 탑 101층 설계. 각 층 = 마을(안전) → 들판 → 던전(방 여러 개 + 보스방) → 다음 층 계단.
// 1~10층은 손으로 짠 데이터, 11층부터는 구역(BANDS) 규칙으로 자동 생성한다.
import { floorLevel } from '../systems/progression.js';

export const BANDS = [
  { a: 1, b: 10, n: '바람의 초원대', theme: 'meadow' },
  { a: 11, b: 20, n: '산호 해안대', theme: 'coast' },
  { a: 21, b: 30, n: '태엽 도시대', theme: 'clock' },
  { a: 31, b: 40, n: '버섯 지하대', theme: 'fungus' },
  { a: 41, b: 50, n: '하늘 군도대', theme: 'sky' },
  { a: 51, b: 60, n: '잿빛 황무지대', theme: 'waste' },
  { a: 61, b: 70, n: '수정 사원대', theme: 'crystal' },
  { a: 71, b: 80, n: '용의 산맥대', theme: 'dragon' },
  { a: 81, b: 90, n: '별그림자 경계대', theme: 'void' },
  { a: 91, b: 100, n: '천공 대장간대', theme: 'forge' },
  { a: 101, b: 101, n: '첫 모루', theme: 'forge' }
];

// 타일 색 테마 (그림 타일이 오기 전까지 자동 생성 타일에 쓰임)
export const THEMES = {
  meadow: { ground: [0x8fd46a, 0xa2de7e, 0x86c95f], path: 0xecdcae, wall: 0x6b5a48, dunGround: [0x6c7d74, 0x77897f], dunWall: 0x3c4542 },
  lake:   { ground: [0x87d0ae, 0x9edcbe, 0x7cc4a1], path: 0xe7dcb7, wall: 0x5d6b66, dunGround: [0x5d7f86, 0x678c93], dunWall: 0x2f4247 },
  forest: { ground: [0x71bb8a, 0x63ad7d, 0x7cc493], path: 0xddd2ab, wall: 0x4d5b4a, dunGround: [0x54665a, 0x5e7064], dunWall: 0x2a352d },
  swamp:  { ground: [0x7c9a5e, 0x88a66a, 0x6f8c54], path: 0xc9c08c, wall: 0x4d4a3a, dunGround: [0x4f5c48, 0x58654f], dunWall: 0x262b22 },
  mine:   { ground: [0xcdb994, 0xdbc8a3, 0xc2ad86], path: 0xf1e5c6, wall: 0x7d6a55, dunGround: [0x6e6258, 0x786b60], dunWall: 0x3a322c },
  desert: { ground: [0xe9cf8f, 0xf1da9f, 0xdfc27f], path: 0xf6e8c2, wall: 0x9c7d52, dunGround: [0x9a8360, 0xa58e6a], dunWall: 0x5a4a33 },
  canyon: { ground: [0xe6ad8c, 0xefbf9f, 0xdca07f], path: 0xf7e0c8, wall: 0x8c5a48, dunGround: [0x7a5a52, 0x84635a], dunWall: 0x40302b },
  volcano:{ ground: [0x8a6a5e, 0x957468, 0x7f6054], path: 0xd9b39a, wall: 0x4a3530, dunGround: [0x5a3c36, 0x64443d], dunWall: 0x2a1a17 },
  snow:   { ground: [0xe9f3fb, 0xf4f9ff, 0xdbe9f5], path: 0xffffff, wall: 0x8ea6bb, dunGround: [0x9fb6c9, 0xa9c0d3], dunWall: 0x4f6274 },
  sky:    { ground: [0xbfe7c8, 0xcdeed5, 0xb2deba], path: 0xfff3d6, wall: 0x9ab0c8, dunGround: [0x8fa1bd, 0x99abc7], dunWall: 0x4c5a73 }
};

const HAND = [
  { f: 1, town: '풍차언덕 마을', field: '초록바람 들판', dun: '이끼 동굴', theme: 'meadow',
    fieldMobs: ['moss', 'bunny'], dunMobs: ['shroom', 'moss', 'bat'],
    boss: { mob: 'shroom', n: '왕포자 버섯', pat: ['summon', 'slam'], drop: 'u_moss_crown' },
    story: '시험 서버에 처음 접속한 날. 공방장 도르나가 "녹이 번지고 있어. 망치를 쥘 사람이 필요해"라며 첫 망치를 건넨다.' },
  { f: 2, town: '물안개 나루', field: '안개 호숫가', dun: '가라앉은 수로', theme: 'lake',
    fieldMobs: ['frog', 'bat', 'wisp'], dunMobs: ['frog', 'wisp', 'moss'],
    boss: { mob: 'frog', n: '호수의 왕 꾸루룩', pat: ['slam', 'summon', 'ring'] },
    story: '나루의 배들이 녹슬어 가라앉고 있다. 수로 깊은 곳에서 녹을 퍼뜨리는 무언가가 움직인다.' },
  { f: 3, town: '달그늘 마을', field: '달빛 숲', dun: '고목 뿌리굴', theme: 'forest',
    fieldMobs: ['fox', 'wisp', 'bat'], dunMobs: ['spider', 'fox', 'shroom'],
    boss: { mob: 'fox', n: '달그림자 우두머리', pat: ['charge', 'slam', 'summon'] },
    story: '달그늘의 엘프 장인들은 설계도를 잃어 활을 만들지 못한다. 고목 뿌리 아래 첫 번째 별의 모루가 잠들어 있다.' },
  { f: 4, town: '가시울타리 마을', field: '독안개 늪', dun: '늪지 마녀굴', theme: 'swamp',
    fieldMobs: ['frog', 'shroom', 'wisp'], dunMobs: ['wraith', 'shroom', 'bat'],
    boss: { mob: 'wraith', n: '늪의 혼령 군주', pat: ['ring', 'summon', 'blink'] },
    story: '흑철 연합이 늪의 약초를 몽땅 사들였다. 늪지 마녀굴의 혼령 군주가 그들과 거래한 흔적이 있다.' },
  { f: 5, town: '은망치 요새', field: '은빛 광산 고원', dun: '폐광 깊은 곳', theme: 'mine',
    fieldMobs: ['golem', 'wraith', 'bat'], dunMobs: ['spider', 'golem', 'lantern'],
    boss: { mob: 'spider', n: '수정 여왕거미', pat: ['ring', 'summon', 'slam'] },
    story: '광부 길드가 흑철 연합에 광산을 넘기기 직전이다. 폐광의 수정 여왕을 쓰러뜨리면 광맥이 다시 열린다.' },
  { f: 6, town: '모래시계 오아시스', field: '노을 사구', dun: '모래 신전', theme: 'desert',
    fieldMobs: ['bunny', 'lantern', 'golem'], dunMobs: ['wraith', 'golem', 'spider'],
    boss: { mob: 'golem', n: '황금 파수꾼', pat: ['slam', 'ring', 'charge'] },
    story: '사막의 신전에는 옛 명장이 남긴 황금 설계도가 있다는 소문. 파수꾼이 아직 그것을 지키고 있다.' },
  { f: 7, town: '별무덤 기지', field: '별무덤 협곡', dun: '어미룡의 둥지', theme: 'canyon',
    fieldMobs: ['drake', 'wraith', 'golem'], dunMobs: ['drake', 'lantern', 'spider'],
    boss: { mob: 'drake', n: '떨어진 별의 수호룡', pat: ['charge', 'ring', 'slam'] },
    story: '별조각이 떨어진 협곡. 별철을 녹이려면 어미룡의 숨결을 품은 비늘이 필요하다.' },
  { f: 8, town: '잿불 대장간촌', field: '용암 비탈', dun: '첫 대장장이 유적', theme: 'volcano',
    fieldMobs: ['lantern', 'drake', 'golem'], dunMobs: ['golem', 'lantern', 'wraith'],
    boss: { mob: 'golem', n: '첫 대장장이의 잔영', pat: ['slam', 'ring', 'summon', 'charge'] },
    story: '화산 아래 유적은 이 세계 첫 대장장이의 공방이었다. 그의 잔영이 시험을 내린다.' },
  { f: 9, town: '서리등불 마을', field: '서리꽃 설원', dun: '얼어붙은 미궁', theme: 'snow',
    fieldMobs: ['snowpup', 'frostslime', 'wisp'], dunMobs: ['icegolem', 'frostslime', 'snowpup'],
    boss: { mob: 'icegolem', n: '서리꽃 거신', pat: ['charge', 'ring', 'slam', 'summon'] },
    story: '얼어붙은 미궁 속에 감독관이 지운 설계도의 원본이 갇혀 있다.' },
  { f: 10, town: '하늘정원 도시', field: '구름 정원', dun: '회색 감독관의 탑', theme: 'sky',
    fieldMobs: ['wisp', 'bat', 'snowpup'], dunMobs: ['wraith', 'icegolem', 'lantern'],
    boss: { mob: 'wraith', n: '회색 감독관의 첫 분신', pat: ['blink', 'ring', 'summon', 'charge'] },
    story: '구름 위 정원 한가운데, 회색 감독관이 첫 분신을 내보냈다. 11층으로 가는 계단은 그 너머에 있다.' }
];

const BAND_THEMES = { coast: 'lake', clock: 'mine', fungus: 'forest', sky: 'sky', waste: 'desert', crystal: 'snow', dragon: 'volcano', void: 'swamp', forge: 'volcano', meadow: 'meadow' };
const POOL = ['moss', 'bunny', 'shroom', 'frog', 'bat', 'wisp', 'fox', 'golem', 'wraith', 'spider', 'lantern', 'drake', 'snowpup', 'frostslime', 'icegolem'];

export function bandOf(f) { return BANDS.find(b => f >= b.a && f <= b.b); }

export function getFloor(f) {
  const hand = HAND.find(h => h.f === f);
  const base = hand || autoFloor(f);
  return { ...base, lv: floorLevel(f), band: bandOf(f) };
}

function autoFloor(f) {
  const band = bandOf(f), i = f - band.a;
  const pick = (k) => POOL[(f * 7 + k * 5) % POOL.length];
  return {
    f, town: `${band.n} ${i + 1}번 거점`, field: `${band.n} 들판 ${i + 1}`, dun: `${band.n} 던전 ${i + 1}`,
    theme: BAND_THEMES[band.theme] || 'meadow',
    fieldMobs: [pick(0), pick(1), pick(2)], dunMobs: [pick(3), pick(4), pick(5)],
    boss: { mob: pick(6), n: `${f}층 수문장`, pat: ['slam', 'ring', 'summon', 'charge', 'blink'].slice(0, 2 + (f % 4)) },
    story: `${f}층. ${band.n}의 녹이 짙어진다.`,
    tierBase: Math.min(4, Math.floor((f - 1) / 20))
  };
}

export const ZONE_NAMES = { town: '마을', field: '들판', dungeon: '던전' };
