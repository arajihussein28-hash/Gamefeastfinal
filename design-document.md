# Game Feast — Design Document

## Project Overview

**Game Feast** is a video game discovery and browsing platform designed for gamers who want to explore, search, and learn about games across all platforms and genres.

### Problem Statement

The video game market has grown exponentially, with hundreds of thousands of titles spread across dozens of platforms, stores, and subscription services. For gamers, finding the right game to play next means jumping between Steam, PlayStation Store, Xbox Marketplace, Nintendo eShop, and multiple review sites. There is no single, unified, and visually rich place to browse and discover games.

Game Feast addresses this by providing a centralized, searchable game discovery experience powered by comprehensive real-time data.

### Target Users

| User Type | Goals |
|-----------|-------|
| **Casual Gamers** | Browse trending games, discover popular titles, quick overview of ratings and platforms |
| **Core/Enthusiast Gamers** | Deep search with filters (genre, platform, rating), detailed game information, screenshots |
| **Gaming News Readers** | Stay current with industry news, reviews, guides, and esports coverage |

### What Users Are Trying to Accomplish

- Find their next game to play based on genre, platform, and community ratings
- Compare games across platforms to determine availability
- Read about upcoming releases and industry developments
- Get detailed information (screenshots, developer, rating, playtime) before committing to a purchase

---

## Visual Direction

### Design Philosophy

Dark, immersive theme inspired by modern gaming platforms (Steam, PlayStation UI, Xbox Dashboard). The design prioritizes content — game artwork, screenshots, and data — while maintaining a clean, premium interface.

### Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Background | Near Black | `#0a0a0f` |
| Surface | Dark Card | `#13131a` |
| Primary | Electric Purple | `#8B5CF6` |
| Secondary | Cyan | `#06B6D4` |
| Accent | Hot Pink | `#EC4899` |
| Text | Light Slate | `#e2e8f0` |
| Text Muted | Slate | `#94a3b8` |

### Typography

- **Headings**: Outfit (700-800 weight) — bold, modern geometric sans-serif
- **Body**: Inter (300-600 weight) — highly readable screen-optimized sans-serif
- Source: Google Fonts

### Visual Effects

- **Glassmorphism**: Translucent cards with backdrop blur and subtle borders
- **Neon gradients**: Purple-to-cyan gradient accents on CTAs, text highlights, and hover states
- **Micro-animations**: Hover scales, scroll-triggered fade-ins, skeleton loading placeholders
- **Floating particles**: Animated particles on the home page hero for visual depth

---

## Site Architecture

```
index.html (Home)
├── Hero section with CTA
├── Trending games (API)
├── Features overview
├── News preview
└── Newsletter signup

games.html (Catalog) — Vue.js 3
├── Search bar
├── Genre/Platform/Sort filters
├── Game cards grid (API)
└── Load more pagination

game-detail.html (Details)
├── Hero with game background
├── Game description
├── Screenshots gallery + lightbox
├── Sidebar: rating, info, platforms
└── Similar games (API)

news.html (News)
├── Category filter tabs
├── Featured article
└── Article cards grid (JSON data)

about.html (About)
├── Mission & stats
├── Team member cards
├── Contact form with validation
└── FAQ accordion
```

---

## Responsive Design Strategy

| Breakpoint | Target | Layout Behavior |
|-----------|--------|----------------|
| > 1200px | Desktop | Full multi-column layouts, hover effects active |
| 768–1200px | Tablet | 2-column grids, condensed spacing |
| < 768px | Mobile | Single-column, hamburger nav, stacked sections |
| < 480px | Small Mobile | Full-width cards, reduced padding |

### Key Responsive Adaptations

- Navigation collapses to a slide-in hamburger menu below 768px
- Game card grids switch from 4/3-column to 2-column to single-column
- Footer grid collapses from 4-column to 2-column to single-column
- Hero section text sizes scale using `clamp()` for fluid typography
- Form elements go full-width on mobile
- Featured news card switches from horizontal to vertical layout

---

## Data Architecture

### RAWG API Integration

- **Endpoints used**:
  - `GET /games` — List/search games with filters
  - `GET /games/{id}` — Single game details
  - `GET /games/{id}/screenshots` — Game screenshots
  - `GET /genres` — List of genres for filter dropdown
  - `GET /platforms/lists/parents` — Platform families for filters
- **Authentication**: API key (free tier)
- **Error handling**: Loading skeletons, error states with retry, empty state messaging

### Local Data

- `data/news.json` — Static array of 10 gaming news articles with categories, content, images, and metadata

---

## Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| CSS Framework | Vanilla CSS | Maximum control, custom design system, no bloat |
| JS Framework | Vanilla JS + Vue.js 3 (CDN) | Vanilla for most pages, Vue for complex catalog |
| API | RAWG | Free, comprehensive, well-documented, real data |
| Hosting | GitHub Pages | Free, integrated with version control, simple deployment |
| Fonts | Google Fonts (Inter, Outfit) | Modern, high quality, free, fast CDN |
