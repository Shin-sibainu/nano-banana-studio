/**
 * Development logger utility
 * Logs only in development environment
 */

export const logger = {
  log: (...args: unknown[]) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(...args);
    }
  },

  warn: (...args: unknown[]) => {
    if (process.env.NODE_ENV === 'development') {
      console.warn(...args);
    }
  },

  error: (...args: unknown[]) => {
    // Always log errors, even in production
    console.error(...args);
  },

  info: (...args: unknown[]) => {
    if (process.env.NODE_ENV === 'development') {
      console.info(...args);
    }
  },

  debug: (...args: unknown[]) => {
    if (process.env.NODE_ENV === 'development') {
      console.debug(...args);
    }
  }
};

/**
 * Conditional logging for GitHub auth flow
 */
export const authLogger = {
  log: (message: string, data?: unknown) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[AUTH] ${message}`, data || '');
    }
  }
};