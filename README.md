# Portfolio (Reference-faithful) — Sazid Al Rafi

This is a static portfolio website closely modeled on the provided reference repository. It is ready to push to GitHub and host on GitHub Pages without extra changes.

## What’s included
- `index.html`
- `styles.css`
- `app.js`
- `assets/profile.jpg` (your image)
- `assets/resume.pdf` (your resume PDF)
- `README.md` (this file)

## Deploy to GitHub Pages (step-by-step)

1. Unzip and cd into the project folder:
   ```bash
   cd path/to/portfolio_rafi_v2
   ```

2. Initialize git and push to a new repository (replace placeholders):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - portfolio v2"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. On GitHub: Settings → Pages → Under "Source" choose `main` branch and `/ (root)` folder → Save.

4. Your site will be live at:
   - If repo named `YOUR_GITHUB_USERNAME.github.io` → `https://YOUR_GITHUB_USERNAME.github.io`
   - Else → `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME`

## Notes
- All assets are included in `assets/` so no external hosting is required.
- If you want an exact pixel-perfect clone (fonts, animations, and media queries) I can further tweak values—tell me specific parts to match.
