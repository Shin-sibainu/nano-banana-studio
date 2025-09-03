# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 13.5 App Router application with a marketing landing page and dashboard interface. The project uses TypeScript, Tailwind CSS, shadcn/ui components, and has Supabase integration prepared for authentication.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Architecture & Structure

### App Router Organization
- **`app/(marketing)`** - Public-facing landing page with marketing sections
- **`app/(dashboard)`** - Protected dashboard area with analytics, users, reports, and settings pages
- **Route Groups** - Uses Next.js route groups to separate marketing and dashboard layouts without affecting URL structure

### Component Architecture
- **`components/ui/`** - shadcn/ui base components (Button, Card, Dialog, etc.) - extensive library of 40+ components
- **`components/sections/`** - Marketing page sections (Hero, Features, Benefits, Pricing, FAQ, Testimonials)
- **`components/dashboard/`** - Dashboard-specific components (Sidebar, Header, Charts, Overview, Activity, Tasks)
- **`components/layout/`** - Shared layout components (Header, Footer)

### Key Technical Patterns
1. **Server Components by Default** - All components are server components unless marked with 'use client'
2. **CSS Variables for Theming** - Uses Tailwind with CSS variables for dark/light theme support via next-themes
3. **cn() Utility** - Uses `lib/utils.ts` cn() function for conditional class merging with clsx and tailwind-merge
4. **Form Handling** - React Hook Form with Zod validation prepared for forms

## Important Implementation Details

### Authentication Setup
- Supabase client initialization is currently commented out in `lib/supabase.ts`
- Environment variables needed: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- AuthDialog component exists but authentication is not yet active

### Styling System
- Tailwind configuration includes custom color scheme using HSL CSS variables
- Dark mode support via `class` strategy with ThemeProvider
- Custom animations for accordions and other UI elements
- Responsive design with mobile-first approach

### UI Component Library
The project uses shadcn/ui with the following key components available:
- Form components: Input, Textarea, Select, Checkbox, Radio, Switch
- Feedback: Toast/Sonner notifications, Alert, Dialog, Popover
- Navigation: Navigation Menu, Tabs, Command palette
- Data Display: Table, Card, Badge, Avatar
- Charts: Recharts integration via Chart component

### Dashboard Features
- Sidebar navigation with collapsible menu
- Header with user menu and theme toggle
- Overview charts and metrics display
- Activity feed and task management sections
- Animated background effects with gradients

## Next.js App Router Best Practices (from Cursor rules)

### Server Components First
- Use Server Components by default, add 'use client' only when needed
- Fetch data directly in Server Components
- Use Server Actions for form handling and data mutations

### Data Access Layer Pattern
- Abstract database access in `lib/dal/` directory
- Use React cache() for deduplication
- Implement proper error handling and validation

### Performance Optimization
- Use Next.js Image component for images
- Implement Suspense boundaries for streaming
- Use dynamic imports for heavy components
- Configure appropriate revalidation strategies

## Supabase Integration Guidelines (from Cursor rules)

When implementing Supabase authentication:
1. Create separate clients for server and client components
2. Implement middleware for session management
3. Always use `getUser()` on server-side for security
4. Set up Row Level Security (RLS) policies
5. Handle authentication errors appropriately

## Development Considerations

- The project structure supports both marketing and application features
- Dashboard routes should implement authentication before production
- All UI components follow consistent theming through CSS variables
- Form validation should use Zod schemas with React Hook Form
- Prefer Server Components and Server Actions over API routes