# Success Tunnel Overall System Design

## 1. Executive Overview

Success Tunnel is a digital consultancy platform built as a single web product with three connected responsibilities:

- Public brand and service presentation
- Lead generation and customer engagement
- Internal admin operations for content and enquiry management

The current architecture follows a pragmatic full-stack model:

- Next.js is the main application surface
- Supabase provides authentication and relational storage
- Resend handles outbound emails
- A small embedded chat layer answers common visitor questions

This design is well suited for a modern consultancy website that needs strong SEO, low operational overhead, and room to grow into a more workflow-heavy business platform.

## 2. System Context

```mermaid
flowchart LR
    Visitor["Website Visitor"] --> App["Success Tunnel Web App"]
    Admin["Admin / Editor"] --> App
    App --> Supabase["Supabase Auth + PostgreSQL"]
    App --> Resend["Resend Email Service"]
    App --> OpenAI["OpenAI API (optional for chat)"]
    App --> RuleChat["Local Rule-Based Chat Knowledge"]
```

### Primary actors

- Visitors browsing services, blogs, and trust-building content
- Prospects submitting enquiries, booking consultations, and subscribing
- Admins and editors managing content and incoming leads
- External managed services that support auth, persistence, and messaging

## 3. Architecture Style

The system currently uses a modular monolith architecture.

That means:

- One deployable application serves the frontend and backend routes
- Domain responsibilities are separated by folders and route handlers
- External managed services handle stateful infrastructure concerns

Why this is a good fit now:

- Fast to build and maintain
- Small operational footprint
- Easy to deploy on Vercel
- Clear enough boundaries to evolve later into more specialized services

## 4. High-Level Container View

```mermaid
flowchart TB
    subgraph Client["Client Layer"]
        Browser["Browser / Mobile Browser"]
    end

    subgraph Edge["Web Application Layer"]
        Middleware["Next.js Middleware"]
        Pages["Public Pages + Admin Pages"]
        APIs["Route Handlers / API Endpoints"]
    end

    subgraph Services["Platform Services"]
        Auth["Supabase Auth"]
        DB["Supabase PostgreSQL"]
        Email["Resend"]
        Chat["OpenAI or Local Chat Logic"]
    end

    Browser --> Middleware
    Middleware --> Pages
    Middleware --> APIs
    Pages --> Auth
    Pages --> DB
    APIs --> DB
    APIs --> Email
    APIs --> Chat
```

## 5. Layered Design

### Presentation Layer

Implemented in the Next.js App Router under `src/app` and shared components under `src/components`.

Responsibilities:

- Render landing pages and service detail pages
- Provide navigation, CTAs, and conversion-focused UI
- Render admin pages for authenticated users
- Generate metadata, Open Graph, robots, sitemap, and structured data

### Application Layer

Implemented mainly in route handlers under `src/app/api` and supporting helpers in `src/lib`.

Responsibilities:

- Validate inbound requests
- Enforce access rules
- Orchestrate database writes and reads
- Trigger notifications
- Return structured responses to the UI

### Domain/Business Logic Layer

Currently lightweight and embedded within helper modules and route handlers.

Responsibilities:

- Form validation rules
- Chat response selection
- Role-based access decisions
- Content shaping for services, blogs, and FAQs

This layer is present, but not yet fully extracted into dedicated domain services.

### Data Layer

Backed by Supabase PostgreSQL and governed by Row Level Security.

Responsibilities:

- Persist business data
- Store lead and booking records
- Store content entities
- Store user profiles and roles

## 6. Major Subsystems

### 6.1 Public Website

Purpose:

- Communicate brand credibility
- Explain services and process
- Rank in search
- Drive conversion into leads

Main content areas:

- Homepage
- About
- Services
- Blog
- Contact
- Consultation booking
- Legal pages

Notable design characteristics:

- SEO metadata configured centrally
- Organization schema injected into the page layout
- Reusable sections for service promotion and trust-building

### 6.2 Lead Management Subsystem

Purpose:

- Capture prospect intent
- Store enquiry data
- Notify the business team

Main APIs:

- `/api/contact`
- `/api/consultation`
- `/api/newsletter`

Inputs:

- Name, phone, email, service interest, message
- Preferred consultation date and time
- Newsletter email address

Outputs:

- Database records
- Success/failure responses
- Email notifications

### 6.3 Content Management Subsystem

Purpose:

- Power service pages, blog content, FAQs, testimonials, team, and site stats

Primary entities:

- Services
- Blogs
- FAQs
- Testimonials
- Team members
- Statistics
- Site settings

Current pattern:

- Content can be read publicly when active or published
- Admin/editor roles manage internal access

### 6.4 Admin Operations Subsystem

Purpose:

- Provide internal visibility into leads, content, and settings

Main capabilities:

- Review contact enquiries
- Review consultation bookings
- Manage content-oriented entities
- Inspect high-level dashboard counts

Access model:

- Login through Supabase Auth
- Authorization via role stored in `profiles`

### 6.5 Chat Engagement Subsystem

Purpose:

- Give visitors fast answers about services, pricing, booking, and contact options

Current response strategy:

- Use OpenAI if an API key is available
- Fall back to local rule-based knowledge if not

Benefits:

- Graceful degradation
- Useful visitor guidance even without external AI availability

## 7. Data Architecture

### Core entity groups

#### Identity and access

- `profiles`

#### Public content

- `services`
- `blogs`
- `testimonials`
- `faqs`
- `team_members`
- `statistics`
- `site_settings`

#### Operational data

