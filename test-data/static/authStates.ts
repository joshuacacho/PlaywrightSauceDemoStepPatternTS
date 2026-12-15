import type { BrowserContextOptions } from '@playwright/test';

// Playwright's own type for an in-memory storage state (not a file path)
type StorageState = Exclude<BrowserContextOptions['storageState'], string | undefined>;

// declared outside the `as const` object so the empty arrays stay mutable,
// which is what Playwright's storageState type requires
const loggedOut: StorageState = { cookies: [], origins: [] };

// Single source of truth for saved login sessions.
// auth.setup.ts writes these files; specs read them with test.use({ storageState }).
export const authState = {
  standard: '.auth/standard.json',
  visual:   '.auth/visual.json',
  problem:  '.auth/problem.json',
  error:    '.auth/error.json',
  loggedOut,   // also used by locked_out_user: no session exists
} as const;

// the SauceDemo usernames that have a saved session
export const sessionUsers = {
  standard_user: authState.standard,
  visual_user:   authState.visual,
  problem_user:  authState.problem,
  error_user:    authState.error,
} as const;