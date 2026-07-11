# Deployment Instructions

This document provides step-by-step instructions on how to deploy this portfolio website to **Vercel** and **GitHub Pages**.

---

## 1. Deploying to Vercel (Recommended)

Vercel is the easiest and most seamless platform for deploying Vite + React applications. It features automatic continuous deployment (CD) on every git commit.

### Method A: Deploy via Vercel Web Dashboard (Easiest)
1. Initialize a Git repository in your project directory (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio Website"
   ```
2. Create a new repository on GitHub (e.g., `portfolio-website`) and push your code:
   ```bash
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/portfolio-website.git
   git branch -M main
   git push -u origin main
   ```
3. Sign in to [Vercel](https://vercel.com/) (using your GitHub account).
4. Click **Add New** > **Project**.
5. Select your `portfolio-website` repository from the list.
6. Vercel will automatically detect that you are using **Vite**. Keep the default build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
7. Click **Deploy**. Your site will be live in less than a minute!

### Method B: Deploy via Vercel CLI
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run the deployment command inside the project root:
   ```bash
   vercel
   ```
3. Follow the CLI prompts to log in, link the project, and deploy.
4. To deploy to production, run:
   ```bash
   vercel --prod
   ```

---

## 2. Deploying to GitHub Pages

GitHub Pages is a great free hosting option for personal sites directly from your repository.

### Step 1: Install the GitHub Pages CLI utility
In your terminal, run:
```bash
npm install gh-pages --save-dev
```

### Step 2: Configure `package.json`
Open [package.json](file:///C:/Users/satya/.gemini/antigravity/scratch/portfolio-website/package.json) and perform the following edits:

1. Add a `homepage` property at the top level:
   ```json
   "homepage": "https://YOUR_GITHUB_USERNAME.github.io/portfolio-website",
   ```
   *(Replace `YOUR_GITHUB_USERNAME` and `portfolio-website` with your actual username and repository name).*

2. Add the deployment scripts to the `scripts` object:
   ```json
   "scripts": {
     "dev": "vite",
     "build": "vite build",
     "lint": "eslint .",
     "preview": "vite preview",
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

### Step 3: Configure Vite Base Path
Open [vite.config.js](file:///C:/Users/satya/.gemini/antigravity/scratch/portfolio-website/vite.config.js) and add the `base` property matching your repository name:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio-website/', // Add this line
})
```

### Step 4: Deploy
Run the deployment command:
```bash
npm run deploy
```
This script will build your React application and push the compiled contents of the `dist` directory to a special `gh-pages` branch in your repository.

### Step 5: Activate GitHub Pages
1. Go to your repository page on GitHub.
2. Select **Settings** > **Pages** (in the sidebar).
3. Under **Build and deployment** > **Source**, ensure it is set to **Deploy from a branch**.
4. Set the **Branch** option to `gh-pages` and folder to `/ (root)`.
5. Click **Save**. Your site will be published at your homepage URL in a few minutes!
