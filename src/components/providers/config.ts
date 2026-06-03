/**
 * Centralized provider configuration
 * All provider settings in one place for consistency and reusability
 */

import { QUERY_CONFIG } from "@/lib/time-constants";

export const providersConfig = {
  // TanStack Query configuration
  query: {
    staleTime: QUERY_CONFIG.STALE_TIME,
    gcTime: QUERY_CONFIG.GC_TIME,
    refetchOnWindowFocus: false,
    retry: 1,
  },

  // Next Themes configuration
  theme: {
    attribute: "class" as const,
    defaultTheme: "system",
    enableSystem: true,
    disableTransitionOnChange: false,
  },

  // Tooltip provider (no config needed, uses defaults)
  tooltip: {},

  // Toast provider (uses Sonner defaults)
  toast: {},
} as const;

export type ProvidersConfig = typeof providersConfig;
