# Git Repository Setup Guide

## Connect to GitHub Repository

To connect this project to the GitHub repository `https://github.com/ucampus01/m-box.git`, follow these steps:

### 1. Initialize Git (if not already initialized)
```bash
cd memory-box
git init
```

### 2. Add the remote repository
```bash
git remote add origin https://github.com/ucampus01/m-box.git
```

Or if the remote already exists, update it:
```bash
git remote set-url origin https://github.com/ucampus01/m-box.git
```

### 3. Verify the remote
```bash
git remote -v
```

### 4. Add all files and make initial commit
```bash
git add .
git commit -m "Initial commit: Memory Box MVP - Phase 1 & 4"
```

### 5. Push to GitHub
```bash
git branch -M main
git push -u origin main
```

## Important Notes

- Make sure you have Git installed and configured on your system
- Ensure you have write access to the `ucampus01/m-box` repository
- If the repository already has content, you may need to pull first:
  ```bash
  git pull origin main --allow-unrelated-histories
  ```
- Never commit sensitive files like `.env` (it's already in `.gitignore`)

## Environment Variables

Remember to:
1. Copy `env.example` to `.env`
2. Fill in your API keys:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_PIXABAY_API_KEY`
   - `VITE_TOSS_PAYMENTS_CLIENT_KEY`

