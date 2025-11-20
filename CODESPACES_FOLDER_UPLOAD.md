# Codespaces에서 폴더 구조 올리기

## ✅ GitHub 웹에서 폴더 구조 유지하며 업로드

### 방법: 폴더 전체를 드래그 앤 드롭

1. **GitHub 저장소 접속**
   - https://github.com/ucampus01/m-box 접속

2. **"Add file" → "Upload files" 클릭**

3. **Windows 탐색기에서 폴더 구조 그대로 드래그**
   - `C:\m-box\memory-box` 폴더를 **전체** 선택
   - **폴더 안의 모든 내용**을 드래그 앤 드롭
   - 폴더 구조가 자동으로 유지됩니다

4. **중요**: 
   - `.env` 파일은 제외 (업로드 목록에서 삭제)
   - `node_modules` 폴더는 제외 (이미 `.gitignore`에 있지만 확인)

5. **커밋 메시지 입력 후 "Commit changes"**

---

## ✅ Codespaces에서 확인

업로드 후 Codespaces 터미널에서:

```bash
git pull origin main
ls -la
```

이제 `src/`, `public/`, `supabase/` 등 모든 폴더가 보여야 합니다.

---

## 🔍 폴더 구조 확인

```bash
# 전체 구조 확인
tree -L 2

# 또는
find . -type d -maxdepth 2
```

---

**요약**: GitHub 웹에서 폴더 전체를 드래그하면 폴더 구조가 자동으로 유지됩니다. 개별 파일로 올릴 필요 없습니다.

