# Next.js + Webflow Cloud — Auth Portal

A minimal user-authed portal template: a Next.js + React project with OpenNext for Cloudflare and Webflow deploy tooling. Includes a login screen, a session-protected dashboard, and a sign-out flow — all client-side with mock credentials.

[![Deploy to Webflow](https://webflow.com/img/deploy-dark.svg)](https://webflow.com/dashboard/cloud/deploy?repo=https://github.com/Webflow-Examples/auth-portal-nextjs)

## Project structure

```text
.
├── app/
│   ├── auth/
│   │   ├── AuthApp.tsx
│   │   ├── Chrome.tsx
│   │   ├── Dashboard.tsx
│   │   ├── LoginForm.tsx
│   │   ├── auth.css
│   │   ├── auth.ts
│   │   ├── types.ts
│   │   ├── useSession.ts
│   │   ├── users.ts
│   │   └── webflowLogo.ts
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── cloudflare-env.d.ts
├── eslint.config.mjs
├── next.config.ts
├── open-next.config.ts
├── package.json
├── tsconfig.json
├── webflow.json
└── wrangler.json
```

## Commands

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies. |
| `npm run dev` | Start the Next.js dev server ([http://localhost:3000](http://localhost:3000)). |
| `npm run build` | Create a production build. |
| `npm run preview` | Build with OpenNext and preview the Cloudflare worker locally. |
| `npm run deploy` | Deploys with `webflow cloud deploy`. |
| `npm run cf-typegen` | Generates Wrangler TypeScript types into `cloudflare-env.d.ts`. |

## What's modeled

- **Login screen** with email/password form and inline error feedback.
- **Hardcoded demo users** in `app/auth/users.ts` (replace with a real user store when you adopt the template).
- **Client-side session** stored in `sessionStorage` via the `useSession` hook — survives reloads, cleared on tab close.
- **Auth gate**: `AuthApp` shows the login form when no user is signed in, and the dashboard otherwise.
- **Dashboard** shows the signed-in user's name, email, role, plus a sign-out button.

`AuthApp`, `LoginForm`, `Dashboard`, and `useSession` are Client Components (they touch `sessionStorage`). The rest of the layout stays server-rendered.

## Demo credentials

| Email | Password | Role |
| --- | --- | --- |
| `demo@webflow.com` | `demo1234` | member |
| `admin@webflow.com` | `admin1234` | admin |

## Learn more

- [Next.js documentation](https://nextjs.org/docs)
- [Webflow Cloud](https://webflow.com/cloud)
