# Codespaces 설정 가이드

## Codespaces 환경에서 Git 설정

### 현재 상황 확인

Codespaces에서는 프로젝트가 `/workspaces/m-box` 루트에 직접 있을 수 있습니다.

### 단계별 설정

#### 1단계: 현재 위치 및 구조 확인
```bash
# 현재 위치 확인
pwd
# 예상 결과: /workspaces/m-box

# 디렉토리 구조 확인
ls -la
# package.json, src/, supabase/ 등이 보이면 이미 프로젝트 루트입니다
```

#### 2단계: Git 상태 확인
```bash
# Git이 이미 초기화되어 있는지 확인
git status

# 원격 저장소 확인
git remote -v
```

#### 3단계: Git 설정 (필요한 경우)

**옵션 A: Git이 초기화되지 않은 경우**
```bash
git init
git remote add origin https://github.com/ucampus01/m-box.git
git add .
git commit -m "Initial commit: Memory Box MVP"
git branch -M main
git push -u origin main
```

**옵션 B: 원격 저장소가 다른 경우**
```bash
git remote set-url origin https://github.com/ucampus01/m-box.git
git add .
git commit -m "Initial commit: Memory Box MVP"
git push -u origin main
```

**옵션 C: 이미 모든 것이 설정된 경우**
```bash
# 상태 확인
git status

# 변경사항이 있다면
git add .
git commit -m "Update: Memory Box MVP"
git push

# "Everything up-to-date" 메시지가 나오면 이미 동기화된 상태입니다
```

### 4단계: 환경 변수 설정

```bash
# .env 파일 생성
cp env.example .env

# .env 파일 편집 (VS Code에서 열기)
code .env
```

`.env` 파일에 다음 정보 입력:
- `VITE_SUPABASE_URL` - Supabase 프로젝트 URL
- `VITE_SUPABASE_ANON_KEY` - Supabase Anon Key
- `VITE_PIXABAY_API_KEY` - Pixabay API 키
- `VITE_TOSS_CLIENT_KEY` - Toss Payments Client Key (선택사항)
- `VITE_TOSS_SECRET_KEY` - Toss Payments Secret Key (선택사항)

### 5단계: 프로젝트 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 포트 포워딩된 URL로 접속하거나, Codespaces에서 제공하는 포트 프리뷰를 사용하세요.

## 문제 해결

### "cd memory-box: No such file or directory" 에러
- **해결**: Codespaces에서는 프로젝트가 루트에 있으므로 `cd memory-box` 명령이 필요 없습니다.
- 현재 디렉토리(`/workspaces/m-box`)에서 바로 git 명령을 실행하세요.

### "remote origin already exists" 에러
- **해결**: 이미 원격 저장소가 설정되어 있습니다.
- `git remote -v`로 확인하고, 필요시 `git remote set-url origin https://github.com/ucampus01/m-box.git`로 변경하세요.

### "Everything up-to-date" 메시지
- **의미**: 이미 모든 변경사항이 GitHub에 푸시되어 있습니다.
- 추가 작업이 필요 없습니다.

## 다음 단계

1. ✅ Git 저장소 연결 완료
2. ⬜ 환경 변수 설정 (`.env` 파일)
3. ⬜ Supabase 프로젝트 생성 및 스키마 실행
4. ⬜ Pixabay API 키 발급
5. ⬜ 프로젝트 실행 및 테스트

자세한 내용은 `NEXT_STEPS.md` 파일을 참고하세요.

