# 문제 해결 가이드 (Troubleshooting)

## 🔴 에러 1: "cd memory-box: No such file or directory" (Codespaces)

### 원인
GitHub Codespaces에서는 프로젝트가 루트 디렉토리(`/workspaces/m-box`)에 직접 있을 수 있습니다.

### 해결 방법

**옵션 A: Codespaces에서 루트 디렉토리 확인**
```bash
# 현재 위치 확인
pwd
ls -la

# 만약 이미 프로젝트 루트에 있다면 memory-box로 이동할 필요 없음
# 바로 git 명령 실행
git init
git remote add origin https://github.com/ucampus01/m-box.git
```

**옵션 B: Codespaces에서 memory-box 디렉토리 구조 확인**
```bash
# 현재 디렉토리 구조 확인
ls -la
# 만약 memory-box가 없다면, 프로젝트 파일들이 루트에 있는 것
```

---

## 🔴 에러 2: "git이 인식되지 않습니다" (Windows PowerShell)

### 원인
Git이 설치되지 않았거나 PATH 환경 변수에 추가되지 않았습니다.

### 해결 방법

**1단계: Git 설치 확인**
```powershell
# Git이 설치되어 있는지 확인
where.exe git
```

**2단계: Git 설치 (없는 경우)**
1. https://git-scm.com/download/win 접속
2. Git for Windows 다운로드 및 설치
3. 설치 시 "Add Git to PATH" 옵션 선택
4. 터미널 재시작

**3단계: Git 설치 후 확인**
```powershell
git --version
```

**4단계: Git이 설치되어 있지만 PATH에 없는 경우**
1. Git 설치 경로 찾기 (보통 `C:\Program Files\Git\cmd\git.exe`)
2. 시스템 환경 변수 PATH에 추가
3. 터미널 재시작

---

## 🔴 에러 3: "remote origin already exists"

### 원인
이미 원격 저장소가 설정되어 있습니다.

### 해결 방법

**옵션 A: 기존 원격 확인 및 사용**
```bash
git remote -v
# 이미 origin이 설정되어 있다면 그대로 사용
git add .
git commit -m "Initial commit"
git push -u origin main
```

**옵션 B: 원격 저장소 변경**
```bash
git remote set-url origin https://github.com/ucampus01/m-box.git
```

**옵션 C: 기존 원격 삭제 후 재추가**
```bash
git remote remove origin
git remote add origin https://github.com/ucampus01/m-box.git
```

---

## 🔴 에러 4: "nothing to commit, working tree clean"

### 원인
모든 변경사항이 이미 커밋되어 있습니다.

### 해결 방법
이것은 에러가 아닙니다! 이미 모든 파일이 커밋되어 있다는 의미입니다.

```bash
# 상태 확인
git status

# 이미 커밋되어 있다면 바로 push
git push -u origin main
```

---

## ✅ 정상적인 Git 설정 순서

### Codespaces 환경
```bash
# 1. 현재 위치 확인
pwd
ls -la

# 2. Git 초기화 (이미 되어있을 수 있음)
git init

# 3. 원격 저장소 설정 (없는 경우만)
git remote add origin https://github.com/ucampus01/m-box.git
# 또는 이미 있다면
git remote set-url origin https://github.com/ucampus01/m-box.git

# 4. 파일 추가 및 커밋
git add .
git commit -m "Initial commit: Memory Box MVP"

# 5. 브랜치 이름 설정 및 푸시
git branch -M main
git push -u origin main
```

### Windows 로컬 환경
```powershell
# 1. Git 설치 확인
git --version

# 2. 프로젝트 디렉토리로 이동
cd C:\m-box\memory-box

# 3. Git 초기화
git init

# 4. 원격 저장소 설정
git remote add origin https://github.com/ucampus01/m-box.git

# 5. 파일 추가 및 커밋
git add .
git commit -m "Initial commit: Memory Box MVP"

# 6. 브랜치 이름 설정 및 푸시
git branch -M main
git push -u origin main
```

---

## 🆘 추가 도움말

### Git 상태 확인
```bash
git status
git remote -v
git log --oneline
```

### 문제가 계속되면
1. Git이 제대로 설치되었는지 확인
2. 인터넷 연결 확인
3. GitHub 저장소 접근 권한 확인
4. 터미널/프롬프트 재시작

