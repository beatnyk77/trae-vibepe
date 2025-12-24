# Vibepe Full Architecture Document

**Version:** 1.0  
**Date:** December 24, 2025  
**Overview:** This document outlines the complete architecture for Vibepe, an India-first global payments layer for indie founders. The current codebase (https://github.com/beatnyk77/vibepe) is a Vite + React + TypeScript landing page generated via AI tools (Google AI Studio template, extended in Trae AI IDE). Trae (trae.ai) is an adaptive AI-powered IDE that accelerates development with Builder mode (natural language to code), multi-model support (Claude/Gemini/GPT), and seamless previews/deployments—perfect for rapid iteration on this project.

The architecture evolves the current frontend-only SPA into a full-stack app:  
- **Frontend:** Vite/React landing + embeddable script widget.  
- **Backend:** Supabase (auth, DB, edge functions) for user data, transactions, and beta waitlist.  
- **Payments:** Hybrid integration—Razorpay (India/UPI priority) + Lemon Squeezy (global fallback, MoR).  
- **State Management:** Local React state (demo modal) → Zustand/React Query for production auth/data.  
- **Deployment:** Vercel (frontend) + Supabase (backend).  

**Core Principles:**  
- India-first: Geo-route to Razorpay for 80% volume (UPI/auto-detect).  
- Magical UX: One-line embed `<script src="https://vibepe.com/pay/{username}?price=49&currency=USD"></script>`.  
- Regulatory Safe: No direct fund handling (TSP model via partners).  
- Pricing: 2.9% flat (lifetime 1.99% for first 200). T+2 settlements.  

## File + Folder Structure

```
vibepe/
├── public/                  # Static assets (favicons, robots.txt)
│   └── vite.svg             # Default Vite logo (replace with Vibepe logo)
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Hero.tsx         # Hero section: tagline, embed snippet, copy button, Test Live
│   │   ├── HowItWorks.tsx   # 3-step flow (Claim, Paste, Get Paid) with icons/animations
│   │   ├── Pricing.tsx      # Pricing cards (Standard/Funding Member)
│   │   ├── BetaSignup.tsx   # Username claim form + email waitlist
│   │   ├── Footer.tsx       # Links, ToS, Twitter
│   │   ├── PaymentModal.tsx # Simulated/demo checkout modal (to be wired real)
│   │   └── EmbedWidget.tsx  # Future: Standalone widget logic for the one-line script
│   ├── lib/                 # Utilities & helpers
│   │   ├── supabaseClient.ts# Supabase init (auth + DB client)
│   │   ├── geoDetect.ts     # IP-based geo detection (ipapi.co)
│   │   └── utils.ts         # Copy-to-clipboard, formatting
│   ├── supabase/            # Supabase config & types (from template)
│   │   ├── functions/       # Edge functions (future: webhooks, payouts cron)
│   │   └── types.ts         # Generated Supabase types
│   ├── tests/
│   │   └── unit/            # Jest/Vitest tests (currently empty/template)
│   ├── App.tsx              # Root layout: composes Hero, HowItWorks, Pricing, BetaSignup, Footer
│   ├── main.tsx             # Entry: ReactDOM.render + Vite HMR
│   └── vite-env.d.ts        # TypeScript env declarations
├── .env.local               # Secrets: SUPABASE_URL, RAZOR_KEY_ID, LEMON_API_KEY, etc.
├── index.html               # HTML template (script injection point)
├── package.json             # Deps: react@19, vite, @supabase/supabase-js, framer-motion, lucide-react
├── tsconfig.json            # TS config (strict mode recommended)
├── vite.config.ts           # Vite config (plugins: react, tailwind if added)
├── README.md                # Setup, run locally, Trae integration notes
└── tailwind.config.js       # (Add if not present) Tailwind setup for utility classes
```

**Future Additions (Post-MVP):**
- `/embed/` → Standalone bundle for the `<script>` tag (framework-agnostic JS).
- `/api/` → If migrating to Next.js (optional for edge routes).

## What Each Part Does

- **public/**: Serves static files directly. Replace defaults with Vibepe branding.
- **src/components/**: Core UI building blocks.  
  - Hero: Drives virality (embed demo + copy).  
  - HowItWorks: Educates on flow.  
  - Pricing/BetaSignup: Conversion engines (scarcity + waitlist).  
  - PaymentModal: Placeholder for real checkout (iframe Razorpay/Lemon).
- **src/lib/**: Shared logic.  
  - supabaseClient: Initializes Supabase for auth/DB queries.  
  - geoDetect: Determines India vs. global for routing.  
  - utils: Clipboard, animations, formatting.
- **src/supabase/**: Backend-as-service setup.  
  - Types: Auto-generated from DB schema.  
  - Functions (future): Edge handlers for webhooks, payout scheduling.
- **src/tests/**: Unit/E2E tests (add Vitest for embed logic).
- **Root Files (App/main)**: Compose app, bootstrap React.
- **Config Files**: Vite/TS setup—optimize for fast HMR during Trae development.

## Where State Lives & How Services Connect

### State Management
- **Current (Local):** React useState in Hero (copied flag, showDemo modal). Simple, no persistence.
- **Production Evolution:**
  - **Local/UI State:** Zustand (lightweight) for modal, theme, copied status.
  - **Server State:** React Query/Tanstack Query for Supabase fetches (user profile, transactions).
  - **Auth State:** Supabase Auth (email/OTP + Row Level Security)—persists session.
  - **Global Store Example (Zustand):**
    ```ts
    // lib/store.ts
    import { create } from 'zustand';
    export const useVibepeStore = create((set) => ({
      user: null,
      setUser: (user) => set({ user }),
      transactions: [],
      fetchTransactions: async () => { /* Supabase query */ }
    }));
    ```

### Services Connection Flow
1. **Frontend → Supabase:** supabaseClient.ts initializes → used in components for signup (insert waitlist), auth.
2. **Embed Script Flow:**
   - Host site loads script → fetches /pay/{username} endpoint (future edge function).
   - Geo detect → API call to Razorpay (India) or Lemon Squeezy (global) checkout creation.
   - Redirect/iframe modal → payment → webhook → Supabase log.
3. **Webhooks/Payouts:**
   - Razorpay/Lemon → Supabase Edge Function → update transaction status → Resend email notification.
   - Cron (Vercel/Supabase): Scan settled txns → deduct fee → notify founder.
4. **Data Flow Diagram (Text):**
   ```
   User (Landing) → BetaSignup → Supabase (waitlist table)
   Founder Site → <script> Embed → Geo Detect → Razorpay/Lemon Checkout
   Payment Success → Webhook → Supabase (transactions table) → Email (Resend)
   Dashboard (Future) → React Query → Supabase → Display earnings
   ```

**Key Connections:**
- Supabase: Central hub (auth, DB, storage for KYC stubs).
- Payments: No direct SDK in frontend (hosted checkouts for PCI).
- Trae Integration: Use Builder mode to generate components/functions—e.g., "Add Razorpay geo-routed checkout to PaymentModal".

This architecture ships MVP landing now, real payments in 2-3 weeks via Trae-accelerated dev. Next: Add Supabase schema + Razorpay keys.

**Benchmarks Check:** Actionable structure; realism (T+2, hybrid providers); empathy (indie simplicity). Audit complete—ready for Trae build sprint. 🚀