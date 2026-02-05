# Stardust ✨

Turn discovery into projects with AI. A creative exploration tool for designers and hobbyists.

## Features

- 🌟 **Constellation View** - Visualize your topics as interconnected stars
- 💬 **AI Chat** - Explore ideas with an AI assistant
- 🎨 **Beautiful UI** - Dark theme with animated constellations
- 💾 **Local Storage** - Your data persists between sessions

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment

### Option 1: Vercel (Recommended - Easiest)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" → Import your repository
4. Vercel auto-detects Vite - just click "Deploy"
5. Your app will be live in ~1 minute!

### Option 2: Netlify

1. Push this folder to a GitHub repository
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repo
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 3: GitHub Pages

1. Add to `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```
2. Run `npm run build`
3. Push the `dist` folder to a `gh-pages` branch
4. Enable GitHub Pages in repo settings

### Option 4: Manual Deploy (Any Static Host)

```bash
npm run build
```

Upload the contents of the `dist` folder to any static hosting service (AWS S3, Firebase Hosting, Cloudflare Pages, etc.)

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)
- localStorage for persistence

## License

MIT
