# Detroit Paris - AI Production House Website

A stunning, award-winning creative agency website inspired by Detroit Paris. Built with Next.js 16, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

![Detroit Paris Website](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80)

## ✨ Features

- **Loading Screen** - Animated logo with progress indicator
- **Hero Section** - Large "CRAFTING CULTURE" typography with scroll parallax
- **Talent Showcase** - Horizontal draggable gallery
- **Projects Grid** - Portfolio with hover effects
- **Services Section** - Numbered service list
- **Insights Section** - Blog/article cards
- **Book Section** - Featured content download CTA
- **Footer** - Contact and social links

## 🎨 Design

- **Font**: Barlow (Google Fonts)
- **Color Scheme**: Minimalist black (#0B0B0B) & white
- **Animations**: GSAP + Framer Motion
- **Responsive**: Mobile-first design

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion + GSAP
- **Font Loading**: next/font/google

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── detroit/         # Detroit-specific components
│   │   ├── BookSection.tsx
│   │   ├── DetroitLogo.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── InsightsSection.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── MenuOverlay.tsx
│   │   ├── Navigation.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ServicesSection.tsx
│   │   └── TalentShowcase.tsx
│   └── ui/              # shadcn/ui components
├── hooks/
└── lib/
```

## 📄 License

MIT License

## 🙏 Credits

Inspired by [Detroit Paris](https://www.detroit.paris/) - AI Production House in Paris.
