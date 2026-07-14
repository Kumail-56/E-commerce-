# LUXE — Premium E-Commerce Platform

A production-ready, full-stack e-commerce platform built with React, TypeScript, Vite, Tailwind CSS, and Supabase. Features a modern dark-mode-first design, comprehensive product catalog, cart, checkout, user profiles, admin dashboard, and more.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS (dark mode default)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form
- **Routing:** React Router v6 (lazy-loaded routes with code splitting)
- **Backend:** Supabase (PostgreSQL, Auth, Storage, RLS)
- **Database:** PostgreSQL via Supabase with Row Level Security

## Features

### Customer Features
- **Home Page:** Hero banner, featured products, trending, new arrivals, best sellers, flash sale, categories, brands, testimonials, newsletter
- **Product Catalog:** Professional product cards with multiple images, ratings, reviews, wishlist, quick view, add to cart, buy now
- **Product Details:** Image gallery with zoom, size/color selectors, quantity selector, tabs (description, specifications, reviews), related products, recently viewed
- **Search & Filter:** Global search, category/brand/price/rating/availability filters, sort by price/rating/popularity/newest
- **Shopping Cart:** Add/remove/update quantity, apply coupons, save for later, tax & shipping calculation
- **Checkout:** Billing/shipping address, payment method selection (COD or card UI), order confirmation
- **User Profile:** Avatar upload, personal info, address management, order history, settings
- **Order Tracking:** Status timeline (pending → processing → shipped → delivered)
- **Wishlist:** Save favorite products
- **Authentication:** Email/password sign up, login, logout, forgot password, protected routes, session persistence

### Admin Features
- **Dashboard Overview:** Stats cards (products, orders, revenue, users), recent orders, low stock alerts
- **Product Management:** Full CRUD with all fields, flags, and images
- **Category Management:** Full CRUD
- **Order Management:** View all orders, update status
- **User Management:** View users, toggle admin status
- **Coupon Management:** Full CRUD for discount codes

### Technical Features
- Dark/light mode toggle with persistence
- Skeleton loading states
- Toast notifications
- Route code splitting (lazy loading)
- Image lazy loading
- Responsive design (mobile to desktop)
- Row Level Security on all database tables
- Guest cart (localStorage) with sync on login
- Recently viewed products

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Setup

Copy the example env file and fill in your Supabase credentials:

```bash
cp .env.example .env
```

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Running the App

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run typecheck # Type checking
npm run lint     # ESLint
```

## Database Setup

The app uses Supabase (PostgreSQL). The schema is auto-created via migrations:

- `profiles` — User profile data (auto-created on signup via trigger)
- `categories` — Product categories
- `products` — Product catalog
- `reviews` — Product reviews
- `coupons` — Discount codes
- `addresses` — User shipping/billing addresses
- `orders` — Placed orders
- `order_items` — Order line items
- `cart_items` — Shopping cart
- `wishlist_items` — Saved products
- `notifications` — In-app notifications
- `newsletter_subscribers` — Email newsletter signups
- `recently_viewed` — Recently viewed products

### Row Level Security
All tables have RLS enabled. Users can only access their own data (cart, orders, addresses, wishlist, etc.). Public data (products, categories, coupons, reviews) is readable by all.

### First Admin User
The first user to sign up is automatically assigned admin privileges.

## Project Structure

```
src/
├── components/      # Reusable UI components
├── context/         # React contexts (Auth, Cart, Wishlist, Theme, Toast)
├── hooks/           # Custom data-fetching hooks
├── lib/             # Supabase client and utilities
├── pages/           # Route pages (lazy-loaded)
├── types/           # TypeScript type definitions
├── App.tsx          # Root app with routing
├── main.tsx         # Entry point
└── index.css        # Global styles & Tailwind
```

## Deployment

### Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add environment variables in Vercel project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy — Vercel will auto-detect Vite and run `npm run build`

### Build Settings
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

## License

This project is for educational and portfolio purposes.
