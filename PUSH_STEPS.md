# GitHub 저장소로 푸시하기 - 단계별 가이드

## ✅ PowerShell에서 실행하세요!

**GitHub 웹사이트가 아니라 PowerShell 터미널에서 명령어를 실행합니다.**

---

## 📋 단계별 실행 방법

### 1단계: PowerShell 열기
- Windows 키 누르기
- "PowerShell" 검색
- "Windows PowerShell" 실행
- 또는 VS Code/Cursor의 터미널 사용

### 2단계: 프로젝트 디렉토리로 이동
```powershell
cd C:\m-box\memory-box
```

### 3단계: Git 초기화 (처음 한 번만)
```powershell
git init
```

### 4단계: 원격 저장소 연결
```powershell
git remote add origin https://github.com/ucampus01/m-box.git
```

**만약 "remote origin already exists" 에러가 나면:**
```powershell
git remote set-url origin https://github.com/ucampus01/m-box.git
```

### 5단계: 모든 파일 추가
```powershell
git add .
```

### 6단계: 커밋 (변경사항 저장)
```powershell
git commit -m "Initial commit: Memory Box MVP"
```

### 7단계: 브랜치 이름을 main으로 설정
```powershell
git branch -M main
```

### 8단계: GitHub로 푸시
```powershell
git push -u origin main
```

**인증이 필요하면:**
- GitHub 사용자명 입력
- Personal Access Token 입력 (비밀번호 대신)

---

## 🎯 한 번에 복사해서 실행하기

PowerShell에서 아래 명령어를 **순서대로** 실행하세요:

```powershell
cd C:\m-box\memory-box
git init
git remote add origin https://github.com/ucampus01/m-box.git
git add .
git commit -m "Initial commit: Memory Box MVP"
git branch -M main
git push -u origin main
```

---

## ⚠️ 주의사항

### 인증 오류가 나는 경우

**옵션 1: Personal Access Token 사용 (권장)**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" 클릭
3. 권한 선택: `repo` 체크
4. 토큰 생성 후 복사
5. `git push` 실행 시 비밀번호 대신 토큰 입력

**옵션 2: GitHub CLI 사용**
```powershell
# GitHub CLI 설치 후
gh auth login
git push -u origin main
```

---

## 🔍 실행 결과 확인

각 명령어 실행 후:

- ✅ **성공**: 다음 명령어로 진행
- ❌ **에러**: 에러 메시지를 확인하고 해결

### 자주 나는 에러와 해결:

**"remote origin already exists"**
```powershell
git remote remove origin
git remote add origin https://github.com/ucampus01/m-box.git
```

**"authentication failed"**
- Personal Access Token 사용 필요

**"nothing to commit"**
- 이미 커밋된 상태입니다. 바로 `git push` 실행

---

## ✅ 완료 확인

GitHub 웹사이트에서 확인:
1. https://github.com/ucampus01/m-box 접속
2. 파일들이 보이면 성공!

