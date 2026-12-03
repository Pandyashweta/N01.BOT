/**
 * Central configuration for the external N01 AI Application.
 * Replace N01_APP_URL_PLACEHOLDER with the deployed N01 AI application URL,
 * or provide VITE_N01_APP_URL in your environment.
 */
export const N01_APP_URL_PLACEHOLDER = 'REPLACE_WITH_N01_APP_URL';

export const N01_APP_URL: string =
  import.meta.env.VITE_N01_APP_URL?.trim() || N01_APP_URL_PLACEHOLDER;

export const isN01AppUrlConfigured: boolean =
  N01_APP_URL !== N01_APP_URL_PLACEHOLDER && /^https?:\/\//i.test(N01_APP_URL);
