# ARI Insurance Services Website

## Overview

This is a modern, high-end insurance website for ARI Insurance Services LLC, a Dallas-based independent insurance agency. The application is built as a React single-page application with an Express backend, featuring a bilingual (English/Spanish) interface with a SaaS/Modern Fintech design aesthetic.

The website serves as a marketing and lead generation platform for insurance products including Life, Auto, Home, and Renters insurance. Key features include a glassmorphism UI design, responsive mobile-first layout, testimonial carousel, and contact form functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with custom theme variables
- **UI Components**: shadcn/ui component library (New York style)
- **Animations**: Framer Motion for scroll animations and micro-interactions
- **Internationalization**: Custom React Context-based language system supporting English and Spanish

### Design System
- **Color Palette**: Navy Blue (#1D428A), White (#FFFFFF), Slate Grey (#F8F9FA), ARI Red (#C82333)
- **Typography**: Inter (sans-serif) for body, Playfair Display (serif) for accents
- **Visual Style**: Glassmorphism effects, bento-box grid layouts, soft-rounded containers (32px radius)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Build Tool**: Vite for frontend, esbuild for server bundling
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage

### Project Structure
```
client/           # React frontend application
  src/
    components/   # UI components (layout, sections, ui library)
    pages/        # Page components (home, about, not-found)
    lib/          # Utilities, query client, language context
    hooks/        # Custom React hooks
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route definitions
  storage.ts      # Data storage interface (currently in-memory)
  static.ts       # Static file serving for production
shared/           # Shared code between client and server
  schema.ts       # Drizzle database schema definitions
```

### Build Process
- Development: Vite dev server with HMR, proxied through Express
- Production: Vite builds static assets, esbuild bundles server code
- Output: `dist/public` for static files, `dist/index.cjs` for server

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via DATABASE_URL environment variable)
- **Drizzle ORM**: Schema management and query building
- **Drizzle Kit**: Database migrations (`npm run db:push`)

### UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **Lucide React**: Icon library
- **Embla Carousel**: Testimonial carousel functionality

### Development Tools
- **Replit Vite Plugins**: cartographer, dev-banner, runtime-error-modal for Replit integration
- **Custom Vite Plugin**: meta-images plugin for OpenGraph image handling in deployments