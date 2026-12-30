# 별빛 공방 (Starlight Forge)

101층 탑을 오르는 장인의 모바일 쿼터뷰 액션 RPG. Phaser 3 + Vite.

## 실행
```bash
npm install
npm run dev      # 개발 서버 (같은 와이파이의 폰에서 주소로 접속 가능)
npm run build    # dist/ 에 배포용 파일 생성
npm test         # 데이터·지도 생성 검사
npm run smoke    # 헤드리스 크롬으로 화면 비율별 스크린샷 + 오류 확인
```

## 층 진행
마을(안전) → 들판 → 던전(방 여러 개) → 보스방 → **보스를 쓰러뜨리면 보스방 가운데에 다음 층 계단이 생김** → 다음 층 마을.
한 번 연 층은 마을의 **층 이동석**에서 바로 갈 수 있다. 화면 위 목표 안내의 **길찾기** 버튼은 다음 목표까지 자동으로 걸어간다.

자세한 구조는 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), 그림 규칙은 [docs/ART_STYLE.md](docs/ART_STYLE.md), 앞으로 할 일은 [docs/ROADMAP.md](docs/ROADMAP.md).
