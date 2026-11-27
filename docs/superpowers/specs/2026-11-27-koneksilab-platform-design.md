# KoneksiLab Digital Service Platform Design

## Intent
Build a polished Indonesian-language marketing and consultation site for KoneksiLab, helping local UMKM understand and request website, network, IT support, and maintenance services.

## Goals
- Deliver a responsive, accessible, performant Next.js App Router frontend that runs on Vercel's server runtime.
- Centralize business information, service and pricing data.
- Keep UI independent from future persistence and payment implementations through typed contracts and repository/service boundaries.
- Validate consultation data in the browser and open WhatsApp only when a number is configured.
- Document setup, environment, deployment, and future database/Midtrans integration.

## Non-goals
- No backend submission endpoint, database, Prisma, authentication, or live payment flow.
- No fabricated customer claims, testimonials, project counts, or package inclusions.
- No invented canonical domain or contact number.

## Constraints
- Next.js App Router, React, TypeScript, Tailwind CSS, Lucide React, npm.
- Server Components by default. Client code only for mobile navigation, FAQ, and form interaction.
- Do not configure static export. Keep Next.js server runtime compatible with Vercel Functions.
- Use system fonts and local CSS/SVG visuals. Respect reduced motion, keyboard access, labels, and WCAG AA contrast.
- Pricing values are estimates; final quote depends on project scope and customer needs.

## Approaches
1. **Single-page site with modular sections and typed mock service layer (selected):** simplest route for this information and consultation experience; preserves clear boundaries without introducing unused routing or backend scaffolding.
2. Multi-page marketing site: supports deeper content but adds navigation and page maintenance without a present need.
3. Full app shell with unused server handlers and database setup: creates misleading or dead behavior and adds setup cost before backend requirements exist.

## Design direction
Use the supplied navy and blue identity with white and soft-gray surfaces. Use system sans-serif typography for fast rendering and predictable text metrics. Vary section composition: split hero with a local CSS diagram of a small business digital ecosystem, service list, editorial about/approach, two-plan pricing comparison, five-step process, native FAQ disclosure, and a compact contact/footer area. Keep animation restrained to interaction feedback and short entrance/diagram details, with reduced-motion support. The visual motif is a connected set of labeled service nodes, explaining the integrated offering rather than decorating it.

## Architecture
- `src/app`: root layout, home page, global styles, robots, sitemap.
- `src/components/layout`: header, mobile menu, footer.
- `src/components/sections`: home page sections.
- `src/components/forms`: consultation form and client-side schema.
- `src/data`: centralized business, service, pricing, navigation, process, and FAQ content.
- `src/features`: service and consultation business logic, including static mock repositories.
- `src/lib/contracts`: typed entities and interfaces for order/payment workflows.
- `src/lib/config`: environment-backed public configuration.
- `src/lib/validations`: Zod input validation.
- `src/types`: shared UI and data types where needed.

The initial service repository reads static data. A later database repository can implement the same interface and be wired through a server-side service without changing display components. `PaymentProvider` remains a server-side interface only; Midtrans credentials and payment calls must never reach client components. Future order lifecycle contracts cover create order, retrieve order details, create payment transaction, check status, and receive provider notifications.

## Future contracts
Typed contracts cover `Service`, `PricingPlan`, `Customer`, `Order`, `Payment`, and `PaymentStatus`. Repository and service contracts expose order creation and retrieval plus payment transaction creation, status checks, and notification handling. No fake endpoint or successful transaction simulation is included.

## Open implementation choices
- Use a one-page anchored navigation because all requested sections belong to the marketing journey.
- Use native `<details>/<summary>` FAQ disclosure to avoid a heavy accordion dependency.
- Use native form controls and Zod; omit React Hook Form unless project needs reveal a meaningful benefit.
- Sitemap and robots use an optional configured site URL; without it, avoid inventing a canonical domain.
