# Aivoric AI - Astro 5.0 Enterprise Automation Website

🚀 Modern, high-performance website for Aivoric AI built with Astro 5.0 and Tailwind CSS.

## 🎯 Features

- ✨ **Mobile-First Design** with "Diet Mode" optimizations
- 🎨 **Glassmorphism UI** with premium dark theme
- 🌊 **Smooth Scroll** powered by Lenis
- 🎬 **GSAP Animations** with ScrollTrigger
- 💬 **WhatsApp Chat Simulations** for product demos
- 📱 **Fully Responsive** across all devices
- ⚡ **Optimized Performance** with lazy loading

## 🛠️ Tech Stack

- **Framework**: Astro 5.0
- **Styling**: Tailwind CSS with custom theme
- **Animations**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **Icons**: Lucide Icons
- **Fonts**: Clash Display, JetBrains Mono

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📂 Project Structure

```
src/
├── layouts/
│   └── Layout.astro          # Base layout with SEO
├── components/
│   ├── Canvas/
│   │   └── NeuralOrb.astro   # Particle animation
│   ├── Navbar/
│   │   ├── TopBar.astro      # Top navigation
│   │   └── FloatingDock.astro # Bottom dock nav
│   ├── Sections/
│   │   ├── Hero.astro        # Hero section
│   │   ├── EcosystemChat.astro # WhatsApp demos
│   │   ├── Timeline.astro    # Workflow timeline
│   │   ├── Portfolio.astro   # Project showcase
│   │   ├── PricingComparison.astro # Pricing
│   │   └── FinalCTA.astro    # Call to action
│   └── UI/
│       ├── Footer.astro
│       ├── LoginModal.astro
│       └── Preloader.astro
├── pages/
│   └── index.astro           # Main page
└── styles/
    └── global.css            # Global styles + Tailwind
```

## 🎨 Customization

### Colors
Edit `tailwind.config.mjs`:
```js
colors: {
    void: '#050A14',    // Background
    neon: '#00F0FF',    // Primary accent
    platinum: '#E0E0E0', // Text
}
```

### Mobile Breakpoint
Edit `src/styles/global.css`:
```css
@media (max-width: 768px) { /* Your mobile styles */ }
```

## 📱 Mobile Optimizations

- Navigation buttons: `3.5rem` (reduced from 4rem)
- Dock width: `95%` on mobile
- Typography capped: `2.5rem` max on mobile
- Hero buttons: Full width on mobile
- Reduced padding for better thumb reach

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm run build
# Push to GitHub and connect to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder
```

## 📄 License

Copyright © 2026 Aivoric AI. All rights reserved.

## 🤝 Contact

- WhatsApp: [+62 858-0415-5383](https://wa.me/6285804155383)
- Email: deapnvelkang@gmail.com

---

Built with 💙 using Astro 5.0
