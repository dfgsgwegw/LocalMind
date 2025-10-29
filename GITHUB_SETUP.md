# How to Post LocalMind to GitHub

## Method 1: Using Replit's Git Interface (Easiest)

1. **Open the Git pane** in Replit (Tools → Git)

2. **Create a new GitHub repo:**
   - Go to github.com and create a new repository
   - Name it "localmind" or whatever you want
   - Don't add README, .gitignore, or license (already have them)
   - Copy the repository URL

3. **Connect to GitHub in Replit:**
   - In the Git pane, it will ask for your repository URL
   - Paste it: `https://github.com/yourusername/localmind.git`
   - For authentication, use a GitHub Personal Access Token (not password)

4. **Create a GitHub Personal Access Token:**
   - Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Click "Generate new token (classic)"
   - Give it a name like "Replit LocalMind"
   - Select scope: `repo` (full control of private repositories)
   - Click "Generate token"
   - Copy the token (you won't see it again)

5. **Push your code:**
   - In Replit Git pane, stage all files (click the + next to changed files)
   - Write a commit message: "Initial commit"
   - Click Commit & Push
   - Enter your GitHub username and the token as password

## Method 2: Using Replit Shell (For command-line users)

1. **Create GitHub repo** (same as above)

2. **Open Replit Shell** and run:

```bash
# Configure git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Check current status
git status

# Add all files
git add .

# Commit
git commit -m "Initial commit - LocalMind for DAWN Black Box"

# Add your GitHub repo as remote
git remote add origin https://github.com/yourusername/localmind.git

# Push to GitHub
git push -u origin main
```

When it asks for password, use your Personal Access Token (not your GitHub password).

## Method 3: Using Replit Secrets for Authentication

If you don't want to type your token every time:

1. **Create a secret in Replit:**
   - Tools → Secrets
   - Create new secret
   - Key: `GIT_URL`
   - Value: `https://username:token@github.com/username/localmind`
     - Replace `username` with your GitHub username
     - Replace `token` with your Personal Access Token

2. **Push using the secret:**
```bash
git push $GIT_URL
```

## What to Include in GitHub

Make sure these files are in your repo:
- ✓ All source code (client/, server/, shared/)
- ✓ README.md
- ✓ SUBMISSION.md
- ✓ DEPLOYMENT.md
- ✓ Dockerfile and docker-compose.yml
- ✓ package.json
- ✗ node_modules/ (excluded in .gitignore)
- ✗ .env (excluded - never commit API keys)

## Before Pushing

Update these placeholders in your files:

1. **README.md:**
   - Change `yourusername` to your actual GitHub username in clone URLs

2. **SUBMISSION.md:**
   - Add your actual GitHub repo URL
   - Add your name/team name

3. **DEPLOYMENT.md:**
   - Update clone URLs with your username

## After Pushing

1. Go to your GitHub repo
2. Check that all files are there
3. Update the repo description
4. Add topics: `dawn`, `black-box`, `privacy`, `encryption`, `hackathon`

## For Private Repos

If you want to keep it private but share with the hackathon organizers:

1. Make repo private
2. Go to Settings → Collaborators
3. Add `doug@dawninternet.com` as a collaborator

OR just share the URL with access when you submit.

## Common Issues

**"fatal: not a git repository"**
```bash
git init
git add .
git commit -m "Initial commit"
```

**"remote origin already exists"**
```bash
git remote remove origin
git remote add origin https://github.com/yourusername/localmind.git
```

**Authentication failed**
- Make sure you're using Personal Access Token, not password
- Token needs `repo` scope
- Check for typos in username/token

## Quick Commands Reference

```bash
# Check what changed
git status

# Add new or changed files
git add .

# Commit changes
git commit -m "your message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# See commit history
git log --oneline
```

That's it. Once it's on GitHub, you can submit the repo URL to the hackathon.
