# 웹에서 GitHub에 파일 업로드하기 (Git 설치 불필요)

## 방법 1: GitHub 웹 인터페이스로 직접 업로드 (가장 간단)

### 1단계: GitHub 저장소 접속
1. 브라우저에서 https://github.com/ucampus01/m-box 접속
2. 저장소가 비어있어야 합니다 (README.md만 있어도 OK)

### 2단계: 파일 업로드
1. 저장소 페이지에서 **"uploading an existing file"** 링크 클릭
   - 또는 **"Add file"** 버튼 → **"Upload files"** 클릭

2. **파일 드래그 앤 드롭**
   - Windows 탐색기에서 `C:\m-box\memory-box` 폴더 열기
   - **모든 파일과 폴더를 선택** (Ctrl+A)
   - GitHub 웹페이지의 업로드 영역으로 **드래그 앤 드롭**

3. **중요: `.env` 파일은 제외하세요!**
   - 업로드 전에 `.env` 파일이 선택되지 않았는지 확인
   - `.gitignore`에는 이미 추가되어 있지만, 혹시 모르니 확인

4. **커밋 메시지 입력**
   - 하단에 "Commit changes" 섹션
   - 메시지: `Initial commit: Memory Box MVP`
   - "Commit directly to the main branch" 선택

5. **"Commit changes" 버튼 클릭**

### 3단계: 완료 확인
- 모든 파일이 GitHub에 업로드되었는지 확인
- 각 폴더 구조가 올바르게 표시되는지 확인

---

## 방법 2: GitHub Codespaces 사용 (이미 사용 중이라면)

### Codespaces에서 직접 작업

1. **Codespaces 열기**
   - https://github.com/ucampus01/m-box 접속
   - **"Code"** 버튼 → **"Codespaces"** 탭 → **"Create codespace on main"**

2. **파일 복사**
   - Codespaces 터미널에서:
   ```bash
   # 현재 위치 확인
   pwd
   # /workspaces/m-box 일 것입니다
   
   # 로컬 파일을 Codespaces로 복사하는 방법:
   # 방법 A: GitHub Desktop이나 다른 Git 클라이언트 사용
   # 방법 B: 웹 인터페이스로 직접 업로드 (방법 1 사용)
   ```

3. **또는 Codespaces에서 직접 파일 생성**
   - VS Code 웹 인터페이스에서 파일 생성/편집
   - 자동으로 Git이 설정되어 있음

---

## 방법 3: GitHub Desktop 사용 (앱이지만 간단함)

**참고**: 이것도 다운로드가 필요하지만, Git 명령어를 몰라도 사용 가능합니다.

1. https://desktop.github.com/ 에서 GitHub Desktop 다운로드
2. 설치 후 GitHub 계정 로그인
3. "Add" → "Add Existing Repository"
4. `C:\m-box\memory-box` 선택
5. "Publish repository" 클릭

---

## ⚠️ 주의사항

### 업로드 전 확인사항

1. **`.env` 파일은 절대 업로드하지 마세요!**
   - 민감한 API 키가 들어있습니다
   - `.gitignore`에 이미 추가되어 있지만 확인하세요

2. **`node_modules` 폴더는 업로드하지 마세요**
   - 용량이 크고 불필요합니다
   - `.gitignore`에 이미 추가되어 있습니다

3. **업로드할 파일 목록 확인**
   - ✅ `src/` 폴더 전체
   - ✅ `public/` 폴더
   - ✅ `package.json`, `package-lock.json`
   - ✅ `tsconfig.json`, `vite.config.ts`
   - ✅ `index.html`
   - ✅ `README.md`
   - ✅ `supabase/schema.sql`
   - ✅ `.gitignore`
   - ❌ `.env` (업로드 금지!)
   - ❌ `node_modules/` (업로드 금지!)

---

## 🎯 추천 방법

**가장 간단한 방법**: **방법 1 (GitHub 웹 인터페이스)** 사용

1. GitHub 저장소 접속
2. "Add file" → "Upload files"
3. `C:\m-box\memory-box` 폴더의 모든 파일 드래그 앤 드롭
4. `.env` 파일만 제외하고 업로드
5. 커밋 메시지 입력 후 "Commit changes"

이 방법이 가장 빠르고 Git 설치가 필요 없습니다!

---

## 📝 업로드 후 할 일

파일 업로드가 완료되면:

1. **GitHub에서 파일 확인**
   - 모든 파일이 올바르게 업로드되었는지 확인

2. **로컬에서 Git 사용하고 싶다면**
   - 나중에 Git을 설치하고 `git clone`으로 가져올 수 있습니다

3. **Codespaces에서 작업하고 싶다면**
   - GitHub 저장소에서 Codespaces 열기
   - 자동으로 Git이 설정되어 있습니다

