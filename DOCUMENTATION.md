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
8. [Components & Context](#8-components--context)
9. [API Layer & Endpoints](#9-api-layer--endpoints)
10. [Admin Panel & Reels Manager](#10-admin-panel--reels-manager)
11. [Seller Portal](#11-seller-portal)
12. [Demo Credentials & Setup](#12-demo-credentials--setup)

---

## 1. Project Overview

YourBaazar V2 is a modern Indian e-commerce platform inspired by Ajio, Myntra & Meesho.
It features **three separate portals** with role-based access control:

| Portal | Route | Primary Functions |
|---|---|---|
| **Customer Store** | `/` | Browse products, wishlist, shopping cart, orders, live order tracking |
| **Seller Studio** | `/seller/*` | Upload products, manage inventory, draft submissions, track payouts |
| **Admin Governance** | `/admin/*` | Seller approvals, product draft reviews, video reels manager, payout settlements |

### Key Platform Highlights
- 🎬 **YouTube Shorts Reels**: Homepage grid featuring auto-play on viewport scroll with `IntersectionObserver`.
- 🔐 **Cookie-Based Middleware Auth**: Dynamic Edge middleware route protection.
- 🛒 **Cart & Wishlist Sync**: Synchronized across local storage and backend endpoints.
- 💰 **Merchant Settlement Engine**: Built-in wallet overview for seller payouts.
- 📱 **Mobile-First Design**: Responsive navigation with dedicated mobile bottom tab bar.

---

## 2. Tech Stack

### Frontend
- **Framework**: Next.js 15.5.24 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 3.x
- **Icons**: Lucide React

### Backend & Infrastructure
- **API Framework**: FastAPI (Python)
- **Database**: MySQL 8.0
- **Cache**: Redis 7.0
- **Containerization**: Docker Compose

---

## 3. Project Structure

```
yourbaazar_v2/
├── README.md                   ← Root documentation
├── DOCUMENTATION.md            ← Complete project documentation copy
├── docker-compose.yml          ← MySQL + Redis + FastAPI services
├── backend/                    ← FastAPI backend application
│   └── app/
│       ├── main.py
│       ├── core/
│       └── modules/
│           ├── accounts/
│           ├── products/
│           ├── cart/
│           └── orders/
└── frontend/                   ← Next.js 15 frontend application
    └── src/
        ├── app/                ← App Router pages
        │   ├── admin/          ← Admin Governance portal
        │   ├── seller/         ← Seller Studio portal
        │   ├── products/       ← Catalog & Product details
        │   ├── cart/           ← Shopping Cart page
        │   ├── login/          ← Login pages
        │   └── page.tsx        ← Main Storefront
        ├── components/         ← Navbars & UI components
        ├── context/            ← Auth & Cart Context providers
        ├── data/               ← Mock fallback datasets
        ├── lib/                ← API Client (`api.ts`)
        └── middleware.ts         subterranean Edge Route Guard
```

---

## 4. Getting Started

### Quick Start (Demo / Standalone Mode)

```bash
cd yourbaazar_v2/frontend
npm install
npm run dev
# Server running at http://localhost:3000
```

### Full-Stack Mode (Docker Services)

```bash
# 1. Spin up backend services
cd yourbaazar_v2
docker-compose up -d

# 2. Launch frontend dev server
cd frontend
npm run dev
```

---

## 5. Authentication & Route Protection

### Authentication Flow
1. User logs in at `/login`, `/seller/login`, or `/admin/login`.
2. `AuthContext.login()` executes login request against backend API (`/api/v1/accounts/login`).
3. If backend is unavailable, it gracefully falls back to mock authentication token.
4. Token and User payload are saved in `localStorage`.
5. Browser cookies (`ybz_token` and `ybz_role`) are set.
6. Navigation executes via `window.location.href` to force full HTTP request so `middleware.ts` reads fresh cookies immediately.

### Middleware Guards (`src/middleware.ts`)
- **`/admin/*`**: Requires `ybz_role=admin` cookie (excluding `/admin/login`).
- **`/seller/*`**: Requires `ybz_role=seller` or `admin` cookie (excluding `/seller/login` & `/seller/register`).
- Missing or unauthorized requests are redirected to respective login endpoints.

---

## 6. Video Reels System

- Managed by Administrators under `/admin/reels`.
- Accepts standard YouTube watch URLs and YouTube Shorts URLs.
- Saved dynamically to `localStorage` key `ybz_backend_video_reels`.
- Renders on homepage via embedded iframe with automated playback controls matching viewport intersection.

---

## 7. Demo Credentials

| Role | Email | Password | Access Route |
|---|---|---|---|
| **Admin** | `admin@yourbaazar.com` | `admin123` | `/admin/sellers`, `/admin/reels` |
| **Seller** | `seller@yourbaazar.com` | `seller123` | `/seller/dashboard` |
| **Customer** | `demo@yourbaazar.com` | `demo123` | Storefront `/` |

*Note: All login screens feature 1-Click Demo Login options.*
