export async function getJson<T>(url: string): Promise<T> {
  let response: Response

  try {
    response = await fetch(url)
  } catch {
    throw new Error('No se pudo conectar con el servidor.')
  }

  const payload: unknown = await response.json().catch(() => undefined)

  if (!response.ok) {
    if (
      typeof payload === 'object' &&
      payload !== null &&
      'message' in payload &&
      typeof payload.message === 'string'
    ) {
      throw new Error(payload.message)
    }

    throw new Error('No se pudo completar la petición.')
  }

  return payload as T
}
