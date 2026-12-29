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

## 🍱 가상 메뉴

식당 메뉴, 가격, 미션은 `src/lib/restaurantMenu.ts`에 있습니다. 이름과 가격은 모두 지어낸 값이며, 실제 식당의 메뉴 이름, 사진, 가격을 그대로 옮기지 않습니다.

## 🐻 등급과 대기 팝업

- 등급은 첫 손님, 단골 손님, 주문 달인 순서입니다. 점수와 기준은 `src/lib/ranks.ts`, 그림은 `public/ranks/`에 있습니다.
- 식당 주문 중 1분 동안 터치가 없으면 대기 인원 팝업이 뜹니다. 시간은 `RestaurantKiosk.tsx`의 `IDLE_MS`에서 바꿉니다.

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

## 🌿 브랜치

- `main`: 배포/최종 안정 브랜치 **(직접 push 금지)**
- `develop`: 개발 통합 브랜치 (기본 작업 브랜치)
- 작업 브랜치: `feat/#이슈번호`, `fix/#13`, `refactor/#77`, `docs/#1`

## 🎯 작업 루틴

```bash
# 1. 최신화
git checkout develop
git pull --rebase origin develop

# 2. 작업 브랜치 생성
git checkout -b feat/#이슈번호

# 3. 검사, 커밋, 푸시
npm run check
git add .
git commit -m "feat: 자세한 내용 적기"
git push -u origin feat/#이슈번호
```

4. `develop`으로 PR을 올리고 본문에 `Closes #이슈번호`를 적습니다.
5. 최소 1명이 리뷰한 뒤 merge합니다.

GitHub는 PR이 저장소의 **기본 브랜치**에 merge될 때만 이슈를 자동으로 닫습니다. 저장소 Settings에서 기본 브랜치를 `develop`으로 바꿔 두세요.

## 🔒 보안

- `.env`와 민감정보는 커밋하지 않습니다.
- 공유할 환경변수는 `.env.example`에 키 이름만 적습니다.
- `VITE_`로 시작하는 값은 배포된 화면 코드에서 누구나 볼 수 있습니다. API 비밀 키를 넣지 마세요.
