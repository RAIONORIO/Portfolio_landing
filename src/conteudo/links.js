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

export function linkExterno(link) {
  return typeof link === 'string' && /^\s*(https:\/\/\S+|mailto:\S+)\s*$/.test(link)
}

export function linkValido(link) {
  return destinoInterno(link) !== null || linkExterno(link)
}
