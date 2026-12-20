# GitHub Pages Angular Project

A minimal Angular project configured for GitHub Pages deployment.

## Prerequisites

- Node.js (v14+ recommended)
- npm (v6+)
- Angular CLI (v13+)

## Project Setup

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will be available at `http://localhost:4200/`

## Development

### Generate a new component
```bash
ng generate component component-name
```

### Generate a new service
```bash
ng generate service service-name
```

### Run tests
```bash
ng test
```

## Building

### Standard build (development)
```bash
npm run build
```

### Production build (optimized)
```bash
npm run build:prod
```

### Build for GitHub Pages
```bash
npm run build:gh-pages
```

This builds the app with the correct base href (`/github-pages-angular/`) for GitHub Pages deployment.

## Deployment to GitHub Pages

### Automatic Deployment (Recommended)

The project includes a GitHub Actions workflow that automatically builds and deploys to GitHub Pages on every push to the `main` branch.

**Setup steps:**
1. Push this project to a GitHub repository
2. Go to your repository **Settings** → **Pages**
3. Set the source to **GitHub Actions**
4. Push to `main` branch - the workflow will automatically deploy

### Manual Deployment

If you prefer to deploy manually:

```bash
# Build for GitHub Pages
npm run build:gh-pages

# Deploy using git (you can manually push dist/github-pages-angular to gh-pages branch)
# Or use a tool like gh-pages:
npm install -g gh-pages
gh-pages -d dist/github-pages-angular
```

## Project Structure

```
github-pages-angular/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── src/
│   ├── app/
│   │   ├── app.component.ts    # Root component
│   │   ├── app.module.ts       # Main module
│   │   └── app-routing.module.ts # Routing configuration
│   ├── index.html              # Main HTML file
│   ├── main.ts                 # Entry point
│   └── styles.css              # Global styles
├── angular.json                # Angular CLI configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## Customization

### Change the base href
If you're deploying to a repository with a different name, update the `build:gh-pages` script in `package.json`:

```json
"build:gh-pages": "ng build --configuration production --base-href=/your-repo-name/"
```

### Add global styles
Edit `src/styles.css` for global CSS or import stylesheets in `src/app/app.component.css` for component-specific styles.

### Add Angular Material (Optional)
```bash
ng add @angular/material
```

## Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular CLI Documentation](https://angular.io/cli)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions for Angular](https://angular.io/guide/deployment#github-pages)

## License

MIT
