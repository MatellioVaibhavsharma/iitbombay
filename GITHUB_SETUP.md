# GitHub Setup Guide for Portfolio Project

## Prerequisites
- Git is installed and configured
- GitHub account created
- Your git config:
  - Name: Vaibhav Sharma
  - Email: vaibhav.sharma@matellio.com

## Step-by-Step Instructions

### Step 1: Verify Git Configuration
```bash
git config --global user.name
git config --global user.email
```

### Step 2: Initialize Git Repository
```bash
cd /home/cgt_jod_lin_vaibhav/Documents/AI_Native_IIT_Bombay
git init
```

### Step 3: Create .gitignore File (Optional but Recommended)
Create a `.gitignore` file to exclude unnecessary files:
```
# OS files
.DS_Store
Thumbs.db

# Editor files
.vscode/
.idea/
*.swp
*.swo

# Temporary files
*.log
*.tmp
```

### Step 4: Add Files to Git
```bash
git add .
# Or add specific files:
# git add index.html styles.css script.js
```

### Step 5: Create Initial Commit
```bash
git commit -m "Initial commit: Portfolio website with dark mode toggle"
```

### Step 6: Create Repository on GitHub
1. Go to https://github.com
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Repository name: `portfolio-website` (or your preferred name)
5. Description: "Personal portfolio website for Vaibhav Sharma"
6. Choose Public or Private
7. **DO NOT** initialize with README, .gitignore, or license (we already have files)
8. Click "Create repository"

### Step 7: Add Remote Repository
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
# Replace YOUR_USERNAME with your actual GitHub username
```

### Step 8: Rename Branch (Optional)
Your default branch is `backend_dev`. You may want to rename it:
```bash
git branch -M main
# Or keep it as backend_dev if you prefer
```

### Step 9: Push to GitHub
```bash
git push -u origin main
# Or if you kept backend_dev:
# git push -u origin backend_dev
```

### Step 10: Verify
Visit your GitHub repository URL to confirm all files are uploaded.

## Troubleshooting

### If you get authentication errors:
- Use Personal Access Token instead of password
- Generate token: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
- Use token as password when prompted

### If you need to update files later:
```bash
git add .
git commit -m "Description of changes"
git push
```

### To check status:
```bash
git status
```

### To view commit history:
```bash
git log --oneline
```

