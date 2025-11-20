# Codespaces에서 직접 파일 올리기

## 🔴 문제
GitHub 웹 인터페이스는 폴더를 직접 업로드할 수 없습니다. 파일만 업로드되고 폴더 구조는 수동으로 만들어야 합니다.

## ✅ 해결: Codespaces에서 직접 파일 생성

### 방법 1: Codespaces 파일 탐색기 사용 (가장 쉬움)

1. **Codespaces에서 폴더 구조 만들기**
   - 왼쪽 파일 탐색기에서 폴더 아이콘 클릭
   - `src`, `public`, `supabase` 등 폴더 생성

2. **파일 복사/붙여넣기**
   - 로컬 파일을 열어서 내용 복사
   - Codespaces에서 새 파일 생성 후 붙여넣기

### 방법 2: Codespaces 터미널에서 파일 업로드

```bash
# 로컬에서 파일 내용을 복사한 후
# Codespaces에서 파일 생성

# 예: package.json 생성
cat > package.json << 'EOF'
{
  "name": "memory-box",
  ...
}
EOF
```

### 방법 3: GitHub CLI 사용 (Codespaces에 이미 설치됨)

```bash
# 현재 Codespaces에서
gh repo clone ucampus01/m-box temp-clone
# 로컬 파일을 temp-clone에 복사
# 그 다음 push
```

---

## 🎯 추천 방법: Codespaces에서 직접 작업

### 단계별:

1. **Codespaces에서 폴더 구조 만들기**
   ```
   src/
   src/components/
   src/pages/
   public/
   supabase/
   ```

2. **로컬 파일 내용을 Codespaces로 복사**
   - 로컬 파일 열기 → 전체 내용 복사 (Ctrl+A, Ctrl+C)
   - Codespaces에서 새 파일 생성 → 붙여넣기 (Ctrl+V)

3. **자동 커밋**
   - Codespaces는 변경사항을 자동으로 감지
   - Source Control 탭에서 커밋 및 푸시

---

## ⚡ 빠른 방법: Codespaces에서 파일 직접 생성

1. **Codespaces 파일 탐색기**
   - 새 파일/폴더 아이콘 클릭
   - 폴더 구조 생성

2. **로컬 파일 내용 복사**
   - Windows에서 파일 열기
   - 내용 전체 복사

3. **Codespaces에 붙여넣기**
   - Codespaces에서 파일 생성
   - 붙여넣기

4. **자동 저장 및 커밋**
   - 파일 저장 (Ctrl+S)
   - Source Control에서 커밋

---

**요약**: GitHub 웹은 폴더 업로드가 안 되므로, Codespaces에서 직접 파일을 만드는 것이 가장 빠릅니다.

