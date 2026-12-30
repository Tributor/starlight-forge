// 게임 전역 상수. 숫자를 여기 모아 두면 밸런스 조정이 쉽다.
export const TILE_W = 64;   // 아이소 타일 가로(px)
export const TILE_H = 32;   // 아이소 타일 세로(px)
export const SAVE_KEY = 'starlight-forge/v1';
export const MAX_LEVEL = 1000;
export const MAX_FLOOR = 101;
export const FONT = '"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';

// 스프라이트 시트 규격 (docs/ART_STYLE.md 와 같아야 함)
export const SPRITE = {
  cell: 256,           // 한 프레임 크기(px)
  scale: 0.5,          // 게임 안 표시 배율 (셀 256 → 128px)
  dirs: ['s', 'se', 'e', 'ne', 'n'], // 시트의 행 순서. sw/w/nw 는 좌우 반전
  actions: { idle: 8, walk: 10, attack: 10, atk2: 10, atk3: 10, chop: 8, mine: 8, pick: 8, hurt: 4, death: 8 }
};

export const COLORS = {
  hp: 0xff5a6e, mp: 0x5ab8ff, exp: 0xffd166,
  grade: ['#b7c0cc', '#4fd27a', '#4d9cff', '#b36bff', '#ffa31a', '#ff4d6d']
};
