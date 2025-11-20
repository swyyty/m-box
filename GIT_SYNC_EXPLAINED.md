# Git 동기화 설명

## ✅ Codespaces는 이미 Git과 연결되어 있습니다

Codespaces는 GitHub 저장소와 자동으로 연결되어 있습니다:
- Git이 이미 설치되어 있음
- 원격 저장소(`origin`)가 자동 설정됨
- `git pull`과 `git push` 사용 가능

## 🔄 동기화 방법

### 방법 1: 로컬 → GitHub → Codespaces (2단계)

**1단계: 로컬에서 GitHub로 push**
```bash
# 로컬 Windows PowerShell에서 (Git 설치 필요)
cd C:\m-box\memory-box
git init
git remote add origin https://github.com/ucampus01/m-box.git
git add .
git commit -m "Initial commit"
git push -u origin main
```

**2단계: Codespaces에서 pull**
```bash
# Codespaces 터미널에서
git pull origin main
```

### 방법 2: Codespaces에서 직접 작업 (1단계)

**Codespaces에서 직접 파일 생성/편집**
- 파일 탐색기에서 파일 생성
- 내용 편집
- 자동 저장
- Source Control에서 커밋 및 푸시

```bash
# Codespaces 터미널에서
git add .
git commit -m "Add files"
git push origin main
```

## ❌ 문제점

**로컬 Windows Cursor ↔ Codespaces 직접 연결은 안 됩니다**
- 로컬 Cursor와 Codespaces는 별개의 환경
- 직접 파일 전송 불가
- GitHub를 중간 저장소로 사용해야 함

## ✅ 해결책: 3가지 방법

### 방법 A: Git 사용 (로컬에 Git 설치 필요)
```
로컬 → git push → GitHub → Codespaces에서 git pull
```

### 방법 B: Codespaces에서 직접 작업 (가장 쉬움)
```
Codespaces에서 파일 생성/편집 → git push → GitHub
```

### 방법 C: GitHub 웹 인터페이스 (제한적)
```
GitHub 웹에서 파일 업로드 → Codespaces에서 git pull
(폴더 구조는 수동 생성 필요)
```

## 🎯 추천: Codespaces에서 직접 작업

**이유:**
1. Git 설치 불필요
2. 폴더 구조 자동 유지
3. 바로 편집 가능
4. 자동 커밋/푸시

**단계:**
1. Codespaces에서 폴더 구조 생성
2. 로컬 파일 내용 복사 → Codespaces에 붙여넣기
3. Source Control에서 커밋 및 푸시

---

**요약**: 
- Codespaces는 Git과 연결되어 있어 pull/push 가능
- 하지만 로컬 Cursor와 Codespaces는 직접 연결 안 됨
- GitHub를 중간 저장소로 사용해야 함
- 가장 쉬운 방법: Codespaces에서 직접 작업

