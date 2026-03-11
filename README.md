# AIOpsLab Landing Page

A modern, responsive landing page for Microsoft's AIOpsLab framework built with Next.js 15, React 19, and Tailwind CSS.

## Features

- ⚡ **Next.js 15** with React Server Components (RSC)
- 🎨 **Dark Mode Premium + Cyberpunk** design system
- 📊 **Real-time GitHub stats** (Stars, Forks, Contributors)
- 🚀 **Optimized performance** - ISR, code splitting, lazy loading
- 📱 **Fully responsive** - Mobile-first design (375px - 1536px)
- ✨ **Smooth animations** - Framer Motion powered interactions
- 🌙 **Night Owl** code syntax highlighting

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Library**: React 19
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11.x
- **Code Highlighting**: Prism React Renderer 2.x
- **GitHub API**: Octokit 3.x
- **Icons**: Lucide React
- **Fonts**: Inter + JetBrains Mono

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/alezhao-att/aiopslab-landing.git
cd aiopslab-landing

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
# Build static export
npm run build

# Output will be in ./out directory
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page (Server Component)
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer
│   ├── CodeBlock.tsx       # Syntax highlighted code
│   └── HeroAnimation.tsx   # Interactive animation
├── sections/
│   ├── HeroSection.tsx
│   ├── FeaturesSection.tsx
│   ├── ArchitectureSection.tsx
│   ├── QuickStartSection.tsx
│   └── GitHubIntegrationSection.tsx
└── lib/
    ├── github.ts           # GitHub API client
    └── utils.ts            # Utilities
```

## Performance

- ✅ Lighthouse Score: >90
- ✅ First Contentful Paint: <1.5s
- ✅ Bundle Size: <350KB
- ✅ Time to Interactive: <2s

## Deployment

Automatically deployed to GitHub Pages via GitHub Actions.

## License

© Microsoft Corporation. All rights reserved.
