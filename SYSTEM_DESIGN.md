# Success Tunnel System Design

## 1. Purpose

Success Tunnel is a multi-service consultancy platform that combines:

- A public marketing website
- Lead capture flows for contact and consultation booking
- Content delivery for services, blogs, FAQs, and testimonials
- An authenticated admin area for managing operational data
- Email notifications and a lightweight AI chat assistant

The current system is optimized for a small-to-medium traffic business website that needs fast content delivery, strong SEO, and a simple back-office workflow.

## 2. High-Level Architecture

```mermaid
flowchart TD
    U["Visitor / Admin User"] --> W["Next.js 16 App on Vercel"]
    W --> P["Public Pages / Server Components"]
    W --> A["API Routes"]
    W --> M["Middleware"]

    A --> S["Supabase PostgreSQL"]
    A --> E["Resend Email"]
    A --> C["Local AI Knowledge / Chat Logic"]

    M --> SS["Supabase Auth Session"]

    AD["Admin Dashboard"] --> W
    W --> AU["Supabase Auth"]
    AU --> S
```

## 3. Core Building Blocks

### Frontend

- Framework: Next.js 16 App Router
- Language: TypeScript
- UI: Tailwind CSS v4 + Radix UI + custom components
- Animations: Framer Motion + GSAP
- Rendering model:
  - Public pages are primarily content-driven pages rendered by Next.js
  - Admin pages rely on authenticated Supabase-backed access

### Backend

- API layer: Next.js Route Handlers under `src/app/api`
- Business logic:
  - Form validation with Zod
  - Email dispatch through Resend
  - Chat responses through local knowledge/response helpers
- Authentication:
  - Supabase Auth
  - Session synchronization through middleware

### Data Layer

- Primary database: Supabase PostgreSQL
- Access patterns:
  - Public reads for published or active content via RLS
  - Public inserts for lead forms and newsletter signup
  - Admin/editor reads and updates through authenticated policies
  - Service-role access for selected server-side APIs

## 4. Main Modules

### 4.1 Public Experience

Primary pages:

- Home
- About
- Services list and service detail pages
- Blog list and blog detail pages
- Contact page
- Consultation booking page
- Privacy and terms pages

Purpose:

- Drive discovery through SEO
- Explain offerings
- Convert traffic into enquiries, bookings, and newsletter signups

### 4.2 Lead Capture

Implemented entry points:

- `POST /api/contact`
- `POST /api/consultation`
- `POST /api/newsletter`

Responsibilities:

- Validate payloads with Zod
- Persist submissions in Supabase
- Trigger email notifications where configured
- Return user-friendly success/failure responses

### 4.3 Admin Dashboard

Admin routes live under `src/app/admin`.

Current dashboard areas include:

- Contacts
- Bookings
- Blogs
- Services
- Testimonials
- FAQs
- Team
- Newsletter
- Settings

Responsibilities:

- Restrict access to authenticated users
- Check role from `profiles`
- Surface operational data for internal management

### 4.4 Chat Assistant

Endpoint:

- `POST /api/chat`

Responsibilities:

- Validate the incoming prompt and bounded conversation history
- Use internal response logic from `src/lib/chat`
- Return a guided answer without exposing database internals

## 5. Data Model

Key tables in Supabase:

- `profiles`
  - extends Supabase auth users
  - stores role: `admin`, `editor`, `user`
- `services`
  - service catalog and structured service content
- `blogs`
  - articles, metadata, publish state
- `testimonials`
  - social proof entries
- `faqs`
  - reusable FAQ content
- `contact_enquiries`
  - inbound lead submissions
- `consultation_bookings`
  - appointment requests
- `newsletter_subscribers`
  - subscriber list
- `team_members`
  - public-facing team content
- `site_settings`
  - JSON-based site configuration
- `statistics`
  - counters and homepage metrics

Design choice:

- Content-heavy entities use flexible fields like `JSONB` and arrays where structure may evolve quickly.
- Lead and booking data use more explicit columns because they feed operational workflows.

## 6. Request Flows

### 6.1 Contact Submission

```mermaid
sequenceDiagram
    participant User
    participant UI as Contact Form
    participant API as /api/contact
    participant DB as Supabase
    participant Mail as Resend

    User->>UI: Submit enquiry
    UI->>API: POST form payload
    API->>API: Validate with Zod
    API->>DB: Insert into contact_enquiries
    API->>Mail: Send notification email
    API-->>UI: Success / error response
```

