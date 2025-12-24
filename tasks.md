# Vibepe MVP Build Plan

**Version:** 1.0  
**Date:** December 24, 2025  
**Overview:** This granular plan breaks down the MVP build into small, testable tasks based on the provided architecture (Vite + React + TypeScript SPA with Supabase backend and Razorpay/Lemon Squeezy integrations). The MVP goal: A functional landing page with username claim (beta waitlist), one-line embed script demo, and simulated/real payment flow (geo-routed checkouts).  

Each task is atomic:  
- **Small & Testable:** Limited to one file/change; includes a clear test step.  
- **Clear Start/End:** Starts with prerequisites; ends with verification.  
- **One Concern:** Focuses on a single aspect (e.g., UI component, integration).  

Execute in sequence. Use Trae AI IDE for code gen/iteration. After each task, test locally (`npm run dev`) and commit with message like "Task X: [Description]". Total estimate: 2-3 weeks (1-2 hours/task, 40 tasks).  

## Prerequisites
- Clone repo: `git clone https://github.com/beatnyk77/vibepe`.  
- Install Node.js 20+.  
- Create accounts: Supabase project, Razorpay test keys, Lemon Squeezy test key.  
- Add .env.local with: `SUPABASE_URL=`, `SUPABASE_ANON_KEY=`, `RAZOR_KEY_ID=`, `RAZOR_KEY_SECRET=`, `LEMON_API_KEY=`.  

## Phase 1: Project Setup (Tasks 1-5)
**Focus:** Bootstrap the base structure for fast iteration.

1. **Install Core Dependencies**  
   Start: Empty package.json (from Vite create).  
   End: Dependencies installed.  
   Action: Run `npm init vite@latest . -- --template react-ts`. Add: `npm i @supabase/supabase-js framer-motion lucide-react zustand @tanstack/react-query resend`. Remove `next` if present.  
   Test: Run `npm run dev`—app loads at localhost:5173 without errors.

2. **Configure TypeScript & Vite**  
   Start: Default tsconfig.json/vite.config.ts.  
   End: Strict TS enabled.  
   Action: Update tsconfig.json: Set `"strict": true`. In vite.config.ts: Add `plugins: [react()]`.  
   Test: Run `npm run build`—no TS errors.

3. **Setup Tailwind CSS**  
   Start: No CSS utils.  
   End: Tailwind integrated.  
   Action: Run `npm i -D tailwindcss postcss autoprefixer`. Init Tailwind: `npx tailwindcss init -p`. Update tailwind.config.js: Add `content: ['./index.html', './src/**/*.{ts,tsx}']`. Add directives to index.css.  
   Test: Add `className="bg-blue-500"` to App.tsx—renders blue.

4. **Create .gitignore & README**  
   Start: No ignores/docs.  
   End: Standard ignores + basic README.  
   Action: Add .gitignore (node_modules, .env, dist). Update README.md: Include "Run Locally" with `npm i && npm run dev`, Trae notes.  
   Test: Git status shows no untracked env/files.

5. **Initialize Supabase Client**  
   Start: Empty lib/supabaseClient.ts.  
   End: Client ready.  
   Action: Create lib/supabaseClient.ts: `import { createClient } from '@supabase/supabase-js'; export const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);`.  
   Test: Import in App.tsx, console.log(supabase)—no errors on dev server.

## Phase 2: Landing Page UI (Tasks 6-15)
**Focus:** Build frontend components from prototype visuals.

6. **Create Hero Component**  
   Start: Empty components/Hero.tsx.  
   End: Hero renders tagline/snippet.  
   Action: In Hero.tsx: Add tagline, subtext array map, code snippet box. Use Lucide for icons.  
   Test: Render in App.tsx—snippet displays correctly.

7. **Add Copy-to-Clipboard to Hero**  
   Start: Static snippet in Hero.  
   End: Click copies text.  
   Action: Add useState for 'copied', navigator.clipboard.writeText on click. Toggle Copy/Check icon.  
   Test: Click snippet—clipboard has exact script tag; state toggles.

