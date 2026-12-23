# Syed Ibrahim — AWS Cloud & DevOps Engineer Portfolio

[![Live Demo](https://img.shields.io/badge/Live-Demo-00d4ff?style=for-the-badge&logo=netlify)](https://syedibrahim.netlify.app)
[![GitHub](https://img.shields.io/badge/GitHub-syedibrahimdev20--bot-181717?style=for-the-badge&logo=github)](https://github.com/syedibrahimdev20-bot)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/syed-ibrahim-dev)

A premium, immersive 3D portfolio showcasing AWS Cloud & DevOps engineering skills with interactive infrastructure visualizations, real-time GitHub stats, and modern web technologies.

## ✨ Features

### 🎯 3D Interactive Visualizations
- **Hero Scene** — Floating AWS service nodes (EC2, S3, Lambda, RDS, ECS, EKS, CloudFront, VPC, IAM) with dynamic connections and particle atmosphere
- **Architecture Playground** — Interactive node graph of a production AWS infrastructure (Route 53 → CloudFront → WAF → ALB → ECS Fargate → RDS/ElastiCache/S3) with click-to-inspect details
- **Pipeline Workflow** — Animated CI/CD pipeline visualization with particle flow representing build/deploy stages

### 🎨 Modern Design System
- Dark theme with cyan/blue/violet neon accents
- Glassmorphism cards with backdrop blur
- Space Grotesk (display) + Inter (body) + JetBrains Mono (technical) typography
- CSS custom properties for consistent theming
- Fully responsive: ≤480px, 768px, 1024px, ≥1440px breakpoints

### ⚡ Animations & Interactions
- GSAP ScrollTrigger reveal animations (staggered, directional)
- Lenis smooth scrolling with native feel
- prefers-reduced-motion support (accessibility first)
- High contrast mode support

### 🔧 Technical Integrations
- **GitHub API** — Live profile stats (repos, followers, following) + recent repositories
- **EmailJS** — Contact form with client-side validation
- **Three.js** — WebGL 3D rendering with OrbitControls
- **Backend API** — Express server with Helmet CSP, CORS, rate limiting, compression

### 📱 Sections
1. **Hero** — 3D AWS infrastructure + animated stats
2. **About** — Profile, skills summary, downloadable resume
3. **Skills** — Categorized cloud/devops/tools with proficiency
4. **Projects** — 6 featured projects with modal details
5. **Architecture** — Interactive 3D infrastructure diagram
6. **Workflow** — CI/CD pipeline visualization
7. **Journey** — Timeline of education & projects
8. **GitHub** — Live API data + repo showcase
9. **Resume CTA** — Download + social links
10. **Contact** — Validated form + contact info
11. **Footer** — Navigation + social links

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone repository
git clone https://github.com/syedibrahimdev20-bot/Portfolio.git
cd Portfolio

# Install dependencies
npm install
cd backend && npm install && cd ..

# Configure environment
cp .env.example .env
cp backend/src/.env.example backend/src/.env  # Create this file
# Edit .env files with your credentials
```

### Environment Variables

**Root `.env`** (for frontend build-time config):
```env
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key
```

**Backend `backend/src/.env`**:
```env
PORT=3001
NODE_ENV=development
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key
GITHUB_TOKEN=ghp_xxxxxxxxxxxx  # Optional: for higher GitHub API rate limits
FRONTEND_URL=http://localhost:3000
```

### Development

```bash
# Run both frontend & backend concurrently
npm run dev

# Or separately:
npm run dev:backend  # http://localhost:3001
npm run dev:frontend # http://localhost:3000
```

### Production Build

```bash
# Backend serves frontend in production
NODE_ENV=production npm start
# Visit http://localhost:3001
```

## 🌐 Netlify Deployment

### Option 1: Netlify CLI (Recommended)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy from project root
netlify deploy --prod --dir=frontend
```

### Option 2: Git Integration (Auto-deploy)

1. Push this repo to GitHub
2. Go to [Netlify Dashboard](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect GitHub → Select this repository
5. Configure build settings:
   - **Base directory**: `frontend`
   - **Build command**: `echo 'Static site - no build needed'`
   - **Publish directory**: `frontend`
6. Add environment variables in Netlify dashboard:
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   - `EMAILJS_PUBLIC_KEY`
7. Deploy!

### Netlify Configuration

The `frontend/_redirects` file handles SPA routing:
```
/*    /index.html   200
```

## 📁 Project Structure

```
Portfolio/
├── frontend/                 # Static frontend
│   ├── index.html           # Main HTML (11 sections)
│   ├── style.css            # Design system + components
│   ├── script.js            # Three.js, GSAP, GitHub API, EmailJS
│   └── _redirects           # Netlify SPA redirect
├── backend/                  # Express API server
│   ├── src/
│   │   ├── server.js        # Main server with security
│   │   └── .env             # Backend env (gitignored)
│   └── package.json
├── .env.example             # Frontend env template
├── .gitignore
├── package.json             # Root scripts
└── README.md
```

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **3D Graphics** | Three.js (r162), OrbitControls |
| **Animation** | GSAP 3.12, ScrollTrigger, Lenis |
| **Icons** | Lucide Icons |
| **Fonts** | Space Grotesk, Inter, JetBrains Mono (Google Fonts) |
| **Backend** | Express 4.18, Helmet, CORS, express-rate-limit, compression |
| **Email** | EmailJS (browser SDK) |
| **API** | GitHub REST API v3 |
| **Deployment** | Netlify (frontend), Render/Railway/EC2 (backend) |

## 📊 Performance

- **Lazy-loaded** Three.js modules via importmap
- **Preconnect** hints for CDNs (jsdelivr, unpkg, fonts.googleapis)
- **Compression** (gzip/brotli) via Express middleware
- **Caching** — 1yr cache for static assets in production
- **Reduced motion** — Disables all animations when requested
- **IntersectionObserver** — Pauses off-screen 3D scenes

## ♿ Accessibility

- Semantic HTML5 with ARIA landmarks
- Skip-to-content link
- Focus-visible outlines
- prefers-reduced-motion respected
- prefers-contrast: high supported
- Screen reader friendly (aria-live, aria-label)
- Keyboard navigable modals with focus trap

## 🔒 Security

- Helmet.js with strict CSP
- CORS restricted to FRONTEND_URL
- Rate limiting (100 req/15min)
- Input validation (10kb body limit)
- No eval/unsafe-inline in production CSP
- Environment variables for secrets

## 📝 License

MIT License — feel free to use as a template for your own portfolio.

## 🤝 Connect

- **Email**: syed.ibrahim.dev20@gmail.com
- **GitHub**: [@syedibrahimdev20-bot](https://github.com/syedibrahimdev20-bot)
- **LinkedIn**: [syed-ibrahim-dev](https://linkedin.com/in/syed-ibrahim-dev)

---

Built with ❤️ using vanilla JS, Three.js, GSAP & Lenis — no frameworks required.