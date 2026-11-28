# Workly — Client

The web client for **Workly**, an AI-powered team workspace and task
management platform. This app contains the marketing site and the
interactive UI shell of the product.

The home screen is built to match the design reference in
[`ui/homescreen.png`](../ui/homescreen.png) (see [`docs/goal.md`](../docs/goal.md)
and [`docs/screens.md`](../docs/screens.md) for the product vision and the
planned screen inventory).

## Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (via `@tailwindcss/vite`, themed with CSS variables)
- **shadcn/ui** components (Radix UI + `class-variance-authority`, in `src/components/ui`)
- **React Router** for client-side navigation
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Pages

| Route       | Page                                                   |
| ----------- | ------------------------------------------------------ |
| `/`         | Home — hero, features, how it works, CTA (per design) |
| `/features` | Feature overview                                       |
| `/tasks`    | Task list (interactive — click a task to toggle it)   |
| `/about`    | About Workly                                           |
| `/pricing`  | Pricing (placeholder)                                  |
| `/resources`| Resources (placeholder)                                 |
| `/contact`  | Contact (placeholder)                                  |
| `/privacy`  | Privacy policy (placeholder)                            |
| `/terms`    | Terms of service (placeholder)                         |
| `/login`    | Log in (demo form)                                     |
| `/register` | Create a workspace (demo form)                         |

## Project structure

```
src/
  components/
    ui/              # shadcn/ui primitives (button, card, badge, input, …)
    dashboard-mock.jsx  # hero product preview (sidebar + stats + tasks)
    site-header.jsx     # top navigation (desktop + mobile sheet)
    site-footer.jsx     # footer links + copyright
    logo.jsx            # Workly logo
  lib/
    data.js          # shared content (features, steps, stats, tasks)
    utils.js         # cn() helper
  pages/             # route pages
  index.css          # Tailwind + shadcn theme tokens (Workly palette)
```

## Theming

Colors are defined as CSS variables in `src/index.css` (cream background,
forest-green primary, mint and sage accents) and consumed through Tailwind
via shadcn's token system (`bg-primary`, `text-muted-foreground`, …). Adjust
the variables in `:root` to restyle the whole app.
