# 테스트 및 미리보기 가이드

## 🚀 개발 서버 실행 (미리보기)

### Codespaces에서 실행

**1단계: 의존성 설치**
```bash
cd /workspaces/m-box
npm install
```

**2단계: 환경 변수 설정**
```bash
# .env 파일 생성
cp env.example .env

# .env 파일 편집 (VS Code에서)
code .env
```

`.env` 파일에 다음 내용 입력:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_PIXABAY_API_KEY=your_pixabay_key
VITE_TOSS_CLIENT_KEY=your_toss_key
VITE_TOSS_SECRET_KEY=your_toss_secret
```

**3단계: 개발 서버 실행**
```bash
npm run dev
```

**4단계: 포트 포워딩**
- Codespaces가 자동으로 포트를 감지
- 포트 옆에 "포트 공개" 또는 "Open in Browser" 클릭
- 또는 터미널에 표시된 URL 클릭
- 보통 `http://localhost:5173` 또는 Codespaces URL

---

## ✅ 테스트 실행

### 단위 테스트
```bash
# 테스트 실행
npm run test

# 테스트 감시 모드
npm run test:watch
```

### 테스트 결과 확인
- 터미널에 테스트 결과 표시
- 통과/실패 확인

---

## 🔍 작동 상태 확인 체크리스트

### 1. 개발 서버 확인
- [ ] `npm run dev` 실행 성공
- [ ] 브라우저에서 페이지 로드
- [ ] 에러 없이 화면 표시

### 2. 기본 기능 확인
- [ ] 헤더 표시 (로고, 다크모드 토글, 로그인 버튼)
- [ ] 푸터 표시
- [ ] 다크모드/라이트모드 전환 작동
- [ ] 페이지 로딩 성공

### 3. API 연결 확인
- [ ] Supabase 연결 확인 (브라우저 콘솔 확인)
- [ ] Pixabay 이미지 로드 확인
- [ ] 에러 메시지 확인 (F12 → Console)

### 4. 컴포넌트 확인
- [ ] HeroSection 이미지 표시
- [ ] CapsuleComposer 표시
- [ ] CapsuleGrid 표시
- [ ] SocialFeedList 표시

---

## 🐛 문제 해결

### 개발 서버가 안 켜질 때

**1. 포트 확인**
```bash
# 포트 사용 중인지 확인
lsof -i :5173
# 또는
netstat -ano | findstr :5173
```

**2. 의존성 재설치**
```bash
rm -rf node_modules package-lock.json
npm install
```

**3. 캐시 클리어**
```bash
npm run dev -- --force
```

### 브라우저에서 안 보일 때

**1. 포트 포워딩 확인**
- Codespaces 포트 탭에서 포트 공개 확인
- 포트 옆에 "공개" 표시 확인

**2. URL 확인**
- 터미널에 표시된 URL 확인
- `https://your-codespace-url-5173.preview.app.github.dev` 형식

**3. 브라우저 콘솔 확인**
- F12 → Console 탭
- 에러 메시지 확인

### API 에러 확인

**1. 환경 변수 확인**
```bash
# .env 파일 확인
cat .env
```

**2. 브라우저 콘솔 확인**
- F12 → Console
- Network 탭에서 API 요청 확인

**3. Supabase 연결 확인**
- Supabase 대시보드에서 프로젝트 상태 확인
- API 키 확인

---

## 📊 성능 확인

### 빌드 테스트
```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 확인
npm run preview
```

### 린트 확인
```bash
# 코드 품질 확인
npm run lint
```

---

## 🎯 빠른 시작 체크리스트

1. [ ] `npm install` 실행
2. [ ] `.env` 파일 생성 및 API 키 입력
3. [ ] `npm run dev` 실행
4. [ ] 포트 포워딩으로 브라우저 열기
5. [ ] 화면 확인 및 콘솔 에러 확인

---

## 💡 팁

- **브라우저 개발자 도구**: F12로 열어서 Console, Network 탭 확인
- **핫 리로드**: 코드 수정 시 자동 새로고침
- **포트 변경**: `vite.config.ts`에서 포트 변경 가능
- **환경 변수**: `.env` 파일 수정 후 서버 재시작 필요

---

**요약**: 
1. `npm install` → 의존성 설치
2. `.env` 파일 생성 → API 키 입력
3. `npm run dev` → 개발 서버 실행
4. 포트 포워딩 → 브라우저에서 미리보기
5. F12 → 콘솔에서 에러 확인

