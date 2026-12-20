# 🚀 GitHub Pages Angular Project - Quick Start

Your Angular GitHub Pages project is ready! Here's what's been set up:

## 📁 Project Location
```
C:\git\northernlightstheatre\northernlightstheatre\github-pages-angular
```

## ✅ What's Included

✓ Angular 13 application with routing  
✓ GitHub Actions workflow for automatic deployment  
✓ Build script optimized for GitHub Pages (`npm run build:gh-pages`)  
✓ Production build configuration  
✓ Development server setup  
✓ Comprehensive documentation  

## 🎯 Quick Start Commands

### Local Development
```bash
cd github-pages-angular
npm install      # (already done)
npm start        # Runs dev server on localhost:4200
```

### Build for GitHub Pages
```bash
npm run build:gh-pages
```

This creates an optimized production build in `dist/github-pages-angular/` with the correct base href for your repository.

## 📋 Next Steps

### 1. Push to GitHub
```bash
cd github-pages-angular
git init
git add .
git commit -m "Initial Angular GitHub Pages project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/github-pages-angular.git
git push -u origin main
```

### 2. Enable GitHub Pages
1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Set "Source" to **GitHub Actions**
4. The workflow will automatically build and deploy on push to `main`

### 3. Access Your Site
Your site will be available at: `https://YOUR-USERNAME.github.io/github-pages-angular/`

## 📄 Files Overview

| File/Folder | Purpose |
|------------|---------|
| `src/app/` | Angular components, services, modules |
| `src/index.html` | Main HTML file |
| `src/styles.css` | Global CSS styles |
| `.github/workflows/deploy.yml` | Automatic GitHub Pages deployment |
| `angular.json` | Angular CLI configuration |
| `package.json` | Dependencies and npm scripts |
| `GITHUB_PAGES_SETUP.md` | Detailed setup guide |

## 🛠 Available npm Scripts

```bash
npm start              # Dev server (localhost:4200)
npm run build          # Build for development
npm run build:prod     # Optimized production build
npm run build:gh-pages # Build for GitHub Pages deployment
npm test               # Run unit tests
npm run watch          # Watch mode build
```

## 🎨 Customization

### Change Repository Name in Base Href
If you name your repository differently, update `package.json`:
```json
"build:gh-pages": "ng build --configuration production --base-href=/your-repo-name/"
```

### Add More Pages
Use Angular routing to add new pages:
```bash
ng generate component pages/home
ng generate component pages/about
```

### Add Styling
- Global styles: Edit `src/styles.css`
- Component styles: Edit `src/app/app.component.css`
- Consider adding [Angular Material](https://material.angular.io/) for pre-built components

## 📚 Resources

- [Angular Documentation](https://angular.io)
- [Angular CLI Guide](https://angular.io/cli)
- [GitHub Pages Docs](https://docs.github.com/pages)
- [GitHub Actions for Angular](https://angular.io/guide/deployment#github-pages)

## ✨ Build Output

Your latest build includes:
- **main.js**: 52.89 kB (gzipped)
- **polyfills.js**: 10.66 kB (gzipped)
- **Total**: ~64 kB (gzipped)

Perfect for GitHub Pages! 🎉
