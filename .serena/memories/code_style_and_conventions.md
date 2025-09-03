# Code Style and Conventions

## TypeScript Standards
- Strict TypeScript configuration
- Explicit return types for functions
- Interface definitions for props and data structures
- Use type imports when possible: `import type { User } from './types'`

## Component Patterns
- **Server Components by default** - Only add 'use client' when needed for interactivity
- Functional components with hooks
- Props interfaces defined inline or as separate types
- Use `cn()` utility for conditional class merging (from lib/utils.ts)

## File Naming
- **Components**: PascalCase (e.g., `UserProfile.tsx`, `AuthDialog.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`, `supabase.ts`)
- **Pages**: lowercase (e.g., `page.tsx`, `layout.tsx`)

## CSS and Styling
- Tailwind CSS with CSS variables for theming
- Custom color scheme using HSL values
- Responsive design with mobile-first approach
- Use shadcn/ui components as base, customize with Tailwind
- Dark mode support via next-themes

## State Management
- Minimize client-side state
- Use React hooks (useState, useEffect, etc.) for component state
- Server Actions for data mutations
- React cache() for data fetching optimization

## Import Organization
```typescript
// External libraries
import { useState } from 'react'
import { Button } from '@/components/ui/button'

// Internal utilities
import { cn } from '@/lib/utils'

// Types
import type { User } from '@/types'
```

## Error Handling
- Always handle Supabase errors explicitly
- Use try-catch blocks for async operations
- Provide user-friendly error messages
- Log errors appropriately (server logs vs client console)