# NOVA SHOP – Mobile Application

A high-performance luxury mobile shopping application engineered with **React Native**, **Expo (SDK 58)**, **TypeScript**, and **Expo Router**. Designed for seamless mobile-first commerce with fluid 60fps animations, haptic feedback, responsive grid layouts, and offline state persistence.

---

## Architecture Overview

```
src/
├── app/                      # Expo Router File-Based Routing (Native navigation stacks)
│   ├── _layout.tsx           # Global Providers (Auth, Cart, Wishlist, Orders, Notifications)
│   ├── index.tsx             # Animated Luxury Brand Splash Screen
│   ├── onboarding.tsx        # High-res Paged Onboarding Walkthrough
│   ├── (tabs)/               # Bottom Tab Navigator
│   │   ├── _layout.tsx       # Tab Bar Configuration with Dynamic Badges
│   │   ├── index.tsx         # Home (Hero Carousels, 10 Departments, Best Sellers, Flash Sale)
│   │   ├── explore.tsx       # Product Discovery, Department Pills, Multi-Criteria Filters
│   │   ├── wishlist.tsx      # Saved Items with Quick-Bag Action
│   │   ├── cart.tsx          # Real-time Bag, Voucher Engine, Shipping Calculation
│   │   └── profile.tsx       # Member Profile, Order Tracking, Quick Stats
│   ├── auth/                 # Authentication Flows
│   │   ├── login.tsx         # Apple, Google, and Email/Password Sign-In
│   │   ├── signup.tsx        # New Member Registration & Agreement Validation
│   │   ├── forgot-password.tsx
│   │   ├── reset-password.tsx
│   │   └── profile-setup.tsx # Avatar Customization & Personal Profile
│   ├── product/[id].tsx      # Product Page (Multi-Image Carousel, Swatches, Sizing, Reviews)
│   ├── search.tsx            # Live Typeahead Search, Suggestions, Persistent History
│   ├── checkout/             # Checkout Flow
│   │   ├── index.tsx         # Address Selection, Shipping Options, 256-Bit SSL Payment
│   │   └── success.tsx       # Order Confirmation & Receipt Breakdown
│   ├── orders/               # Orders & Tracking
│   │   ├── index.tsx         # Order History (All, In Transit, Delivered)
│   │   └── [id].tsx          # Step-by-Step Courier Progress Stepper (FedEx Tracking)
│   ├── addresses/index.tsx   # Saved Shipping Destinations Manager
│   ├── notifications.tsx     # Notification Center with Filtered Types & Badges
│   └── settings/index.tsx    # App Preferences, Biometrics, Regional Currencies, Concierge Desk
├── components/               # Reusable Modular UI Components
│   ├── common/               # Header, Button, Input, Badge, EmptyState
│   ├── home/                 # HeroBanner, SectionHeader
│   ├── product/              # ProductCard, ProductHorizontalCard, CategoryPill, FilterModal
│   └── cart/                 # CartItemRow, OrderSummaryCard
├── constants/                # Design Tokens & Theme
│   ├── theme.ts              # Luxury Palette (#111111, #4263EB), Typography, Spacing, Shadows
│   └── categories.ts         # 10 Curated Product Departments
├── context/                  # Centralized Reactive State Providers (AsyncStorage Synced)
│   ├── AuthContext.tsx       # Session State & Authentication
│   ├── CartContext.tsx       # Shopping Bag, Calculations, Voucher Validation
│   ├── WishlistContext.tsx   # Saved Wishlist Items
│   ├── OrderContext.tsx      # Order History & Shipping Addresses
│   └── NotificationContext.tsx# In-App Notifications & Unread Counts
├── data/                     # Curated Catalog Data & Vouchers
│   └── mockData.ts           # 30+ Detailed Products across 10 Departments
├── services/                 # External Integrations & Storage
│   ├── storage.ts            # Typed Safe AsyncStorage Wrapper
│   └── supabase.ts           # Supabase Cloud Client Integration
└── types/                    # Enterprise TypeScript Interfaces
    └── index.ts
```

---

## Design System

* **Primary**: `#111111` (Deep Obsidian Black)
* **Secondary**: `#FFFFFF` (Pure White)
* **Accent**: `#4263EB` (Electric Cobalt)
* **Surface Background**: `#F7F7F8` (Soft Light Grey)
* **Typography**: Clean contemporary sans-serif hierarchy with tracking optimization
* **Elevation**: Multi-layered soft drop shadows (`#000` at 5%–12% opacity)
* **Haptics**: Native tactile feedback integrated via `expo-haptics`

---

## Key Features

1. **Brand Discovery & Home**:
   * Dynamic greeting and real-time delivery destination locator.
   * Swipeable seasonal promo hero banners with customizable CTA routing.
   * Horizontal and 2-column discovery feeds (*Trending Now*, *Best Sellers*, *New Arrivals*, *Recommended*).
   * 10 Department Categories with high-definition imagery.

2. **Advanced Filtering & Sorting**:
   * Bottom sheet modal with instant multi-facet filtering.
   * Filter by price tier, designer brand, minimum star rating, deals only, and in-stock inventory.
   * Sorting by Popularity, Newest Arrivals, Price (Low-High / High-Low), and Best Rated.

3. **Product Experience**:
   * Multi-photo swipeable gallery with position dots.
   * Live color swatch selection with visual color indicator.
   * Dynamic size guide selector with international sizing options.
   * Key features bullet points, stock level indicators, and verified customer reviews.
   * One-tap instant checkout ("Buy Now") or addition to bag.

4. **Bag & Voucher Engine**:
   * Subtotal, automated shipping threshold (Free delivery on orders > \$100), and 8% sales tax calculation.
   * Voucher promo code verification (e.g. `NOVA20` for 20% off, `WELCOME10` for 10% off).

5. **256-Bit SSL Checkout & Tracking**:
   * Multi-address manager with default address flag.
   * Shipping speed tier selection (Standard, Express Air, White Glove Overnight).
   * Payment gateways (Apple Pay, Credit/Debit Card, Pay on Delivery).
   * Live order status stepper with FedEx tracking number.

---

## Getting Started

### Prerequisites
* Node.js 20+ installed
* Expo Go app installed on your iOS or Android device

### Installation
```bash
# Clone the repository
git clone <repo-url>
cd mobile_app2

# Install dependencies
npm install

# Start development server
npx expo start
```

Scan the terminal QR code with the iOS Camera app or Expo Go on Android.

---

## Scripts

```bash
npx expo start          # Run development server
npx tsc --noEmit        # Run TypeScript typecheck
npx expo export -p ios  # Production Metro bundle verification
```

---

## License
Proprietary & Confidential. All rights reserved © 2026 NOVA SHOP Inc.
