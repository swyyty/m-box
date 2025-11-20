# 기억상자 프로젝트 (Phase 1 & 4 MVP)

다크 테마 기반의 타임캡슐·소셜 경험을 제공하는 웹뷰 최적화 React + Vite 애플리케이션입니다. Phase 1(MVP)와 Phase 4(소셜 공유)를 우선 구현하며, Supabase · Pixabay · Toss 정기 구독 훅을 연동할 준비를 마칩니다.

## 핵심 기능 개요

- **이메일 기반 Supabase 인증** 및 토스 앱 동의 연동 스텁
- **타임캡슐 작성/봉인 흐름**: 픽사베이 테마 이미지 선택 → 텍스트 입력 → 저장/봉인 및 개봉일 지정
- **메인 타임라인**: 이벤트 필터, 작성/개봉일 뱃지, 삭제·수정·공유·저장 액션바
- **소셜 피드**: 공개 범위별 공유, 공감/댓글 상호작용
- **다크 모드 기본 & 라이트 토글**: 모바일 퍼스트, 1~2열 반응형 이미지 그리드

## 개발 환경 준비

```bash
npm install
cp env.example .env.local # 또는 MCP를 통해 비밀키 주입
npm run dev
```

### 필수 환경 변수 (`env.example`)

- `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- `VITE_PIXABAY_API_KEY`
- `VITE_TOSS_CLIENT_KEY`, `VITE_TOSS_SECRET_KEY`
- `VITE_ENABLE_LIGHT_MODE` (기본 다크 모드 유지 여부)

## 폴더 구조 하이라이트

- `src/lib/supabaseClient.ts` – Supabase 인스턴스 및 토스 허브 스텁
- `src/lib/pixabayClient.ts` – 테마 이미지 검색/캐싱
- `src/context/AuthContext.tsx` – 이메일 로그인/로그아웃, 토스 동의 스텁
- `src/services/**` – 캡슐 CRUD, 공유, 반응 서비스
- `src/pages/Timeline.tsx`, `src/pages/SocialFeed.tsx` – Phase 1 & 4 핵심 화면
- `supabase/schema.sql` – DB 테이블/정책 정의

## Supabase 세팅

1. Supabase 프로젝트 생성 후 `schema.sql` 실행
2. Auth Settings → Email OTP 활성화
3. Storage 버킷(예: `capsule-media`) 생성

## 디자인 가이드

- 기본 다크 테마 (참고 UI: 첨부 이미지)
- 라이트 모드는 헤더 토글로 선택 적용
- 이미지 그리드는 1~2열 자동 전환, 카드 안에 텍스트 오버레이 + 액션 아이콘
- 모든 수정 가능 블록에는 `// Editable:` 주석으로 커스터마이징 포인트 표시

## 테스트

```bash
npm run test
```

- Vitest + Testing Library로 인증, 캡슐 CRUD/봉인, 공유/댓글 흐름을 검증합니다.

## 향후 작업

- MCP를 통한 Supabase/Toss credential 연동
- 토스 정기 구독 UI 노출 및 정산 플로우
- 추가 페이지(FAQ, 이용약관 등) 구현
