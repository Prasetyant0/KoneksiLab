# KoneksiLab Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, accessible KoneksiLab information and consultation website with future-ready typed service and payment boundaries.

**Architecture:** A Next.js App Router homepage composes reusable server-rendered sections from centralized static data. A small client surface handles menu state, FAQ disclosure, schema-validated consultation input, and WhatsApp handoff; feature services depend on repository interfaces, not UI components.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Lucide React, Zod, npm. Use latest stable compatible versions when scaffolding.

**Spec:** `docs/superpowers/specs/2026-11-27-koneksilab-platform-design.md`

## Global Constraints

- Keep Next.js server runtime and Vercel Functions compatibility; do not enable static export.
- No backend, database connection, Prisma, authentication, or active payment integration in this phase.
- Do not fabricate customers, testimonials, project counts, package details, canonical domain, or contact information.
- Keep secrets and future payment/database access server-side.
- Use system fonts, responsive layouts, keyboard accessibility, visible focus, and reduced-motion support.
- Use minimal client JavaScript and no dependency unless it materially serves the requested behavior.

## Review Focus

- Missing or malformed public site URL must not invent canonical URLs or break metadata/robots/sitemap. Verify with unset and configured values.
- Missing WhatsApp number must show honest non-submission feedback; configured number must produce an encoded consultation link. Verify both.
- Invalid, whitespace-only, and valid form values must produce field-level errors or the expected WhatsApp handoff. Test schema and message builder.
- Mobile menu must open/close by keyboard and touch without hiding navigation targets. Check source behavior and browser if available.
- Responsive sections and price comparison must fit narrow widths without horizontal overflow. Check at mobile/tablet/desktop widths.

---

## Files and responsibilities

