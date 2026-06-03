/**
 * Centralized time constants used across the application
 * All values in milliseconds unless otherwise noted
 */

// Base time units (in milliseconds)
export const TIME_MS = {
  SECOND: 1000,
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAY: 24 * 60 * 60 * 1000,
  WEEK: 7 * 24 * 60 * 60 * 1000,
} as const;

// Session configuration (in seconds for NextAuth)
export const SESSION_CONFIG = {
  MAX_AGE: 30 * 24 * 60 * 60, // 30 days in seconds
  UPDATE_AGE: 24 * 60 * 60, // 24 hours in seconds
  REFRESH_THRESHOLD: 60 * 60, // Refresh if less than 1 hour remaining
} as const;

// Query and cache configuration
export const QUERY_CONFIG = {
  STALE_TIME: 60 * 1000, // 1 minute
  GC_TIME: 10 * 60 * 1000, // 10 minutes
  RETRY_DELAY: 1000, // 1 second
  RETRY_MULTIPLIER: 2,
} as const;

// Rate limiting
export const RATE_LIMIT_CONFIG = {
  WINDOW: 60 * 1000, // 1 minute
  MAX_ENTRIES_BEFORE_CLEANUP: 10000,
} as const;

// Token expiry
export const TOKEN_EXPIRY = {
  JWT: 30 * 24 * 60 * 60, // 30 days in seconds
  REFRESH_TOKEN: 90 * 24 * 60 * 60, // 90 days in seconds
  VERIFICATION_TOKEN: 24 * 60 * 60, // 24 hours in seconds
} as const;

// Debounce and timeout values
export const DEBOUNCE_MS = {
  SEARCH: 300,
  AUTO_SAVE: 2000,
  VALIDATION: 500,
} as const;

// API timeout values (in milliseconds)
export const API_TIMEOUT_MS = {
  DEFAULT: 30 * 1000, // 30 seconds
  STREAMING: 5 * 60 * 1000, // 5 minutes for streaming responses
  UPLOAD: 60 * 1000, // 60 seconds
} as const;
