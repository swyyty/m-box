# Git 설치 가이드 (Windows)

## 🔴 현재 문제
Git이 설치되지 않았거나 PATH에 추가되지 않아서 `git` 명령어를 인식하지 못합니다.

## ✅ 해결 방법: Git 설치하기

### 방법 1: Git for Windows 설치 (권장)

1. **Git 다운로드**
   - https://git-scm.com/download/win 접속
   - 또는 직접 다운로드: https://github.com/git-for-windows/git/releases/latest
   - "Git for Windows" 설치 파일 다운로드

2. **Git 설치**
   - 다운로드한 `.exe` 파일 실행
   - 설치 과정에서 **중요**: 
     - "Select Components" 화면에서 기본 옵션 유지
     - **"Adjusting your PATH environment"** 화면에서:
       - ✅ **"Git from the command line and also from 3rd-party software"** 선택 (권장)
       - 또는 "Use Git and optional Unix tools from the Command Prompt" 선택
     - 나머지는 기본 설정으로 진행

3. **PowerShell 재시작**
   - 설치 완료 후 **PowerShell을 완전히 종료하고 다시 열기**
   - 또는 컴퓨터 재시작

4. **설치 확인**
   ```powershell
   git --version
   ```
   - 버전이 나오면 성공! (예: `git version 2.xx.x`)

---

### 방법 2: winget 사용 (Windows 10/11)

PowerShell을 **관리자 권한**으로 실행한 후:

```powershell
winget install --id Git.Git -e --source winget
```

설치 후 PowerShell 재시작

---

### 방법 3: Chocolatey 사용 (이미 설치되어 있다면)

```powershell
choco install git
```

---

## ✅ 설치 확인

PowerShell에서 다음 명령어 실행:

```powershell
git --version
```

**성공하면**: `git version 2.xx.x` 같은 버전이 나옵니다.

**실패하면**: 
- PowerShell을 재시작해보세요
- 컴퓨터를 재시작해보세요
- Git 설치 시 PATH 옵션을 다시 확인하세요

---

## ✅ Git 설치 후 다시 시도

Git이 설치되면 다음 명령어를 다시 실행하세요:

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

1. **PowerShell 재시작 필수**: Git 설치 후 반드시 PowerShell을 종료하고 다시 열어야 합니다.
2. **PATH 확인**: 설치 후에도 안 되면 Git 설치 경로(보통 `C:\Program Files\Git\cmd`)가 PATH에 있는지 확인하세요.

---

## 🆘 여전히 안 되면

1. Git 설치 경로 확인:
   - 보통 `C:\Program Files\Git\cmd\git.exe`
   
2. 수동으로 PATH 추가:
   - Windows 키 → "환경 변수" 검색
   - 시스템 변수 → Path 편집
   - `C:\Program Files\Git\cmd` 추가
   - PowerShell 재시작

