# 구조

```
src/
  main.js              Phaser 설정 (화면 크기에 맞춰 늘어나는 RESIZE 모드)
  config.js            전역 상수 (타일 크기, 스프라이트 규격, 최대 레벨·층)
  core/
    store.js           게임 상태의 단일 출처. 변경은 store.dispatch('액션', 값) 으로만
    EventBus.js        씬 ↔ DOM 화면 사이 이벤트
    rng.js             시드 고정 난수 (같은 층 = 같은 지도)
  data/                숫자·이름만 있는 데이터 (floors, mobs, items)
  systems/
    iso.js             쿼터뷰 좌표 변환, 8방향 계산
    mapgen.js          마을·들판·던전(BSP 방 + 통로 + 보스방) 생성
    pathfind.js        A* 길찾기 (길찾기 버튼)
    progression.js     레벨 곡선 (101층 = 1000레벨), 능력치, 피해 공식
    anims.js           스프라이트 시트 → 애니메이션 등록
    placeholderArt.js  그림 파일이 없을 때 쓰는 자동 생성 그림
  entities/            Actor(공통), Monster(AI·보스 패턴)
  scenes/              Boot(그림 로드) → Title → World(게임) + UI(방향 화살표)
  ui/                  DOM 화면 (HUD, 조이스틱, 버튼, 가방·층 이동·설정 창)
public/assets/         그림. manifest.json 에 등록된 시트만 불러온다
tools/art/             그림 생성·가공 스크립트 (Higgsfield → 시트)
tests/                 데이터 검사, 헤드리스 크롬 스모크 테스트
```

## 원칙
- **로직은 타일 좌표, 그리기만 화면 좌표.** 충돌·거리·AI 는 모두 타일 단위 실수로 계산한다.
- **상태 변경은 액션으로만.** 나중에 협동 서버를 붙일 때 같은 액션을 서버가 검증하고 다른 플레이어에게 돌려주면 된다 (`store.dispatch` 를 네트워크 송신으로 감싸는 방식).
- **데이터와 코드 분리.** 새 몬스터·층·아이템은 data/ 만 고치면 된다.
- **그림은 이름 규칙으로 연결.** `${키}_${동작}` 텍스처 안에 `${방향}_${번호}` 프레임. 자동 그림과 진짜 그림이 같은 규칙을 쓰므로, 시트를 manifest 에 추가하기만 하면 바뀐다.
- **글자 UI 는 DOM.** 한글이 선명하고, 세로·가로·폴더블·태블릿 비율은 CSS 로 맞춘다.

## 협동 서버를 붙일 자리
1. `core/store.js` 의 `dispatch` 를 서버로 보내고, 서버가 확정한 액션만 적용
2. 지도는 시드로 만들므로 서버는 층 번호만 알려 주면 된다
3. 몬스터 위치·체력은 방장(호스트) 브라우저가 계산해 나눠 주는 방식부터 시작
