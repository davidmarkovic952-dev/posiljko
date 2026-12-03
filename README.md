# Pošiljko

**Orders and cash-on-delivery (pouzeće) management for small Serbian webshops.** Track every order, see exactly how much money each courier still owes you, and get warned before shipping to a customer who has refused packages before.

> In Serbia most webshop orders are paid on delivery. The courier collects the cash and pays the shop later — and small shops lose track of what has actually been paid out, and keep shipping to people who refuse packages. Pošiljko fixes both.

![Dashboard](docs/dashboard.png)

| COD reconciliation by courier | Customer risk |
|---|---|
| ![COD](docs/cod.png) | ![Customers](docs/customers.png) |

## Features

- Orders with status flow *nova → poslato → preuzeto / vraćeno / otkazano*, search (phone search works in any format), sorting, period filters
- **COD reconciliation per courier** — collected vs. still owed, one click to mark a courier's payout as received
- **Refusal risk** — customers matched by normalized phone number; explainable rule (2+ returns, or a return with no delivered order → ask for a deposit)
- Dashboard and reports: success rate, return rate, average order value, revenue, collected COD, 30-day trend
- Shipping labels, invoices, CSV export for Serbian Excel, voice dictation of orders, Serbian/English UI
- Supabase auth and Postgres with **Row Level Security** — each shop sees only its own data
- **Demo mode** without an account (data stays in the browser)

## Architecture

```
src/landing/                  marketing page (React) + demo request form
src/app/main.tsx              entry: Supabase client or demo client
src/app/App.tsx               auth, layout, data actions
src/app/views.tsx             dashboard, orders, COD, customers, reports
src/app/panels.tsx            order detail/form, settings, label, invoice
src/app/shared.tsx            i18n context, icons, SVG charts
src/app/i18n.ts               Serbian / English strings
src/app/demoDb.ts             Supabase-compatible query builder over localStorage (demo mode)
src/domain/orders.ts          all business rules — pure, typed, unit-tested
supabase/schema.sql           table, constraints, RLS policies
```

Business rules live in `src/domain/orders.ts` as pure functions (no DOM, no database), so they can be tested in isolation and the UI only displays their results:

| Function | What it guarantees |
|---|---|
| `codByCourier` | only delivered orders count; due + paid always equals total delivered value; returns the exact order IDs still owed |
| `customerStats` | customers matched across phone formats (`064/123-4567` = `+381641234567`); risk level with a human-readable reason |
| `statusPatch` | moving an order out of *preuzeto* always resets `cod_paid` (also enforced by a DB constraint) |
| `analytics` | success/return rate computed only from resolved orders |

Marking a courier as paid updates **only the specific order IDs** that were shown as owed, not every delivered order of that courier.

## Tests

```bash
npm test     # 15 unit tests for the domain module
```

## Run

```bash
npm install
npm run dev                 # http://localhost:5173 (demo mode without .env)
```

To use a real backend: create a Supabase project, run `supabase/schema.sql`, copy `.env.example` to `.env` with your URL and publishable key. CI deploys `main` to GitHub Pages.

## Stack

React 19 · TypeScript · Vite · Supabase (Postgres, Auth, RLS) · Vitest · GitHub Actions

---

Built by [David Marković](https://github.com/davidmarkovic952-dev) under Provento Solutions.
