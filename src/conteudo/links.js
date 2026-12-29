const INTERNOS = {
  '#trabalhos': 'trabalhos',
  '#portfolio': 'portfolio',
  '#about': 'about',
}

export function destinoInterno(link) {
  const chave = typeof link === 'string' ? link.trim() : ''
  return Object.hasOwn(INTERNOS, chave) ? INTERNOS[chave] : null
}
