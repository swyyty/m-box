# 다음 단계 가이드 (Next Steps)

## ✅ 체크리스트

### 1. Git 저장소 연결
- [ ] Git 설치 확인 (`git --version`)
- [ ] 저장소 초기화 및 원격 연결
  ```bash
  cd memory-box
  git init
  git remote add origin https://github.com/ucampus01/m-box.git
  git add .
  git commit -m "Initial commit: Memory Box MVP"
  git push -u origin main
  ```

### 2. 환경 변수 설정
- [ ] `.env` 파일 생성 (`env.example` 복사)
- [ ] Supabase 프로젝트 생성 및 키 입력
- [ ] Pixabay API 키 발급 및 입력
- [ ] Toss Payments 키 발급 및 입력 (선택사항 - MVP에서는 광고만 사용)

### 3. Supabase 설정
- [ ] Supabase 프로젝트 생성 (https://supabase.com)
- [ ] `supabase/schema.sql` 파일의 SQL 실행
- [ ] Auth 설정에서 Email OTP 활성화
- [ ] Storage 버킷 생성 (선택사항: `capsule-media`)

### 4. 프로젝트 실행
- [ ] 의존성 설치: `npm install`
- [ ] 개발 서버 실행: `npm run dev`
- [ ] 브라우저에서 `http://localhost:5173` 확인

### 5. 테스트
- [ ] 테스트 실행: `npm run test`
- [ ] 기본 기능 테스트 (로그인, 캡슐 생성, 공유 등)

## 📝 상세 가이드

### Supabase 프로젝트 생성
1. https://supabase.com 접속
2. 새 프로젝트 생성
3. 프로젝트 설정에서 URL과 Anon Key 복사
4. SQL Editor에서 `supabase/schema.sql` 내용 실행
5. Authentication → Providers → Email 활성화

### Pixabay API 키 발급
1. https://pixabay.com/api/docs/ 접속
2. 무료 계정 생성
3. API 키 발급
4. `.env` 파일에 입력

### Toss Payments 설정 (향후)
- 현재 MVP에서는 인앱 광고만 사용
- 구독 기능은 Phase 2에서 구현 예정
- 필요시 토스페이먼츠 콘솔에서 키 발급

## 🚀 빠른 시작

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정
cp env.example .env
# .env 파일을 열어서 API 키 입력

# 3. 개발 서버 실행
npm run dev

# 4. 브라우저에서 확인
# http://localhost:5173
```

## ⚠️ 주의사항

- `.env` 파일은 절대 Git에 커밋하지 마세요 (이미 `.gitignore`에 추가됨)
- Supabase 스키마를 먼저 실행해야 앱이 정상 작동합니다
- Pixabay API는 무료 플랜에서 시간당 5,000 요청 제한이 있습니다

## 🆘 문제 해결

### Git이 인식되지 않는 경우
- Git 설치: https://git-scm.com/download/win
- 설치 후 터미널 재시작

### Supabase 연결 오류
- `.env` 파일의 URL과 키가 정확한지 확인
- Supabase 프로젝트가 활성화되어 있는지 확인

### Pixabay 이미지가 안 나오는 경우
- API 키가 올바른지 확인
- API 할당량 초과 여부 확인

