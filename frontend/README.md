# Organic frontend

## Architecture

- `src/pages/` contains route-level UI; `src/components/` contains reusable UI.
- `src/layouts/` contains shared route layouts.
- `src/services/` owns domain-specific HTTP requests. Pages should use services or hooks instead of calling Axios directly.
- `src/hooks/` contains reusable stateful logic and hooks for shared context.
- `src/context/` contains shared state providers; keep API requests in services.
- `src/utils/` contains shared configuration and helpers.

Set `VITE_API_BASE_URL` to the API URL including `/api` (default: `http://localhost:3000/api`). Optionally set `VITE_SOCKET_URL`; otherwise, the Socket.IO URL is derived from the API origin.

The products endpoint accepts `page`, `limit` (maximum 100), `search`, `category`, `minPrice`, `maxPrice`, and `sellerId`. It returns `products` plus `pagination` metadata. Product search is debounced by 300 ms; product and sponsored-ad thumbnails load lazily.

## Commands

- `npm run dev` starts the Vite development server.
- `npm run lint` runs ESLint.
- `npm run build` creates the production build.
- `npm run preview` serves the production build locally.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
