export function traduzido(objeto, campo, idioma) {
  const ingles = idioma === 'en' ? objeto[`${campo}En`] : null
  return typeof ingles === 'string' && ingles.trim() ? ingles : objeto[campo]
}

export function traduzirProduto(produto, idioma) {
  return {
    ...produto,
    titulo: traduzido(produto, 'titulo', idioma),
    resumo: traduzido(produto, 'resumo', idioma),
    descricao: traduzido(produto, 'descricao', idioma),
  }
}
