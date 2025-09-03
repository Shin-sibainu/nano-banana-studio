# Speed Build AI - Project Overview

## Purpose
A Next.js 13.5 App Router application featuring a marketing landing page with dashboard interface. This is an AI-powered speed building platform with authentication via Supabase.

## Tech Stack
- **Framework**: Next.js 13.5 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui (40+ components) with Radix UI primitives
- **Authentication**: Supabase (currently prepared but not fully active)
- **Forms**: React Hook Form with Zod validation
- **Themes**: next-themes for dark/light mode
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion

## Architecture
- **App Router Structure**: Route groups for marketing `(marketing)` and dashboard `(dashboard)`
- **Component Architecture**: 
  - `components/ui/` - Base shadcn/ui components
  - `components/sections/` - Marketing sections (Hero, Features, Benefits, Pricing, FAQ, Testimonials)
  - `components/dashboard/` - Dashboard components (Sidebar, Header, Charts, Overview, Activity, Tasks)
  - `components/layout/` - Shared layouts (Header, Footer)
- **Server Components First**: Default to server components, use 'use client' only when needed

## Current State
- Marketing landing page is complete
- Dashboard structure is ready
- Authentication system (AuthDialog) exists but is not fully integrated
- Supabase client is prepared but commented out
- Environment variables needed for Supabase integration