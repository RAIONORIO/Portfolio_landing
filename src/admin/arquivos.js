export const TIPOS_ACEITOS = ['image/jpeg', 'image/png', 'image/webp']
export const ACCEPT = TIPOS_ACEITOS.join(',')
export const MAX_ARQUIVO = 10 * 1024 * 1024
export const MAX_LOTE = 45 * 1024 * 1024
export const MAX_IMAGENS = 20

export function validarArquivo(arquivo) {
  if (!TIPOS_ACEITOS.includes(arquivo.type)) return `${arquivo.name}: use jpg, png ou webp`
  if (arquivo.size > MAX_ARQUIVO) return `${arquivo.name}: maior que 10 MB`
  return null
}

export function emLotes(arquivos) {
  const lotes = []
  let atual = []
  let tamanho = 0
  for (const arquivo of arquivos) {
    if (atual.length > 0 && tamanho + arquivo.size > MAX_LOTE) {
      lotes.push(atual)
      atual = []
      tamanho = 0
    }
    atual.push(arquivo)
    tamanho += arquivo.size
  }
  if (atual.length > 0) lotes.push(atual)
  return lotes
}
