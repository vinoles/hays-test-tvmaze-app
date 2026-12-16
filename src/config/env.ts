export const env = {
  apiUrl:
    (import.meta.env.VITE_API_URL as string | undefined) ??
    'http://tvmaze.local:8000/api',
  isDevelopment: import.meta.env.DEV,
} as const