### 6.2 Consultation Booking

```mermaid
sequenceDiagram
    participant User
    participant UI as Consultation Form
    participant API as /api/consultation
    participant DB as Supabase
    participant Mail as Resend

    User->>UI: Submit booking request
    UI->>API: POST form payload
    API->>API: Validate with Zod
    API->>DB: Insert into consultation_bookings
    API->>Mail: Send confirmation / notification
    API-->>UI: Success / error response
```

### 6.3 Admin Access

```mermaid
sequenceDiagram
    participant Admin
    participant App as Next.js App
    participant MW as Middleware
    participant Auth as Supabase Auth
    participant DB as Supabase

    Admin->>App: Open /admin
    App->>MW: Request passes through middleware
    MW->>Auth: Refresh / sync session
    App->>DB: Fetch current user + profile role
    DB-->>App: Role data
    App-->>Admin: Dashboard or access denied
```

## 7. Security Model

### Current protections

- Supabase Auth for admin authentication
- Role-based authorization via `profiles.role`
- Row Level Security enabled across all core tables
- Security headers added in middleware
- Basic API rate limiting in middleware
- Schema validation with Zod on public form endpoints

### Important design caveats

The current implementation has a few risks that should be treated as known gaps:

- The middleware rate limiter uses in-memory state, which is not reliable across multiple server instances or serverless execution.
- `GET /api/contact` and `GET /api/consultation` use the admin Supabase client directly and do not currently enforce an admin authorization check in the route itself.
- Service-role access is convenient for server-side writes, but those endpoints must stay tightly controlled and never trust client input beyond validated schemas.

Recommended hardening path:

- Move rate limiting to a shared store such as Upstash Redis or Supabase-backed counters
- Add explicit auth + role checks to all sensitive GET/management endpoints
- Add audit logging for admin mutations
- Add CSRF strategy for privileged browser actions if admin-side mutations are expanded

## 8. Deployment Design

### Runtime

- Frontend and API routes deployed on Vercel
- Database and auth on Supabase
- Transactional emails through Resend

### Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `ADMIN_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

### Non-functional goals

- Fast global page delivery through Vercel CDN
- Minimal ops burden for a small team
- Managed auth and database services

## 9. Scalability View

### Current strengths

- Public content model fits well with CDN-backed frontend delivery
- Supabase can comfortably support early-stage CRUD and lead volume
- Separation between public content and operational tables is clean

### Likely bottlenecks as traffic grows

- In-memory middleware rate limiting
- Admin dashboard queries that fetch full datasets without pagination
- Monolithic route-handler logic if business rules become more complex
- Email send latency inside user-facing request paths

### Recommended evolution

1. Add pagination and filtered queries to admin data views.
2. Move notification work to background jobs or queues.
3. Introduce a service layer between route handlers and persistence.
4. Add observability for API latency, form failures, and email delivery.
5. Split chat, CMS, and CRM-style operations more cleanly if product scope expands.

## 10. Suggested Target Architecture

If this product expands beyond brochure-site scale, the next stable version should look like this:

- Next.js remains the presentation and API gateway layer
- Supabase remains auth + relational storage
- Background job processor handles email, reminders, and CRM sync
- Shared cache or edge KV handles rate limits and hot content
- External CRM integration receives qualified leads
- Analytics pipeline tracks conversion funnel by source, service, and campaign

## 11. Repository Mapping

- App shell and routes: `src/app`
- Public UI components: `src/components`
- Validation: `src/lib/validations`
- Supabase clients: `src/lib/supabase`
- Email integration: `src/lib/email`
- Chat logic: `src/lib/chat`
- Site config: `src/config/site.ts`
- Database schema: `supabase/migrations/001_initial_schema.sql`

## 12. Summary

This system is a modern lead-generation and content platform with:

- Next.js as the unified frontend and backend surface
- Supabase for auth, relational data, and access control
- Resend for communication workflows
- A clean path to grow into a more operationally mature platform

Its biggest architectural opportunity is not the frontend. It is tightening sensitive admin/data APIs and moving operational concerns like rate limiting and notifications into more production-grade infrastructure.
