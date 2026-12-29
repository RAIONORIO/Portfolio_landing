const INTERNOS = {
  '#trabalhos': 'trabalhos',
  '#portfolio': 'portfolio',
  '#about': 'about',
  '#resume': 'resume',
}

export const DESTINOS_INTERNOS = Object.entries(INTERNOS).map(([link, destino]) => ({ link, destino }))

export function destinoInterno(link) {
  const chave = typeof link === 'string' ? link.trim() : ''
  return Object.hasOwn(INTERNOS, chave) ? INTERNOS[chave] : null
}
