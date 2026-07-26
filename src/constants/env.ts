/**
 * Environment variables.
 *
 * Uses Expo's built-in EXPO_PUBLIC_ prefix system.
 * These values are inlined at build time and safe to use in client code.
 * Do NOT put actual secrets here — use a backend proxy for sensitive API keys.
 */
export const env = {
  DEEPSEEK_API_KEY: process.env.EXPO_PUBLIC_DEEPSEEK_API_KEY ?? '',
} as const;