- `contact_enquiries`
- `consultation_bookings`
- `newsletter_subscribers`

### Data characteristics

- Structured relational records for leads and bookings
- Flexible JSONB fields for rich service content and configurable settings
- Array fields for tags and related links where suitable

### Access design

- Public users can read only active/published content
- Public users can insert lead/newsletter records
- Admins and editors get broader access through RLS-backed policies
- Some server-side code uses the service role for privileged actions

## 8. End-to-End Flows

### Visitor browsing flow

```mermaid
sequenceDiagram
    participant V as Visitor
    participant N as Next.js App
    participant D as Content Source

    V->>N: Open public page
    N->>D: Load page content/config
    D-->>N: Content response
    N-->>V: Rendered page with SEO metadata
```

### Lead submission flow

```mermaid
sequenceDiagram
    participant V as Visitor
    participant F as Form UI
    participant A as API Route
    participant DB as Supabase
    participant E as Resend

    V->>F: Submit details
    F->>A: Send validated payload
    A->>A: Run schema validation
    A->>DB: Store submission
    A->>E: Send notification
    A-->>F: Success or error result
```

### Admin authorization flow

```mermaid
sequenceDiagram
    participant U as Admin User
    participant M as Middleware
    participant App as Admin Route
    participant Auth as Supabase Auth
    participant DB as Supabase

    U->>M: Request admin page
    M->>Auth: Refresh session
    U->>App: Continue request
    App->>Auth: Resolve current user
    App->>DB: Fetch profile role
    DB-->>App: Role
    App-->>U: Allow or deny access
```

### Chat response flow

```mermaid
sequenceDiagram
    participant V as Visitor
    participant UI as Chat Widget
    participant API as /api/chat
    participant AI as OpenAI
    participant RB as Rule Engine

    V->>UI: Ask a question
    UI->>API: Send message + short history
    API->>AI: Try AI response when configured
    AI-->>API: Response or failure
    API->>RB: Fallback when needed
    RB-->>API: Rule-based response
    API-->>UI: Final answer
```

## 9. Security and Trust Boundaries

### Trust boundaries

- Public internet to application edge
- Application to database
- Application to third-party email provider
- Application to optional AI provider
- Authenticated admin area versus anonymous visitor area

### Controls currently present

- Supabase session management
- Role checks for admin usage
- Row Level Security on database tables
- Validation with Zod
- Security headers in middleware
- Basic request throttling on API paths

### Important current risks

- In-memory rate limiting is not durable in a distributed/serverless setup
- Sensitive data endpoints should consistently enforce explicit admin checks
- Service-role database access increases blast radius if a route is misused
- Email sending happens inline with user requests, which can affect latency and reliability

## 10. Reliability and Performance View

### Strengths

- Static and cached public pages fit Vercel well
- Managed auth and database reduce operational burden
- The app is small enough to change quickly

### Constraints

- Route handlers combine orchestration and business logic
- Admin queries may become expensive without pagination and selective fetching
- No visible background job mechanism yet for retries or delayed processing
- Chat dependency on an external API is optional but still introduces variability when enabled

## 11. Scalability Roadmap

### Near-term evolution

1. Add explicit auth guards to all sensitive management APIs.
2. Move rate limiting to a shared external store.
3. Add pagination, filtering, and search to admin datasets.
4. Move email notifications to async/background processing.
5. Add monitoring around form submission failures and admin API latency.

### Mid-term evolution

1. Extract a proper service layer from route handlers.
2. Add CRM sync for qualified leads.
3. Add analytics events for funnel attribution.
4. Add an audit log for admin actions.
5. Introduce caching for high-read content and settings.

### Long-term evolution

1. Separate public CMS concerns from lead operations if business volume grows significantly.
2. Introduce queue-driven workflows for reminders, follow-ups, and campaign automation.
3. Consider a dedicated search/content indexing strategy for larger blog and services content.

## 12. Recommended Target Architecture

```mermaid
flowchart LR
    Visitor["Visitors"] --> Web["Next.js Web Layer"]
    Staff["Admins / Editors"] --> Web

    Web --> Auth["Supabase Auth"]
    Web --> API["Application Services Layer"]
    API --> DB["Supabase PostgreSQL"]
    API --> Queue["Background Jobs / Queue"]
    API --> Cache["Shared Cache / Rate Limit Store"]
    Queue --> Email["Email Provider"]
    Queue --> CRM["CRM / Lead Sync"]
    API --> AI["AI Assistant Provider"]
    API --> Analytics["Analytics / Monitoring"]
```

Target design intent:

- Keep Next.js as the user-facing shell
- Reduce synchronous work in request paths
- Push operational side effects into background processing
- Improve security around privileged data flows
- Create clearer boundaries as product scope expands

## 13. Repository Mapping

- Application routes: `src/app`
- Admin pages: `src/app/admin`
- APIs: `src/app/api`
- Shared UI: `src/components`
- Site config and metadata: `src/config`
- Validation and helpers: `src/lib`
- Database schema: `supabase/migrations/001_initial_schema.sql`

## 14. Final Assessment

Success Tunnel already has a solid foundation for a consultancy platform:

- Good platform choice for speed and maintainability
- Clear separation between public content and operational workflows
- Managed infrastructure that keeps deployment simple

The main architectural opportunity now is operational maturity:

- tighten sensitive APIs
- externalize rate limiting and async jobs
- formalize business logic boundaries

That will let the current product grow from a polished marketing-and-leads site into a more dependable internal business platform without a full rewrite.
