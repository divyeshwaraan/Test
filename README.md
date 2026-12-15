<div align="center">

# CarbonZero

### Measure your footprint. Take practical action. Track your progress.

CarbonZero is a client-side web application for estimating personal carbon emissions and turning the results into practical actions. It combines a transparent, category-based calculator with tailored recommendations, habit challenges, and progress visualizations.

</div>

## Overview

CarbonZero helps individuals explore the estimated impact of everyday choices across transport, home energy, food, waste, and air travel. Users can save a profile, complete challenges, and review their estimated progress over time.

The current application is a browser-only prototype. Profile details, calculator inputs, challenge completions, and monthly history are stored in the browser's `localStorage`. There is no configured server, account system, synchronization, or live community leaderboard. The leaderboard and selected historical values are sample data for demonstration.

## Features

- **Carbon footprint calculator:** Estimates annual emissions by category using emission factors defined in the application.
- **Personalized recommendations:** Generates actions based on the user's calculated category totals and estimated potential savings.
- **Daily and weekly challenges:** Records completed actions, estimated avoided emissions, and reward points on the current device.
- **Dashboard and impact views:** Presents footprint estimates, challenge progress, trends, and tree-year equivalents.
- **Profile and achievements:** Stores profile details locally and derives achievements from calculator and challenge activity.
- **Responsive interface:** Provides navigation and visualizations designed for desktop and mobile layouts.

## Technology

- React 18 and TypeScript
- Vite 7
- React Router
- Tailwind CSS 3
- Lucide React

## Requirements

- Node.js 20.19 or newer, or Node.js 22.12 or newer
- npm

## Getting started

Install the project dependencies and start the development server:

```bash
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally for verification. |
| `npm run lint` | Run ESLint across the project. |
| `npm run typecheck` | Type-check the application TypeScript sources. |

## Application structure

```text
src/
  components/   Shared layout, charts, cards, notifications, and reveal effects
  hooks/        Application state hook
  lib/          Emission calculations, recommendations, challenges, and local storage
  pages/        Landing, dashboard, calculator, recommendations, challenges,
                leaderboard, impact, and profile screens
  App.tsx       Application routes and top-level providers
  index.css     Tailwind directives and shared visual styles
  main.tsx      React application entry point
```

## How estimates work

The calculator converts user-provided activity into annualized category estimates. Its current model includes weekly transport and waste inputs, monthly household energy inputs, daily diet factors, and annual flight counts. Emission factors and calculation logic are defined in [`src/lib/carbon.ts`](src/lib/carbon.ts).

These values are approximate and intended for education and personal comparison. They are not verified measurements, a complete lifecycle analysis, or audited carbon accounting. Actual emissions vary by location, energy mix, travel conditions, household allocation, and other factors. Recommendation and challenge savings are also estimates.

The leaderboard uses fixed sample individuals and teams. Previous months without saved history use deterministic example values. These values should not be interpreted as live or verified community data.

## Data and privacy

- Application data is stored in this browser using `localStorage`.
- Data does not synchronize between browsers or devices.
- Clearing this site's browser storage removes locally saved application data.
- The profile email field is optional and is stored locally like other profile details.
- The application does not currently send user data to a backend.
- The Supabase client package is listed as a dependency, but no Supabase client or service integration is configured in the application.

## Deployment

Build the static site with `npm run build` and deploy the contents of `dist/` to a static hosting provider. Because the application uses browser-based routes, configure the host to serve `index.html` for application paths such as `/dashboard` and `/calculator`.

## Contributing

Keep changes focused, run the relevant checks before submitting, and update this README when application behavior, setup, or data handling changes.