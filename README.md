# Success Tunnel

> Your Trusted Partner for Growth, Finance, Education & Real Estate Success.

A production-ready, enterprise-grade consultancy website built with Next.js, TypeScript, Tailwind CSS, Supabase, and Resend.

## Features

- **Premium UI/UX** — Luxury corporate design with glassmorphism, animations, and responsive layouts
- **Lead Generation** — Contact forms, consultation booking, WhatsApp/phone CTAs on every page
- **7 Service Pages** — Full detail pages with benefits, process, pricing, and FAQs
- **Blog System** — Listing and single post pages with SEO metadata
- **Admin Dashboard** — Manage contacts, bookings, services, blogs, testimonials, FAQs, team, and settings
- **Authentication** — Supabase Auth with role-based access (admin, editor, user)
- **Email Notifications** — Resend integration for contact and consultation confirmations
- **SEO Optimized** — Sitemap, robots.txt, OpenGraph, Twitter Cards, JSON-LD structured data
- **Security** — Rate limiting, secure headers, Zod validation, CSRF protection via middleware

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI | Radix UI + custom components |
| Animation | Framer Motion + GSAP |
| Database | PostgreSQL (Supabase) |
| Auth | Supabase Auth |
| Email | Resend |
| Forms | React Hook Form + Zod |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier works)
- Resend account (optional, for emails)

### Installation

```bash
# Clone and install
git clone <repository-url>
cd success_tunnel
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Database Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the migration file:
   ```
   supabase/migrations/001_initial_schema.sql
   ```
3. Copy your project URL and keys to `.env.local`
4. Create an admin user in Supabase Auth dashboard
5. Update the user's role in the `profiles` table to `admin`

### Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |
| `RESEND_API_KEY` | Resend API key for emails |
| `ADMIN_EMAIL` | Admin notification email |
| `NEXT_PUBLIC_SITE_URL` | Production site URL |

## Folder Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # REST API routes
│   ├── admin/             # Admin dashboard
│   ├── about/             # About page
│   ├── blog/              # Blog listing & posts
│   ├── services/          # Services listing & detail
│   ├── contact/           # Contact page
│   └── book-consultation/ # Consultation booking
├── components/
│   ├── ui/                # Reusable UI components
│   ├── layout/            # Navbar, Footer
│   ├── home/              # Homepage sections
│   ├── forms/             # Contact & consultation forms
│   └── shared/            # Shared components
├── config/                # Site configuration
├── constants/             # Static data (services, blog, FAQs)
├── lib/
│   ├── supabase/          # Supabase clients
│   ├── email/             # Resend email templates
│   ├── seo/               # Structured data generators
│   └── validations/       # Zod schemas
├── types/                 # TypeScript types
└── middleware.ts           # Auth, rate limiting, security headers
supabase/
└── migrations/            # SQL migration files
```

## API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/contact` | POST | Submit contact enquiry |
| `/api/consultation` | POST | Book consultation |
| `/api/newsletter` | POST | Subscribe to newsletter |
| `/api/services` | GET | List services |
| `/api/blog` | GET | List blog posts |
| `/api/testimonials` | GET | List testimonials |
| `/api/admin` | GET | Admin dashboard stats |

## Deployment

### Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Custom Domain

1. Add domain in Vercel project settings
2. Update DNS records as instructed by Vercel
3. Update `NEXT_PUBLIC_SITE_URL` to your domain
4. HTTPS is automatic via Vercel

## Maintenance

- **Backups**: Supabase provides automatic daily backups on Pro plan
- **Updates**: Run `npm update` regularly for security patches
- **Monitoring**: Use Vercel Analytics and Supabase dashboard for monitoring
- **Content**: Manage content via admin dashboard at `/admin`

## Scaling

- **Database**: Supabase scales with connection pooling (PgBouncer)
- **Frontend**: Vercel Edge Network with automatic CDN
- **Future**: Architecture supports Razorpay, Stripe, CRM, live chat, SMS, and mobile app integration

## License

Proprietary — Success Tunnel © 2026
