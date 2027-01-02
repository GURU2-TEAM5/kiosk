# 키오스크 연습 웹페이지

식당 가로형, 카페 세로형 키오스크 주문을 집에서 연습하는 웹페이지입니다. (구루 5팀)

로그인은 없습니다. 설정, 포인트, 캐릭터는 서버가 아니라 사용자의 브라우저에만 저장합니다.

## 🚀 시작하기

Node.js 22.12 이상(22.x) 또는 24.x가 필요합니다.

```bash
npm ci
cp .env.example .env
npm run dev
```

| 명령              | 하는 일                                    |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | 개발 서버 실행 (http://localhost:5173)     |
| `npm run check`   | 서식, 린트, 테스트, 빌드 검사 (PR 전 실행) |
| `npm run format`  | 코드 서식 맞추기                           |
| `npm run test`    | 테스트 실행                                |
| `npm run preview` | 빌드한 결과 확인 (`npm run build` 다음에)  |

## 🍱 식당 메뉴

메뉴 15개의 이름, 가격, 옵션은 `src/lib/restaurantMenu.ts`에, 사진은 `public/menu/`에 있습니다. 이름과 가격은 모두 지어낸 값이며, 실제 식당의 메뉴와 사진을 옮기지 않습니다. 사진 15장 중 14장은 Gemini로 만들었고, `beef-bowl.webp`는 내려받은 사진입니다.

미션은 `src/utils/mission.ts`가 메뉴를 무작위로 묶어 만듭니다.

## 🐻 스테이지와 등급

| 점수 | 등급      | 열리는 단계 | 미션           | 대기 인원                          | 제한시간         |
| ---- | --------- | ----------- | -------------- | ---------------------------------- | ---------------- |
| 0    | 첫 손님   | 1           | 1가지, 1개     | 없음                               | 없음             |
| 300  | 단골 손님 | 2           | 2가지, 1~2개   | 터치가 없는 60초 1명 그 이후에는 팝업 않뜸 | 없음             |
| 600  | 단골 손님 | 3           | 2~3가지, 1~2개 | 40초마다 1명, 최대 5명             | 3분 (1분 더하기) |
| 900  | 주문 달인 | 모두        |                |                                    |                  |

- 성공하면 100점입니다. 지금 단계에서만 점수를 주고, 실패해도 깎지 않습니다.
- 대기 팝업이 떠 있는 동안에는 제한시간이 멈춥니다.
- 단계 규칙은 `src/lib/stages.ts`, 등급은 `src/lib/ranks.ts`에서 고칩니다. 점수 기준을 바꾸면 두 파일을 함께 고치세요.

**발표용으로 점수 채우기:** 브라우저에서 F12를 누르고 Console에 아래를 입력하면 800점이 됩니다. 한 번만 성공하면 주문 달인 팝업이 나옵니다.

```js
localStorage.setItem('kiosk-progress', '{"state":{"points":800},"version":0}')
location.reload()
```

## 🧰 기술 스택

React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, axios, Zustand, Vitest

TypeScript는 6.0.x를 씁니다. `typescript-eslint`가 7.x를 지원할 때까지 올리지 마세요.

## 🔥 커밋 규칙

type은 소문자로 통일합니다.

| 커밋 타입     | 설명                           |
| ------------- | ------------------------------ |
| ✨ `feat`     | 새로운 기능 추가               |
| 🐞 `fix`      | 버그/오류 수정                 |
| 📃 `docs`     | 문서 수정 (README 등)          |
| 🔨 `refactor` | 코드 리팩토링 (기능 변경 없음) |
| 🧪 `test`     | 테스트 코드 추가/수정          |
| 🎨 `ui`       | 디자인 및 사용성 수정          |
| ⚙️ `setting`  | 기본 세팅 작업                 |

```bash
git commit -m "feat: 메뉴 카드 컴포넌트 추가"
git commit -m "fix: 쿠폰 팝업이 닫히지 않는 오류 수정"
```

## 📁 폴더 구조

```
src/
  api/          # axios 인스턴스/요청 함수
  components/   # UI 컴포넌트 (도메인별 폴더 포함)
  hooks/        # 커스텀 훅
  layouts/      # 레이아웃
  lib/          # 공용 유틸 (cn 등), 고정 데이터
  pages/        # 라우트 단위 페이지
  query/        # TanStack Query 설정
  stores/       # 전역 상태관리 (Zustand)
  styles/       # 전역 스타일
  types/        # 전역 타입 (UI 모델)
  utils/        # 공용 유틸 함수 (formatPrice 등)
```

`src` 안의 파일은 `@/`로 불러옵니다. 예: `import { cn } from '@/lib/cn'`

## 🎯 작업 루틴

`main` 보호 규칙(직접 push 금지, PR·리뷰 요구)만 걸어 둡니다.

### 1. 작업 시작 전 (최신화)

```bash
git checkout main
git pull --rebase origin main
```

### 2. 작업 브랜치 생성

```bash
git checkout -b feat/짧은-작업설명
```

### 3. 작업 후 커밋 & 푸시

```bash
git add .     # 필요하면 git add file명 으로 특정 파일만 추가해도 됨
git commit -m "feat: 자세한 내용 적기"
git push -u origin feat/짧은-작업설명
```

### 4. PR 생성

`feat/짧은-작업설명` → `main` 으로 PR 생성 (

### 5. 리뷰 & 머지

```jsx
git checkout main
git pull --rebase origin main
git branch -d feat/짧은-작업설명
```

## 🔒 보안

- .env 및 민감정보는 절대 커밋 금지
- 공유가 필요한 환경변수는 .env.example에서 키 형태로만 관리합니다.
