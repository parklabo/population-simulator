# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
pnpm dev             # Start development server (http://localhost:3000)
pnpm build           # Static export to out/
pnpm lint            # ESLint check
pnpm lint:fix        # Auto-fix lint issues
pnpm type-check      # TypeScript type checking
```

## Architecture Overview

This is a Next.js 16 App Router application visualizing global demographic data through an interactive 3D globe.

### Core Data Flow

```
lib/world-data.ts (country data)
    → app/page.tsx (main orchestrator)
        → react-globe.gl (3D visualization)
        → SimulatorModal (population projections)
```

### Key Architectural Decisions

**WebGL Components**: All 3D/canvas components use dynamic imports with `ssr: false` to prevent server-side rendering errors:
```tsx
const Globe = dynamic(() => import('react-globe.gl'), { ssr: false });
```

**Simulation Engine** (`lib/population-simulator.ts`): Pure TypeScript class `PopulationSimulator` that runs demographic projections. Takes `SimulationParams` (population, birth rate, life expectancy, age structure) and returns `ProjectionResult` with 100-year forecasts.

**Country Data** (`lib/world-data.ts`): Static dataset of 201 countries and territories with `CountryData` interface including coordinates, demographics, and age structure. Birth rates and life expectancy are World Bank 2024 values; population comes from UN Population Division and World Bank.

### Component Responsibilities

- `app/page.tsx`: Main orchestrator managing globe state, country selection, and modal visibility
- `components/SimulatorModal.tsx`: Population projection visualization with Recharts
- `components/MarsColonyModal.tsx`: Mars colonization scenario simulator. Not released: Mars is locked in `CelestialBodies` and `MobileNav`, so nothing opens it
- `components/MarsRTSGame.tsx`: StarCraft-style moon defense game (desktop only)
- `components/GlobeFlagMode.tsx`: `createFlagElement`, the flag element used by the globe markers
- `components/CelestialBodies.tsx`: Moon/Mars 3D elements

### Mobile Considerations

The app auto-detects mobile devices and applies performance optimizations:
- Reduced globe detail and disabled auto-rotation
- `performanceMode` state in page.tsx controls these behaviors
- Bottom navigation (`MobileNav`) replaces sidebar on small screens
