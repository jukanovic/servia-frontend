# React + TypeScript + Vite

This repository is a minimal starter template for a React + TypeScript application built with Vite.

The README below contains practical instructions for installing dependencies, running the dev server, creating a production build, previewing the build locally, and running linting.

---

## Requirements

- Node.js (LTS recommended; minimum Node 16+, Node 18+ preferred)
- npm (bundled with Node.js) or yarn / pnpm if you prefer

---

## Installation

1. Clone the repo (if not already local):

```cmd
git clone https://github.com/jukanovic/servia-frontend.git
cd servia-frontend
```

2. Install dependencies:

```cmd
npm install
```

If you use yarn:

```bash
yarn
```

If you use pnpm:

```bash
pnpm install
```

---

## Scripts (from `package.json`)

The project provides these useful npm scripts:

- `npm run dev` — start the development server (Vite) with HMR
- `npm run build` — run TypeScript build (`tsc -b`) then Vite production build
- `npm run preview` — locally preview the production build (`vite preview`)
- `npm run lint` — run ESLint across the project

---

## Development

Start the dev server (Windows cmd):

```cmd
npm run dev
```

Open your browser at the default address:

http://localhost:5173

Port tips:
- Windows cmd: `set PORT=3000&& npm run dev`
- PowerShell: `$env:PORT=3000; npm run dev`
- Unix (macOS/Linux): `PORT=3000 npm run dev`

---

## Production build

Create a production build:

```cmd
npm run build
```

The `build` script runs `tsc -b` first and then `vite build`, which ensures TypeScript checks/builds are performed before bundling.

### Preview the production build

After a successful build you can preview it locally:

```cmd
npm run preview
```

This runs `vite preview` and serves the contents of the `dist/` directory.

---

## Linting

Run ESLint:

```cmd
npm run lint
```

To attempt automatic fixes (when supported by your ESLint config):

```cmd
npx eslint . --fix
```

---

## Troubleshooting & Tips

- If dependencies are corrupted, remove `node_modules` and reinstall:

```cmd
rmdir /s /q node_modules
npm install
```

- If TypeScript reports errors, check your TypeScript version (`devDependencies`) and the `tsconfig.*.json` files.

- If Vite fails to start because a port is in use, change the PORT environment variable (see commands above) or stop the process using that port.

- For ESLint issues, verify your ESLint configuration files (`.eslintrc`, `eslint.config.js`) and required plugins are installed.

---

## Additional notes

This template uses `@vitejs/plugin-react` for fast refresh and a smooth development experience. For a production app, consider adding stricter ESLint rules, a CI pipeline, and deployment instructions (static hosting, Docker, or a cloud provider).

If you'd like, I can also add:
- a GitHub Actions workflow for build + lint
- an example `Dockerfile` for serving the `dist/` folder in production
- instructions for pinning Node versions with nvm/nvs

---

Thanks — tell me if you want this README in bilingual (EN/HU) form or want any of the optional additions above.
