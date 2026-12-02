# Adhirachna Technical Documentation

## Overview
This document details the technical changes, improvements, and fixes implemented in the Adhirachna project. It serves as a reference for the development team and future maintainers.

## Table of Contents
1. [Authentication System](#authentication-system)
2. [Routing and Navigation](#routing-and-navigation)
3. [Error Handling](#error-handling)
4. [Deployment Configuration](#deployment-configuration)
5. [Performance Optimizations](#performance-optimizations)
6. [Environment Variables](#environment-variables)
7. [Security & Dependency Updates](#security--dependency-updates) (latest: 2026-12-02)

## Authentication System

### Changes Made
1. **AuthProvider Restructuring**
   - Moved `useNavigate` usage to effects and callbacks
   - Implemented proper error handling for authentication states
   - Added session management with Supabase
   - Implemented loading and error states

2. **Provider Nesting**
   ```tsx
   <React.StrictMode>
     <BrowserRouter>
       <QueryClientProvider>
         <SiteProvider>
           <TooltipProvider>
             <AuthProvider>
               <App />
             </AuthProvider>
           </TooltipProvider>
         </SiteProvider>
       </QueryClientProvider>
     </BrowserRouter>
   </React.StrictMode>
   ```

3. **Session Management**
   - Added session refresh functionality
   - Implemented automatic redirects based on auth state
   - Added error logging and storage
   - Implemented proper cleanup on unmount

## Routing and Navigation

### Changes Made
1. **Route Validation**
   - Added `RouteValidator` component
   - Implemented route state validation
   - Added admin route protection
   - Implemented hash navigation handling

2. **Lazy Loading**
   - Implemented component lazy loading
   - Added performance monitoring
   - Added error boundaries for lazy-loaded components
   - Implemented loading states

3. **Navigation Guards**
   - Added authentication checks
   - Implemented redirect logic
   - Added error handling for invalid routes
   - Implemented session validation

## Error Handling

### Changes Made
1. **Global Error Handling**
   - Added global error listener
   - Implemented error logging
   - Added error storage in session storage
   - Implemented error boundaries

2. **Error Boundaries**
   - Added component-level error boundaries
   - Implemented fallback UI
   - Added error logging
   - Implemented error recovery options

3. **Error Logging**
   - Added console logging
   - Implemented session storage logging
   - Added timestamp tracking
   - Implemented error categorization

## Deployment Configuration

### Changes Made
1. **Netlify Configuration**
   - Set up Netlify CLI
   - Configured build settings
   - Added environment variables
   - Implemented deployment hooks

2. **Build Process**
   - Configured production build
   - Added asset optimization
   - Implemented cache control
   - Added build performance monitoring

3. **Environment Variables**
   - Added Supabase configuration
   - Added Contentful configuration
   - Added Netlify configuration
   - Implemented environment validation

## Performance Optimizations

### Changes Made
1. **Bundle Optimization**
   - Implemented code splitting
   - Added lazy loading
   - Optimized asset loading
   - Implemented caching strategies

2. **Current Bundle Sizes** (Vite 7 production build, 2026-05-13)
   - Main bundle: 644.63 kB (gzipped: 177.62 kB)
   - Vendor bundle: 161.34 kB (gzipped: 52.73 kB)
   - UI chunks (core/feedback/overlay/layout): 152.34 kB combined (gzipped: 52.71 kB)
   - CSS bundle: 82.09 kB (gzipped: 13.47 kB)

3. **Lighthouse Scores**
   - Performance: 84/100
   - Accessibility: 88/100
   - Best Practices: 92/100
   - SEO: 100/100
   - PWA: 20/100

## Environment Variables

### Configuration
```env
# Supabase Configuration
VITE_SUPABASE_URL=https://yrfndyttopwyxjrqhqfd.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Contentful Configuration
VITE_CONTENTFUL_SPACE_ID=3tntd2o3xnwm
VITE_CONTENTFUL_ACCESS_TOKEN=vdOXHzcApmD4zQd89R3XxMIpIjmyd7RH16O1WagjEGo
VITE_CONTENTFUL_PREVIEW_TOKEN=_3wgNXoVem_NQVFyLVnyhsW0pwVvoYB_DBy_bQs8G1U
VITE_CONTENTFUL_MANAGEMENT_TOKEN=CFPAT-aw3ev6xawyc9JBqnCS68zTFkWz5kyoxsOE6v1MfpTt4

# Build Configuration
VITE_BUILD_TIMESTAMP=2025-04-14T03:46:39.721Z
VITE_BUILD_VERSION=0.0.0

# Netlify Configuration
NETLIFY_AUTH_TOKEN=nfp_9D599w6dhNMpbung9zzW8n63cq9dP57X1175
```

## Security & Dependency Updates

### 2026-12-02: Dependabot alert remediation

Resolved the open GitHub Dependabot alerts (17 packages). `npm audit` went from **30 vulnerabilities** (17 moderate, 12 high, 1 critical) to **2** (both in `react-router` v6, see "Still open" below).

#### Transitive fixes via `npm audit fix` (lockfile only)

| Package | Before | After |
|---|---|---|
| `axios` | 1.16.0 | 1.21.1 |
| `vite` | 7.3.3 | 7.3.8 |
| `react-router` / `react-router-dom` | 6.30.3 | 6.30.6 |
| `@remix-run/router` | 1.23.2 | 1.23.4 |
| `qs` | 6.15.1 | 6.17.1 |
| `form-data` | 4.0.5 | 4.0.6 |
| `js-yaml` | 4.1.1 | 4.3.2 |
| `brace-expansion` | 1.1.14, 2.1.0 | 1.1.22, 2.1.8, 5.1.2 |
| `postcss` | 8.5.14 | 8.5.34 |
| `nanoid` | 3.3.11 | 3.3.20 |
| `browserslist` | 4.24.4 | 4.29.6 |
| `source-map-js` | 1.2.1 | 1.3.0 |
| `follow-redirects` | 1.16.0 | 1.16.3 |
| `fast-copy` | 2.1.7, 3.0.2 | 2.2.0, 3.1.0 |
| `@humanfs/node` | 0.16.6 | 0.16.8 |
| `cross-spawn`, `minimatch`, `glob` | various | patched |

#### Manifest changes (`package.json`)

| Package | Before | After | Reason |
|---|---|---|---|
| `zod` | `^3.23.8` | `^4.6.7` | [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5): memory exhaustion on oversized constrained collections. Major upgrade |
| `@hookform/resolvers` | `^3.9.0` | `^5.9.2` | Required for zod 4 support in `zodResolver` |
| `terser` | `5.39.0` (pinned) | `^5.51.4` | [GHSA-6jpm-p5cq-9q44](https://github.com/advisories/GHSA-6jpm-p5cq-9q44): input sourcemap `sourcesContent` leak |
| `openai` | `^4.93.0` | removed | Not imported anywhere in the codebase, and its `zod@^3` peer dependency conflicts with zod 4 |
| `overrides` | | `@tailwindcss/typography > postcss-selector-parser: ^6.1.5` | [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf): typography pins `postcss-selector-parser@6.0.10` exactly |

#### zod 3 to 4 migration notes

- No source changes were needed. Every schema (`src/lib/validations/contact.ts`, `ContactForm.tsx`, `Contact.tsx`, `Login.tsx`, and the admin `Settings`, `SystemSettings`, `ContentManagement` pages) uses only APIs that behave the same in v4: `z.object`, `.min()`, `.email()`, `.url()`, `.optional().or(z.literal(""))`, `.refine()` with `message`/`path`.
- Custom error messages were checked by running the schemas through `zodResolver` with zod 4; messages come through unchanged.
- Small behaviour change: in zod 4 an object-level `.refine()` (for example the "Passwords don't match" check in admin Settings) can report alongside field errors, where zod 3 skipped it until the fields were valid.
- `z.string().email()` / `.url()` still work in v4 but are deprecated in favour of `z.email()` / `z.url()`. Worth migrating when those files are next touched.

#### Verification

- `npm run build`: succeeds.
- `npx tsc --noEmit -p tsconfig.app.json`: no new errors. Note that `npm run typecheck` uses the root `tsconfig.json`, which has `"files": []` and so checks nothing. Running against `tsconfig.app.json` shows 17 pre-existing errors (unused imports, plus type mismatches in `useBlogPost.ts` and `types/contentful.ts`) unrelated to this change.
- `npm run lint`: 21 errors / 8 warnings, all pre-existing code-style issues unrelated to this change.

#### Still open

`react-router` 6.30.6 satisfies every react-router alert Dependabot raised, but `npm audit` lists newer advisories that are only patched in **React Router 7** (open redirect via backslash or tab characters in `<Link>`/`useNavigate`/`redirect()`, and a ReDoS in `matchPath`/`matchRoutes` trailing-slash handling). The SSR hydration advisory does not apply to this client-only SPA. Fixing the rest needs a v6 to v7 migration, tracked as a follow-up.

### 2026-05-13: Dependency audit remediation

Comprehensive `npm audit` remediation resolving **19 known vulnerabilities** (3 low, 7 moderate, 9 high) down to **0**.

#### Context

Triggered by the TanStack npm supply-chain compromise of 2026-05-11 (postmortem: `https://tanstack.com/blog/npm-supply-chain-compromise-postmortem`). The project was **not affected** by that incident — the only TanStack package used is `@tanstack/react-query` (in the `@tanstack/query*` family, which the postmortem explicitly lists as confirmed-clean). The audit and upgrade work below was performed as a precautionary hardening pass while reviewing the dependency tree.

#### Vulnerabilities patched

Transitive vulns resolved via `npm audit fix` (no manifest changes required):

| Package | Severity | Issue |
|---|---|---|
| `axios` | high | NO_PROXY hostname normalization bypass (SSRF), prototype-pollution gadgets, header-injection chain, DoS via `__proto__` in `mergeConfig` |
| `lodash` | high | Prototype pollution in `_.unset`/`_.omit`, code injection via `_.template` |
| `minimatch` | high | Multiple ReDoS vectors |
| `picomatch` | high | Method injection in POSIX character classes, ReDoS via extglob quantifiers |
| `rollup` | high | Arbitrary file write via path traversal |
| `flatted` | high | Unbounded recursion DoS, prototype pollution via `parse()` |
| `@remix-run/router` | high | React Router XSS via open redirects |
| `qs` | moderate | `arrayLimit` bypass DoS in comma parsing and bracket notation |
| `follow-redirects` | moderate | Custom auth header leak on cross-domain redirect |
| `ajv` | moderate | ReDoS when using `$data` option |
| `yaml` | moderate | Stack overflow on deeply nested collections |
| `brace-expansion` | moderate | Zero-step sequence hang / memory exhaustion |
| `diff` | low | DoS in `parsePatch`/`applyPatch` |
| `@supabase/auth-js` | low | Insecure path routing from malformed user input |

Direct dependency bumps (manifest changes):

| Package | Before | After | Reason |
|---|---|---|---|
| `postcss` | `8.5.3` (pinned) | `^8.5.14` | [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93): XSS via unescaped `</style>` in stringify output |
| `vite` | `^5.4.20` | `^7.3.3` | [GHSA-4w7w-66w2-5vf9](https://github.com/advisories/GHSA-4w7w-66w2-5vf9): path traversal in optimized-deps `.map` handling (dev-server only). Major upgrade — chose vite 7 over vite 6 for longer support window, over vite 8 to avoid bleeding-edge |
| `@vitejs/plugin-react-swc` | `3.8.1` (pinned) | `^4.3.0` | Vite 7 peer-dep compatibility |
| `lovable-tagger` | `^1.1.8` | `^1.3.0` | Vite 7 peer-dep compatibility |

#### Vite 5 → 7 migration notes

- **`vite.config.ts` required no changes** — the config did not use any APIs removed in Vite 6 or 7 (no `splitVendorChunkPlugin`, no Sass legacy API, no removed SSR APIs).
- **Node runtime**: Vite 7 requires Node 20.19+ or 22.12+. Confirm CI and Netlify build image meet this — current dev environment uses Node 23.1.0.
- **Default browser target** changed from `modules` to `baseline-widely-available` in Vite 7. We override with `build.target: "esnext"` in `vite.config.ts`, so this does not affect us.
- **Sanity checks passed**: `npm run typecheck` clean; `npm run build` succeeds in ~6s.
- **Dev server (`npm run dev`) not yet smoke-tested under Vite 7** — run locally and verify HMR + custom security headers in `server.headers` still apply.

#### Verification

```bash
npm audit
# found 0 vulnerabilities
```

### Outstanding security hardening (recommended)

1. **Live secrets present in this file's "Environment Variables" section** (Supabase service-role key, Contentful management token, Netlify auth token). These should be:
   - Rotated immediately at the respective providers
   - Removed from this file and from git history (via `git filter-repo` or BFG)
   - Replaced with placeholders or `.env.example` references only
2. **`npm` config warning**: `Unknown project config "auto-install-peers"` — likely a stale `.npmrc` setting from a prior pnpm migration. Remove if no longer needed.
3. **`caniuse-lite`** is 13 months stale per the build warning. Run `npx update-browserslist-db@latest` periodically.

## Future Improvements

1. **Performance**
   - Implement additional code splitting
   - Optimize image loading
   - Add service worker for caching
   - Implement PWA features

2. **Error Handling**
   - Add more granular error boundaries
   - Implement error reporting service
   - Add user feedback for errors
   - Improve error recovery

3. **Authentication**
   - Add social login options
   - Implement MFA
   - Add session persistence
   - Improve security measures

## Deployment Process

1. **Local Development**
   ```bash
   npm install
   npm run dev
   ```

2. **Production Build**
   ```bash
   npm run build:prod
   ```

3. **Deployment**
   ```bash
   netlify deploy --prod
   ```

## Monitoring

1. **Logs**
   ```bash
   netlify logs:deploy
   netlify logs:function
   ```

2. **Status**
   ```bash
   netlify status
   ```

## Contributing

1. **Setup**
   - Clone the repository
   - Install dependencies
   - Set up environment variables
   - Run development server

2. **Development**
   - Create feature branch
   - Make changes
   - Run tests
   - Submit pull request

3. **Deployment**
   - Merge to main
   - Trigger deployment
   - Verify deployment
   - Monitor logs

## Support

For technical support or questions, please contact:
- Email: itdeveloper06@gmail.com
- GitHub: https://github.com/Dev-Somesh/adhirachna 