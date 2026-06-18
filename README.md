# Peak Chalet Rentals

A polished luxury chalet rental website built with Next.js, React, and TypeScript. The experience combines immersive mountain imagery, smooth motion, responsive layouts, chalet discovery, and booking-focused user flows.

![Peak Chalet Rentals homepage](public/images/hero.png)

## Features

- Immersive, responsive landing page with animated content sections
- Chalet listing and dynamic chalet detail pages
- Booking search interface with date, guest, and chalet controls
- Gallery, packages, about, and contact pages
- Smooth scrolling, page transitions, reveal animations, and custom cursor effects
- Reusable UI, layout, form, and animation components
- SEO-ready metadata and Open Graph configuration
- Zod schemas for booking and contact validation
- Prisma schema prepared for PostgreSQL-backed chalets and bookings

## Tech Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/)
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- [Lucide React](https://lucide.dev/) for interface icons
- [Zod](https://zod.dev/) for validation
- [Prisma](https://www.prisma.io/) with a PostgreSQL schema

## Project Structure

```text
src/
  app/          Pages, layouts, and API routes
  components/   Reusable UI, forms, layouts, and homepage sections
  data/         Chalet, amenity, gallery, package, and testimonial data
  lib/          Metadata, constants, utilities, and validation schemas
  types/        Shared TypeScript types
prisma/         Database schema
public/images/  Chalet and interior photography
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/websiteAN/chalet-rent-website-.git
cd chalet-rent-website-
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Database Setup

The current website renders chalet content from local TypeScript data. A Prisma schema is included for a future PostgreSQL integration.

To enable Prisma-based persistence, create a `.env` file:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

Then generate the Prisma client and apply the schema using the Prisma workflow appropriate for your environment.

## Current Backend Status

The booking and contact API routes are placeholders, and the visible forms currently demonstrate the interface without persisting submissions. Connect these routes to Prisma, email delivery, or another backend service before accepting real customer requests.

## Deployment

The project can be deployed on [Vercel](https://vercel.com/) or any platform that supports Next.js. For a production deployment:

1. Import this GitHub repository.
2. Use `npm run build` as the build command.
3. Add `DATABASE_URL` only after database persistence is implemented.
4. Configure the production domain in the site metadata constants.

## License

This project is currently provided without an open-source license. All rights are reserved by the repository owner.
