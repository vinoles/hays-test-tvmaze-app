const rawApiUrl = import.meta.env.VITE_API_URL as string | undefined
const configuredApiUrl = rawApiUrl?.trim()

if (!configuredApiUrl) {
  throw new Error(
    'VITE_API_URL no está configurada. Define la URL del backend en .env.local.',
  )
}

let apiUrl: string

try {
  const parsedApiUrl = new URL(configuredApiUrl)

  if (!['http:', 'https:'].includes(parsedApiUrl.protocol)) {
    throw new Error('Unsupported protocol')
  }

  apiUrl = configuredApiUrl.replace(/\/+$/, '')
} catch {
  throw new Error(
    'VITE_API_URL no es válida. Usa una URL HTTP(S), por ejemplo http://localhost:8000/api.',
  )
}

export const env = {
  apiUrl,
  isDevelopment: import.meta.env.DEV,
} as const
