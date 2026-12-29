export const MOEDAS = [
  { valor: 'BRL', rotulo: 'R$ (BRL)', locale: 'pt-BR' },
  { valor: 'USD', rotulo: 'US$ (USD)', locale: 'en-US' },
  { valor: 'EUR', rotulo: '€ (EUR)', locale: 'pt-BR' },
]

export function formatarPreco(preco, moeda, idioma = 'pt') {
  if (preco === null || preco === undefined || preco === '') return null
  const valor = Number(preco)
  if (!Number.isFinite(valor) || valor < 0) return null
  if (valor === 0) return idioma === 'en' ? 'Free' : 'Grátis'
  const info = MOEDAS.find((m) => m.valor === moeda) || MOEDAS[0]
  const locale = idioma === 'en' ? 'en-US' : info.locale
  return new Intl.NumberFormat(locale, { style: 'currency', currency: info.valor }).format(valor)
}

export function precoParaTexto(preco) {
  if (preco === null || preco === undefined) return ''
  const valor = Number(preco)
  return Number.isFinite(valor) ? valor.toFixed(2).replace('.', ',') : ''
}

export function lerPreco(texto) {
  const limpo = (texto || '').trim()
  if (limpo === '') return { valido: true, valor: null }
  if (!/^\d{1,8}([.,]\d{1,2})?$/.test(limpo)) return { valido: false, valor: null }
  return { valido: true, valor: limpo.replace(',', '.') }
}

export function resumoDe(produto, limite = 160) {
  const resumo = produto.resumo?.trim()
  if (resumo) return resumo
  const texto = (produto.descricao || '').replace(/\s+/g, ' ').trim()
  if (texto.length <= limite) return texto
  const corte = texto.slice(0, limite)
  const espaco = corte.lastIndexOf(' ')
  return `${(espaco > limite * 0.6 ? corte.slice(0, espaco) : corte).replace(/[\s.,;:!?-]+$/, '')}…`
}
