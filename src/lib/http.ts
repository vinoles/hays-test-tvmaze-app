export async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  const payload: unknown = await response.json().catch(() => null)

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
