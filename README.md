# Help Study Abroad — Frontend Technical Assessment

A modern, responsive admin panel built with **Next.js 14**, **Material UI (MUI)**, and **Zustand**, consuming the [DummyJSON](https://dummyjson.com/) public API.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| UI Library | Material UI (MUI) v5 |
| State Management | Zustand v4 |
| HTTP Client | Axios |
| Language | TypeScript |

---

## Features

### 1a. Authentication
- Login page using MUI components
- Calls `POST https://dummyjson.com/auth/login`
- Token & user stored in Zustand + persisted to `localStorage` via `zustand/middleware persist`
- `AuthGuard` component protects all dashboard routes
- Unauthenticated users are redirected to `/login`

### 1b. Users List + Single User View
- Paginated user list (`limit` & `skip` API params)
- Search filter (calls search endpoint)
- Shows name, email, gender, phone, company
- Single user page with full details

### 1c. Products List + Single Product View
- Paginated product grid with MUI cards
- Search bar + category filter dropdown
- Single product page with image carousel, specs, rating

### Part 2: State Management (Zustand)
- `useAuthStore` — authentication state
- `useUsersStore` — users data + pagination + search
- `useProductsStore` — products data + pagination + search + categories

**Why Zustand?** Simple API, tiny bundle (~1kB), built-in async actions, `persist` middleware for localStorage, no boilerplate compared to Redux. Perfect for small-to-medium apps.

### Part 3: UI/UX & Optimization
- All UI uses Material UI components
- Responsive layouts (login, users list, products grid, detail pages)
- `React.memo` on `UserRow` and `ProductCard` to prevent unnecessary re-renders
- `useCallback` on handlers to stabilize references
- API-side pagination (only fetch current page, not entire list)
- **Client-side caching**: results cached in Zustand store keyed by `limit-skip-search-category`. Repeat requests for the same page return immediately without an API call.

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/help-study-abroad
cd help-study-abroad
npm install
```

### Environment Variables

No environment variables are required. The app uses the public DummyJSON API.

If you want to customize token storage, you can set:
```env
# .env.local (optional)
NEXT_PUBLIC_API_BASE=https://dummyjson.com
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

---

## Login Credentials (DummyJSON Demo)

| Field | Value |
|-------|-------|
| Username | `emilys` |
| Password | `emilyspass` |

---

## Project Structure

```
src/
├── app/
│   ├── login/          # Login page
│   ├── dashboard/      # Dashboard
│   ├── users/          # Users list + [id] detail
│   └── products/       # Products list + [id] detail
├── components/
│   ├── auth/           # AuthGuard
│   └── layout/         # AppLayout (sidebar + topbar)
├── store/
│   └── index.ts        # Zustand stores (auth, users, products)
└── lib/
    └── MuiProvider.tsx # MUI theme provider
```

---

## Caching Strategy

Results are cached in Zustand state using a `cache` object keyed by `"limit-skip-search-category"`. Before every API call, the store checks if the key exists. If yes, it restores from cache instantly — no network request. This avoids repeat API calls when navigating back to a previously visited page.