- `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`: Next.js application, Tailwind, TypeScript, lint scripts; no static export.
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/robots.ts`, `src/app/sitemap.ts`: metadata/document shell, page composition, design tokens and responsive styling, SEO routes.
- `src/components/layout/SiteHeader.tsx`, `SiteFooter.tsx`: responsive navigation and footer.
- `src/components/sections/*`: focused homepage sections for hero, services, about, reasons, pricing, process, FAQ, and contact.
- `src/components/forms/ConsultationForm.tsx`: small client form; labels, validation feedback, WhatsApp behavior.
- `src/data/business.ts`, `services.ts`, `pricing.ts`, `navigation.ts`, `content.ts`: centralized business facts and page content.
- `src/types/domain.ts`: typed `Service`, `PricingPlan`, `Customer`, `Order`, `Payment`, and `PaymentStatus`.
- `src/lib/contracts/orders.ts`, `payments.ts`: order repository/service contracts and server-side payment provider contract.
- `src/features/services/serviceRepository.ts`, `mockServiceRepository.ts`: service repository abstraction and temporary static implementation.
- `src/features/orders/orderService.ts`, `src/features/payments/paymentService.ts`: typed future order/payment operation boundaries without active persistence or provider.
- `src/lib/validations/consultation.ts`, `src/lib/utils/whatsapp.ts`, `src/lib/config/site.ts`: input schema, message/link builder, safe public environment configuration.
- `.env.example`, `README.md`: environment documentation, local setup, structure, deployment, and future repository/Midtrans migration notes.

## Task 1: Scaffold app and domain foundation

**Files:**
- Create project config files listed above, `.env.example`, and basic app shell.
- Create `src/types/domain.ts` and future-facing `src/lib/contracts/*`.
- Create centralized static data and mock service repository files.
- Test: `src/features/services/mockServiceRepository.test.ts` using Node's built-in test runner or existing project test mechanism; do not add a test framework just for this.

**Interfaces:**
- Produces `Service` and `PricingPlan` data types plus `Customer`, `Order`, `Payment`, and `PaymentStatus`.
- Produces `ServiceRepository.list(): Promise<Service[]>` and `getById(id: string): Promise<Service | null>`.
- Produces `OrderRepository.create(input: CreateOrderInput): Promise<Order>`, `getById(id: string): Promise<Order | null>`, `PaymentProvider.createTransaction(input: CreatePaymentInput): Promise<Payment>`, `checkStatus(orderId: string): Promise<PaymentStatus>`, and `handleNotification(payload: unknown): Promise<PaymentStatus>` as contracts only.

- [ ] Initialize Next.js with App Router, TypeScript, Tailwind, ESLint, and Lucide React using npm, keeping latest stable mutually compatible releases.
- [ ] Ensure config does not set `output: 'export'`; verify `npm run dev` starts and `npm run build` uses server output.
- [ ] Write the repository test first: static mock returns the configured service list, returns matching service by ID, and null for unknown ID.
- [ ] Run the test to confirm it fails because the repository is not implemented.
- [ ] Implement domain types, contracts, central static data, mock repository, then run the test and confirm it passes.
- [ ] Include only the two user-provided pricing ranges and maintenance estimates; do not invent plan inclusions.

## Task 2: Build homepage visual system and sections

**Files:**
- Create page sections and layout components listed above.
- Modify `src/app/page.tsx`, `src/app/globals.css`, `src/app/layout.tsx`.
- Tests: no styling framework; verify with production build and browser/layout check if a browser is available.

**Interfaces:**
- Consumes centralized business/service/pricing data from Task 1.
- Produces a single homepage whose nav anchors target actual section IDs.

- [ ] Build tokens for supplied navy/blue colors, neutral surfaces, type scale, spacing, focus styles, and reduced motion.
- [ ] Compose hero, services, about, reasons, pricing, five-step process, FAQ, contact, and footer with clear hierarchy and varied layouts.
- [ ] Use relevant Lucide icons sparingly with adjacent service names; use a local CSS/SVG business connectivity visual in the hero instead of external imagery.
- [ ] Ensure pricing shows estimated ranges and the exact disclaimer that final offers depend on project scope and customer needs.
- [ ] Use native accessible FAQ `<details>` disclosure and responsive nav with an accessible labeled menu button.
- [ ] Confirm heading order, skip link, landmarks, tap targets, focus visibility, reduced-motion behavior, and no horizontal overflow at 320, 390, tablet, and desktop widths.

## Task 3: Consultation validation and WhatsApp flow

**Files:**
- Create `src/lib/validations/consultation.ts`, `src/lib/utils/whatsapp.ts`, `src/lib/config/site.ts`, `src/components/forms/ConsultationForm.tsx`.
- Tests: `src/lib/validations/consultation.test.ts`, `src/lib/utils/whatsapp.test.ts` using Node test runner and TypeScript-compatible test execution already available; otherwise use a small assert-based check without adding a test dependency.

**Interfaces:**
- Produces `consultationSchema` and `ConsultationInput`.
- Produces `buildWhatsAppMessage(input: ConsultationInput): string` and `buildWhatsAppUrl(number: string, input: ConsultationInput): string`.
- The client form reads only `NEXT_PUBLIC_WHATSAPP_NUMBER` and displays explicit feedback if it is unset; no fake submission endpoint.

- [ ] Write tests for required trimmed name/business/WhatsApp/service, optional package and description, and encoded WhatsApp message values.
- [ ] Run tests and confirm expected missing behavior before implementing.
- [ ] Implement Zod validation and WhatsApp message/link builder; test configured and absent number paths.
- [ ] Implement labeled fields with field-specific error text and visible outcome; open WhatsApp only after valid submit and configured number.

## Task 4: SEO, documentation, and production verification

**Files:**
- Create `src/app/robots.ts`, `src/app/sitemap.ts`, `README.md`.
- Modify metadata in `src/app/layout.tsx` and package scripts if needed.

**Interfaces:**
- Site URL is optional and sourced from a public URL setting; no hard-coded official domain.
- Documentation describes current static repository and future server-side database/Midtrans substitution.

- [ ] Add exact title and description, Open Graph metadata, optional canonical URL, and configurable robots/sitemap output.
- [ ] Document install, `npm run dev`, lint/build, environment variables, architecture, Vercel deployment, and future DB/Auth.js/Midtrans server-side integration.
- [ ] Run npm lint, the project's available tests, and `npm run build`; fix relevant errors/warnings.
- [ ] Run `npm run dev` and verify primary navigation, mobile menu, FAQ, invalid form, valid configured WhatsApp flow, and missing-number feedback if browser tooling is available. If not, state that browser check was skipped and inspect interaction code.
- [ ] Check git diff/status and ensure no secret, generated credential, false endpoint, or static export setting exists.
