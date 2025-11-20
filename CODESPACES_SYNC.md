# Codespaces에서 GitHub 파일 가져오기

## 🔴 문제
GitHub 웹에서 파일을 업로드했지만 Codespaces에서 보이지 않습니다.

## ✅ 해결 방법

### 방법 1: Git Pull로 최신 파일 가져오기 (가장 빠름)

Codespaces 터미널에서 실행:

```bash
# 현재 위치 확인
pwd
# /workspaces/m-box 여야 합니다

# GitHub에서 최신 파일 가져오기
git pull origin main
```

또는:

```bash
# 모든 원격 변경사항 가져오기
git fetch origin
git merge origin/main
```

### 방법 2: Codespaces 재시작

1. Codespaces 창 닫기
2. GitHub 저장소 페이지에서:
   - "Code" 버튼 클릭
   - "Codespaces" 탭
   - 기존 Codespaces 재시작 또는 새로 만들기

### 방법 3: 강제로 새로고침

```bash
# 현재 상태 확인
git status

# 원격 저장소 확인
git remote -v

# 강제로 가져오기
git fetch --all
git reset --hard origin/main
```

**⚠️ 주의**: `git reset --hard`는 로컬 변경사항을 모두 삭제합니다!

---

## 🔍 현재 상태 확인

먼저 다음 명령어로 상태를 확인하세요:

```bash
# 현재 디렉토리 확인
pwd

# 파일 목록 확인
ls -la

# Git 상태 확인
git status

# 원격 저장소 확인
git remote -v

# 원격 브랜치 확인
git branch -r
```

---

## 📋 단계별 해결

### 1단계: 현재 상태 확인
```bash
cd /workspaces/m-box
ls -la
```

### 2단계: Git 원격 저장소 확인
```bash
git remote -v
```
- `origin https://github.com/ucampus01/m-box.git` 이 보여야 합니다

### 3단계: 최신 파일 가져오기
```bash
git pull origin main
```

### 4단계: 파일 확인
```bash
ls -la
# 이제 src/, package.json 등이 보여야 합니다
```

---

## 🆘 여전히 안 보이면

### 옵션 A: Codespaces 새로 만들기
1. GitHub 저장소 페이지 접속
2. "Code" → "Codespaces" → "Create codespace on main"
3. 새 Codespaces가 열리면 자동으로 모든 파일이 있습니다

### 옵션 B: 파일 수동 확인
```bash
# 숨김 파일 포함 모든 파일 확인
ls -la

# 특정 폴더 확인
ls -la src/
ls -la package.json
```

### 옵션 C: Git 로그 확인
```bash
# 커밋 히스토리 확인
git log --oneline

# 원격과 로컬 비교
git log HEAD..origin/main
```

---

## ✅ 성공 확인

다음 명령어로 파일이 제대로 있는지 확인:

```bash
# 프로젝트 파일 확인
ls -la

# package.json 확인
cat package.json

# src 폴더 확인
ls -la src/
```

모든 파일이 보이면 성공입니다!

