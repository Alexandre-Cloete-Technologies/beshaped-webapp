# beshaped-webapp — public website, program store, member portal

Landing, pricing, program store (free + paid PDFs), member sign-up, and a client portal that is a
subset of the mobile app. Workspace context and cross-repo rules: ../CLAUDE.md (links to the Notion Dev Hub).

## Stack
- Framework: Next.js 16.4.5 (App Router, React 19.2, server components) · UI: Tailwind v4, react-icons, zod
- Firebase: client SDK (`lib/firebase.ts`), which server components also use for Firestore reads, plus
  Admin SDK (`lib/firebase-admin.ts`) for session cookies and, after `requireAuth()`, server reads of the
  signed-in user's own data (`adminDb` bypasses security rules) · State: zustand (`features/workouts/stores`)
- Payments: **not implemented.** Provider decided: Adumo Online + Resend (see the Notion Payments page).
  Product and checkout UI exist only on branch `feature/product-store`, and its checkout form is a placeholder
  that fakes success. No webhook or confirmation code exists anywhere yet.
- Hosting: Netlify (confirmed, `netlify.toml`: `npm run build`, publish `.next`). Env var names:
  `NEXT_PUBLIC_FIREBASE_*`, `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`,
  `SESSION_SECRET` (used only by the unused `lib/session.ts`)

## Commands
- Dev: `npm run dev` · Build: `npm run build` · Typecheck: `npx tsc --noEmit` · Lint: `npm run lint` · Test: none

## Structure
- `app/(public)/`: marketing landing page (`page.tsx`; coaching plan prices are hardcoded) and
  `training-programs/` (public catalogue and program pages; `/programs` is the members area). Programs come from
  `features/programs/api/getProgramCatalogue.ts`: free and paid ones only, same rule as the mobile app's
  `lib/program-access.ts`, as a summary without exercises. Pages refresh every 5 minutes; a failed refresh keeps
  the last good page, so don't catch Firestore errors there. Paid programs say "Coming soon" until checkout exists.
- `app/(public)/(legal)/`: `privacy`, `terms`, `refunds`, `delete-account`. Contact and business details come from
  `lib/site-details.ts`; missing text uses `ToConfirm` (yellow marker). `LEGAL_PAGES_ARE_DRAFT` shows the draft notice
  and blocks indexing until the text is approved.
- `app/(auth)/`: `login`, `signup`, `forgot-password` (messages in `features/auth/utils/authErrors.ts`) · `app/(protected)/`: members area (`dashboard`, `programs`, `exercises`)
- `middleware.ts`: redirects to `/login` when there is no `session` cookie (presence only, not verified)
- `features/workouts/`: program workout logging (Start / Finish / Discard / edit, resume, previous sets). Its
  `utils/`, `api/` and `stores/` are ports of the mobile app's `fitness/lib/*` and `stores/useWorkoutStore.ts`:
  change both together. Log writes run in the browser as the signed-in user (security rules apply).
- `features/<area>/{api,types,components,hooks}`: auth, programs, exercises, products. Firestore reads live in
  `features/*/api/*.ts`, types in `features/*/types/*.ts`
- `features/exercises/utils/toExercise.ts`: the only place stored exercises are read; it evens out old and new shapes
  (the coach portal writes `musclesInvolved`, no `updatedAt` until the first edit, and null for cleared fields)
- `features/auth/`: `AuthContext` (client sign-in → `createSession` server action → Admin session cookie; the
  profile comes from a `users/{uid}` listener, `subscribeToUserProfile`, because the doc is created server-side
  a few seconds after sign-up), `getServerAuth.requireAuth()`, `AuthGuard`
- `components/`: marketing sections and navbars · `lib/`: Firebase init, admin, exercise media helper

## Conventions
- A purchase must grant the entitlement server-side (function/webhook), never from the client.
- Portal features mirror the mobile app's behaviour; keep the list in the Dev Hub's Scope section current.
- Every page exports `metadata` with a short `title`; `app/layout.tsx` adds "| Beshaped" and holds the default title.
- Marketing pages: fast, SEO-friendly, mobile-first; most traffic will be phones.
- Protected pages must call `requireAuth()` (verifies the session cookie with the Admin SDK); the middleware
  alone is not a security check. Every page under `app/(protected)/` calls it, so a page there is a server
  component that renders a client component from `features/`. `AuthGuard` is unused.
- Members-area program lists must filter by the user's entitlement (same rule as mobile: free programs +
  `users.availablePrograms`). `getProgramsForUser()` / `getProgramForUser()` apply it (`canAccessProgram`).
- `"server-only";` at the top of `features/*/api/*.ts` is a no-op string; the working form is `import "server-only";`.

## Don't
- Don't touch payment keys, webhook secrets or pricing values without asking.
