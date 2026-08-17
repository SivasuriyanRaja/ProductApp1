/**
 * ================================================================
 * FILE: src/router/index.ts
 * ================================================================
 *
 * PURPOSE:
 * Instantiates the main TanStack Router instance with auto-generated route tree.
 *
 * FEATURES IMPLEMENTED:
 * - Route tree registration (`routeTree.gen.ts`)
 * - Intent-based link preloading (`defaultPreload: 'intent'`)
 * - Module augmentation for full TypeScript type safety
 *
 * HOW IT WORKS:
 * 1. Reads route manifest from `./routeTree.gen.ts`.
 * 2. Creates router instance.
 * 3. Registers router type for auto-completion in `<Link to="...">`.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

// Create global TanStack Router instance
export const router = createRouter({
  routeTree,
  defaultPreload: 'intent', // Preloads route assets when user hovers over links
});

// Augment TanStack Router module to register custom router type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

