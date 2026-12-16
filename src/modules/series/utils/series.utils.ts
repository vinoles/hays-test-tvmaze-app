export function stripHtml(value?: string) {
  if (!value) {
    return ''
  }

  const element = document.createElement('div')
  element.innerHTML = value
  return element.textContent ?? ''
}

export function getSeriesImage(image?: { medium?: string; original?: string }) {
  return image?.original ?? image?.medium
}