8. **Add Test Live Button to Hero**  
   Start: No demo in Hero.  
   End: Button opens modal.  
   Action: Add useState for showDemo; button sets true. Conditional render PaymentModal with props (username: 'demo-user', price: 49, currency: 'USD').  
   Test: Click—modal opens with props.

9. **Create HowItWorks Component**  
   Start: Empty HowItWorks.tsx.  
   End: 3-step flow renders.  
   Action: Map steps array (icons + text). Add Framer Motion fade-in.  
   Test: Render—steps show with animations on load.

10. **Create Pricing Component**  
    Start: Empty Pricing.tsx.  
    End: Cards render.  
    Action: Two cards (Standard 2.9% + ₹5, Founding 1.99% with badge). Use check icons for features.  
    Test: Cards display pricing/fees accurately.

11. **Create BetaSignup Component**  
    Start: Empty BetaSignup.tsx.  
    End: Form renders.  
    Action: Inputs for username/email, submit button. No logic yet.  
    Test: Form fields accept input; button clickable.

12. **Create Footer Component**  
    Start: Empty Footer.tsx.  
    End: Footer renders.  
    Action: Add "Built in India" text + ToS/Privacy/Twitter links (placeholders).  
    Test: Links render (href="#").

13. **Create PaymentModal Component**  
    Start: Empty PaymentModal.tsx.  
    End: Basic modal.  
    Action: Framer Motion dialog with props display (username, price). Close button.  
    Test: Pass props from Hero—modal shows values; closes on click.

