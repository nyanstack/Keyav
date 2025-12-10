# Keyav - English Learning Platform

A modern Next.js 14 TypeScript website for Keyav, an English learning platform focused on group classes.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Mobile-responsive** design
- **Reusable components** architecture

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── NavBar.tsx       # Navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── FreeClassBanner.tsx
│   ├── AboutSection.tsx
│   ├── ClassesSection.tsx
│   ├── Testimonials.tsx
│   └── Footer.tsx
└── config.ts            # Site configuration
```

## Configuration

All site content is centralized in `config.ts`. Update this file to modify:
- Site name and tagline
- Navigation items
- Class offerings
- Testimonials
- Contact information

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
NEXT_PUBLIC_STRIPE_BEGINNER_PRICE_ID=price_your_beginner_price_id
NEXT_PUBLIC_STRIPE_INTERMEDIATE_PRICE_ID=price_your_intermediate_price_id
NEXT_PUBLIC_STRIPE_ADVANCED_PRICE_ID=price_your_advanced_price_id

# Calendly Configuration
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/keyav/free-group-class

# SendGrid Configuration (for contact form emails)
SENDGRID_API_KEY=SG.your_sendgrid_api_key_here
SENDGRID_FROM_EMAIL=noreply@keyav.com
SENDGRID_TO_EMAIL=info@keyav.com

# Stripe Webhook (for email automation)
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Base URL (for production)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Setting up Stripe

1. Create a Stripe account at https://stripe.com
2. Get your API keys from the Stripe Dashboard
3. Create products and prices for each class level
4. Add the price IDs to your `.env.local` file

### Setting up Calendly

1. Create a Calendly account at https://calendly.com
2. Create a free group class event type
3. Copy the Calendly URL and add it to your `.env.local` file

### Setting up SendGrid

1. Create a SendGrid account at https://sendgrid.com
2. Verify your sender email address in SendGrid
3. Create an API key in SendGrid Dashboard (Settings > API Keys)
4. Add the API key and email addresses to your `.env.local` file
5. The contact form will send emails to `SENDGRID_TO_EMAIL` from `SENDGRID_FROM_EMAIL`

### Setting up Stripe Webhooks

1. Go to Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
3. Select events: `checkout.session.completed`, `payment_intent.succeeded`
4. Copy the webhook signing secret and add it to `.env.local` as `STRIPE_WEBHOOK_SECRET`
5. The webhook will automatically send confirmation emails when payments succeed

## Features

### SEO Optimization
- Comprehensive metadata for all pages
- Open Graph tags for social sharing
- Twitter Card support
- Structured data ready
- Sitemap and robots.txt ready

### Animations
- Framer Motion animations on key components
- Smooth transitions and hover effects
- Mobile-optimized animations

### Email Automation
- Automatic confirmation emails via Stripe webhooks
- Contact form email notifications
- Admin notifications for new enrollments

### Payment Flow
- Stripe Checkout integration
- Success and canceled confirmation pages
- Calendly scheduling after payment

## Components

All components are reusable and can be imported into any page:

```tsx
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
// ... etc
```

## Build

```bash
npm run build
npm start
```

