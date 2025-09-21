# Repository Guidelines

## Project Structure & Module Organization
- `app/`: Next.js App Router routes and layouts. Route groups like `(marketing)` and `(dashboard)`, API routes under `app/api/*`.
- `components/`: Reusable UI. `components/ui/*` uses shadcn patterns; `components/layout/*` for shell pieces.
- `lib/`: Service clients and helpers (`supabase`, `stripe`, `gemini`, `dal`, `utils`).
- `hooks/`: Custom React hooks (e.g., `use-toast`).
- `supabase/`: SQL migrations and DB assets.
- Config and meta: `.env.local(.example)`, `next.config.js`, `tailwind.config.ts`, `tsconfig.json`, `.eslintrc.json`, `.mcp.json`, `config.toml`.

## Build, Test, and Development Commands
- `npm run dev` — Start local dev server (Next.js) with HMR.
- `npm run build` — Production build.
- `npm run start` — Run built app.
- `npm run lint` — Lint with Next/ESLint config.

## Coding Style & Naming Conventions
- Language: TypeScript + React. Indentation: 2 spaces. Avoid default exports unless ergonomic.
- Files: components as `PascalCase.tsx`; hooks `use-*.ts`; utilities `camelCase.ts`.
- React: Client components only when needed; colocate styles; prefer functional components.
- Tailwind: Compose utility classes; keep class lists readable and deduplicated.
- Linting: Fix warnings before PRs; follow `eslint-config-next` defaults.

## Testing Guidelines
- No test runner is configured yet. If adding tests, prefer co-located `*.test.ts(x)` and propose Vitest/Playwright in the PR description. Keep tests deterministic and fast.

## Commit & Pull Request Guidelines
- Commits: Imperative mood, concise subject (≤72 chars), meaningful body when needed. Example: `fix(dashboard): correct revenue chart tooltip`.
- PRs: Provide scope/intent, steps to validate, affected routes, and screenshots for UI changes. Link related issues. Keep diffs focused.

## Security & Configuration Tips
- Secrets: Copy `.env.local.example` to `.env.local` and fill `Supabase`, `Stripe`, and Gemini keys. Never commit `.env.*` or credentials.
- Data/Payments: Guard server actions under `app/actions/*`; validate inputs with Zod where applicable.
- MCP/Codex: `config.toml` and `.mcp.json` aid local tooling; do not rely on them at runtime.

## Agent-Specific Instructions
- Keep changes minimal and in-scope; match existing patterns. Update docs when behavior or APIs change. Respect this AGENTS.md for files within this repo.