14. **Compose App Layout**  
    Start: Empty App.tsx.  
    End: All components mounted.  
    Action: Import/render Hero, HowItWorks, Pricing, BetaSignup (#beta anchor), Footer. Sticky nav.  
    Test: Run dev—full page loads without errors.

15. **Add Global Styles & Animations**  
    Start: Basic CSS.  
    End: Consistent look.  
    Action: Update index.css for SF Pro font fallback, global resets.  
    Test: Page matches prototype visuals (black/white, rounded).

## Phase 3: State & Data Layer (Tasks 16-20)
**Focus:** Connect Supabase for persistence.

16. **Setup Supabase DB Schema**  
    Start: No tables.  
    End: Tables created.  
    Action: In Supabase dashboard: Create 'waitlist' table (id, username: unique, email). 'transactions' (id, user_id, amount, status).  
    Test: Query via SQL editor—tables exist.

17. **Generate Supabase Types**  
    Start: Empty supabase/types.ts.  
    End: Types generated.  
    Action: Use Supabase CLI: `npx supabase gen types typescript --local > src/supabase/types.ts`.  
    Test: Import types—no errors.

18. **Implement Beta Signup Form Logic**  
    Start: Static form in BetaSignup.  
    End: Submits to DB.  
    Action: Add form state, onSubmit: supabase.from('waitlist').insert({ username, email }). Handle errors/duplicates.  
    Test: Submit—row added in DB; alert success.

19. **Add Username Availability Check**  
    Start: No validation in form.  
    End: Live check.  
    Action: On username input change: supabase.from('waitlist').select('username').eq('username', value)—show green/red.  
    Test: Enter taken username—red icon; unique—green.

20. **Setup Zustand Store for User State**  
    Start: No global state.  
    End: Store ready.  
    Action: Create lib/store.ts with user/setUser. Import in App.  
    Test: Set user in console—store updates.

## Phase 4: Payments Integration (Tasks 21-30)
**Focus:** Geo-routed checkouts + webhooks.

21. **Implement Geo Detect Utility**  
    Start: Empty lib/geoDetect.ts.  
    End: Function returns 'IN' or 'global'.  
    Action: Fetch ipapi.co/json (use headers for IP in Vercel).  
    Test: Mock IP—returns correct geo.

22. **Create Payment Init API (Stub)**  
    Start: No API.  
    End: Local stub.  
    Action: In lib/payInit.ts: Function takes params, returns mock URL based on geo.  
    Test: Call with IN IP—Razorpay mock; global—Lemon.

23. **Integrate Razorpay Checkout**  
    Start: Stub in payInit.  
    End: Real Razorpay.  
    Action: Update payInit: For IN, POST Razorpay /v1/orders + /v1/payment_links. Return short_url.  
    Test: Use test keys—get valid link.

24. **Integrate Lemon Squeezy Checkout**  
    Start: Stub in payInit.  
    End: Real Lemon.  
    Action: Update payInit: For global, POST Lemon /v1/checkouts. Return checkout_url.  
    Test: Test keys—get valid URL.

25. **Wire PaymentInit to PaymentModal**  
    Start: Static modal.  
    End: Fetches URL.  
    Action: In PaymentModal: useEffect fetch payInit → iframe src=URL.  
    Test: Open modal—loads provider checkout.

26. **Setup Webhook Edge Function**  
    Start: Empty supabase/functions/webhook.ts.  
    End: Handles events.  
    Action: Deploy to Supabase: Parse Razorpay/Lemon payloads, verify sig, insert to transactions.  
    Test: Use provider test tools—DB row added.

27. **Add Payout Cron Stub**  
    Start: No cron.  
    End: Local function.  
    Action: In supabase/functions/payouts.ts: Query transactions >T+2, log "settled".  
    Test: Run manually—logs correct txns.

28. **Integrate Resend for Emails**  
    Start: No emails.  
    End: Success notification.  
    Action: In webhook: After insert, Resend.send({ to: email, subject: "Paid ₹X" }).  
    Test: Trigger webhook—email sent (check inbox).

29. **Add Embed Script Bundle**  
    Start: No public embed.  
    End: Standalone JS.  
    Action: Create src/embed/index.js: Loads modal via CDN (future minify).  
    Test: Include in HTML—renders widget.

30. **Secure Env Vars & PCI**  
    Start: Exposed keys.  
    End: Env-only.  
    Action: Move all keys to .env; no hardcodes.  
    Test: Run dev—integrations work without leaks.

## Phase 5: Testing & Polish (Tasks 31-35)
**Focus:** Reliability + UX.

31. **Add Unit Tests for Hero**  
    Start: Empty tests.  
    End: Hero tested.  
    Action: In tests/unit/Hero.test.tsx: Test copy button, modal open.  
    Test: Run `npm test`—passes.

32. **Add E2E Tests for Signup**  
    Start: No E2E.  
    End: Form tested.  
    Action: Use Playwright: Fill/submit form, assert DB insert.  
    Test: Run E2E—success.

33. **Optimize Performance**  
    Start: Default build.  
    End: Fast load.  
    Action: Lazy-load modal, code-split.  
    Test: Build—bundle <500KB.

34. **Add Error Handling**  
    Start: No errors.  
    End: Graceful fails.  
    Action: In payInit/form: Catch errors, show toasts.  
    Test: Bad input—shows message.

35. **Polish UX Animations**  
    Start: Basic Framer.  
    End: Delightful.  
    Action: Add confetti on success (react-confetti).  
    Test: Trigger—animations play.

## Phase 6: Deployment & Launch (Tasks 36-40)
**Focus:** Go-live.

36. **Deploy to Vercel**  
    Start: Local only.  
    End: Online.  
    Action: Connect repo to Vercel, add env vars.  
    Test: vibepe.com loads.

37. **Setup Supabase Production**  
    Start: Local DB.  
    End: Prod ready.  
    Action: Migrate schema to prod project.  
    Test: Query prod—tables match.

38. **Enable Live Payments**  
    Start: Test keys.  
    End: Live mode.  
    Action: Swap to live keys; add disclaimer.  
    Test: $1 txn—settles.

39. **Monitor & Analytics**  
    Start: No tracking.  
    End: Basic.  
    Action: Add Vercel Analytics/Mixpanel snippet.  
    Test: Page view—logs event.

40. **Final MVP Validation**  
    Start: All tasks done.  
    End: MVP complete.  
    Action: End-to-end: Claim username, embed demo, simulate payment, check DB/email.  
    Test: Full flow works; launch to 100 betas.

This plan ensures incremental progress. After each phase, review in Trae for refinements. 🚀