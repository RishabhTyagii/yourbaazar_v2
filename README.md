# YourBaazar V2 — Complete Project Documentation

> **India's Hype E-Commerce Platform** — Full-stack, production-ready e-commerce system with separate Customer, Seller, and Admin portals.

---

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Getting Started](#4-getting-started)
5. [Authentication System](#5-authentication-system)
6. [Route Protection (Middleware)](#6-route-protection-middleware)
7. [Frontend — All Pages & Routes](#7-frontend--all-pages--routes)
8. [Components](#8-components)
9. [Context / State Management](#9-context--state-management)
10. [API Layer](#10-api-layer)
11. [Backend API Endpoints](#11-backend-api-endpoints)
12. [Admin Panel](#12-admin-panel)
13. [Seller Portal](#13-seller-portal)
14. [Video Reels System](#14-video-reels-system)
15. [Database & Infrastructure](#15-database--infrastructure)
16. [Demo Credentials](#16-demo-credentials)
17. [Known Issues & Notes](#17-known-issues--notes)

---

## 1. Project Overview

YourBaazar V2 is a modern Indian e-commerce platform inspired by Ajio, Myntra & Meesho.
It features **three separate portals** with role-based access:

| Portal | URL Prefix | Purpose |
|---|---|---|
| **Customer Store** | `/` | Browse products, cart, orders |
| **Seller Studio** | `/seller/*` | Upload products, manage orders, wallet |
| **Admin Governance** | `/admin/*` | Approve sellers, review drafts, settle payouts |

### Key Features
- 🎬 **YouTube Shorts Reels** — Auto-play/pause on homepage with IntersectionObserver
- 🔐 **Role-based Auth** — Cookie-based middleware guards all seller/admin routes
- 🛒 **Cart & Wishlist** — Persistent via localStorage + backend sync
- 📦 **Order Tracking** — Multi-step timeline UI
- 💰 **Seller Wallet** — Weekly payout settlement system
- 📱 **Fully Responsive** — Mobile-first with bottom nav bar
- 🎨 **Ajio/Flipkart Level UI** — Glassmorphic touches, gradient cards, smooth animations

---

## 2. Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 15.5.24 | React framework, App Router |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 3.x | Utility-first styling |
| **lucide-react** | latest | Icon library |
| **React Context** | built-in | State management |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **FastAPI** | latest | Python REST API |
| **MySQL** | 8.0 | Primary database |
| **Redis** | 7 | Caching & sessions |
| **JWT** | — | Token-based authentication |

---

## 3. Project Structure

```
yourbaazar_v2/
├── docker-compose.yml          ← MySQL + Redis + Backend containers
├── DOCUMENTATION.md            ← Main project documentation
├── backend/                    ← FastAPI Python backend
│   └── app/
│       ├── main.py
│       ├── core/
│       └── modules/
│           ├── accounts/
│           ├── products/
│           ├── cart/
│           └── orders/
└── frontend/                   ← Next.js 15 frontend
    └── src/
        ├── app/                ← All pages (App Router)
        │   ├── admin/          ← Admin portal pages
        │   ├── seller/         ← Seller studio pages
        │   ├── products/       ← Product catalog & details
        │   ├── cart/           ← Shopping cart
        │   ├── login/          ← Login pages
        │   └── page.tsx        ← Homepage
        ├── components/         ← Navbar, Footer, UI components
        ├── context/            ← Auth & Cart React Contexts
        ├── data/               ← Mock data fallbacks
        ├── lib/                ← API client layer
        └── middleware.ts        ← Route guard middleware
```

---

## 4. Getting Started

### Quick Start (Demo Mode)

```bash
cd yourbaazar_v2/frontend
npm install
npm run dev
# Open: http://localhost:3000
```

### Full Stack Mode (with Backend)

```bash
# 1. Start MySQL + Redis + FastAPI via Docker
cd yourbaazar_v2
docker-compose up -d

# 2. Start frontend dev server
cd frontend
npm run dev
```

---

## 5. Authentication System

Authentication supports both real API endpoints and mock fallback when the backend is offline.

### Flow
1. User submits credentials via login form.
2. `AuthContext.login()` attempts authentication via `authApi.login()`.
3. Stores token and user info in `localStorage`.
4. Sets HTTP cookies (`ybz_token`, `ybz_role`) so Next.js middleware can inspect authorization.
5. Uses `window.location.href` to trigger a full navigation so middleware receives fresh cookies.

---

## 6. Route Protection (Middleware)

`src/middleware.ts` guards sensitive routes:
- `/admin/*` requires `ybz_role=admin` cookie.
- `/seller/*` requires `ybz_role=seller` or `admin` cookie.
- Unauthenticated requests are redirected to `/admin/login` or `/seller/login`.

---

## 7. Demo Credentials

| Role | Email | Password | Access Path |
|---|---|---|---|
| **Admin** | `admin@yourbaazar.com` | `admin123` | `/admin/sellers`, `/admin/reels` |
| **Seller** | `seller@yourbaazar.com` | `seller123` | `/seller/dashboard` |
| **Customer** | `demo@yourbaazar.com` | `demo123` | Storefront |

*1-Click Demo Login buttons are available on all login screens for quick testing.*

---

## 8. Video Reels System

- Managed via Admin Panel at `/admin/reels`.
- Supports YouTube Shorts and standard video URLs.
- Admin changes persist in `localStorage` key `ybz_backend_video_reels`.
- Homepage renders videos with muted auto-play on scroll using `IntersectionObserver`.

---

*Documentation updated: August 31, 2026*
