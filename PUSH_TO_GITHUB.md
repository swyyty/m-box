# 로컬 프로젝트를 GitHub 저장소로 푸시하기

## 상황
- 로컬에 `memory-box` 프로젝트가 있음
- GitHub에 `ucampus01/m-box` 저장소가 있음
- 로컬 프로젝트를 GitHub 저장소로 푸시하고 싶음

## 방법 1: 로컬 프로젝트를 직접 푸시 (권장)

### 1단계: 로컬 프로젝트 디렉토리로 이동
```bash
cd C:\m-box\memory-box
```

### 2단계: Git 초기화 (아직 안 했다면)
```bash
git init
```

### 3단계: 원격 저장소 추가
```bash
git remote add origin https://github.com/ucampus01/m-box.git
```

만약 이미 origin이 있다면:
```bash
git remote set-url origin https://github.com/ucampus01/m-box.git
```

### 4단계: 모든 파일 추가
```bash
git add .
```

### 5단계: 커밋
```bash
git commit -m "Initial commit: Memory Box MVP - Phase 1 & 4"
```

### 6단계: 브랜치 이름 설정 및 푸시
```bash
git branch -M main
git push -u origin main
```

---

## 방법 2: GitHub 저장소를 먼저 클론한 후 파일 복사

### 1단계: GitHub 저장소 클론
```bash
cd C:\m-box
git clone https://github.com/ucampus01/m-box.git
```

### 2단계: 클론된 저장소로 파일 복사
```bash
# 방법 A: memory-box의 모든 파일을 m-box로 복사
xcopy /E /I /Y memory-box\* m-box\

# 방법 B: PowerShell 사용
Copy-Item -Path memory-box\* -Destination m-box\ -Recurse -Force
```

### 3단계: 클론된 저장소로 이동하여 커밋 및 푸시
```bash
cd m-box
git add .
git commit -m "Initial commit: Memory Box MVP"
git push -u origin main
```

---

## 방법 3: GitHub 저장소가 비어있지 않은 경우 (병합)

### 1단계: GitHub 저장소 클론
```bash
cd C:\m-box
git clone https://github.com/ucampus01/m-box.git
cd m-box
```

### 2단계: 로컬 프로젝트 파일 복사
```powershell
# PowerShell에서
Copy-Item -Path ..\memory-box\* -Destination . -Recurse -Force -Exclude .git
```

### 3단계: 병합 (충돌 해결 필요할 수 있음)
```bash
git add .
git commit -m "Add Memory Box MVP project"
git push
```

---

## ⚠️ 주의사항

### GitHub 저장소에 이미 내용이 있는 경우
1. 먼저 저장소 상태 확인:
   ```bash
   git clone https://github.com/ucampus01/m-box.git
   cd m-box
   ls -la  # 또는 dir (Windows)
   ```

2. 비어있다면 → 방법 1 사용
3. 내용이 있다면 → 방법 3 사용 (병합)

### .env 파일은 절대 푸시하지 마세요!
- `.gitignore`에 이미 추가되어 있지만 확인하세요:
  ```bash
  git status
  # .env 파일이 목록에 나타나지 않아야 합니다
  ```

---

## 🚀 빠른 실행 (방법 1 - 권장)

```bash
cd C:\m-box\memory-box
git init
git remote add origin https://github.com/ucampus01/m-box.git
git add .
git commit -m "Initial commit: Memory Box MVP"
git branch -M main
git push -u origin main
```

---

## 문제 해결

### "remote origin already exists" 에러
```bash
git remote remove origin
git remote add origin https://github.com/ucampus01/m-box.git
```

### "failed to push some refs" 에러
GitHub 저장소에 이미 내용이 있는 경우:
```bash
git pull origin main --allow-unrelated-histories
# 충돌 해결 후
git push -u origin main
```

### "authentication failed" 에러
GitHub 인증 필요:
- Personal Access Token 사용
- 또는 GitHub CLI (`gh auth login`) 사용

