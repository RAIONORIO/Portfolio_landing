import { useEffect, useState } from 'react'
import { buscarPublico } from '../api/client'
import { mesclar, PADRAO } from './padrao'

const TEMPO_LIMITE = 5000

export function useConteudo() {
  const [conteudo, setConteudo] = useState(PADRAO)
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    const controle = new AbortController()
    const limite = setTimeout(() => controle.abort(), TEMPO_LIMITE)

    const site = buscarPublico('/api/site', controle.signal)
      .then((dados) => setConteudo(mesclar(dados)))
      .catch(() => {})

    const lista = buscarPublico('/api/produtos', controle.signal)
      .then((dados) => Array.isArray(dados) && setProdutos(dados))
      .catch(() => {})

    Promise.allSettled([site, lista]).finally(() => clearTimeout(limite))

    return () => {
      clearTimeout(limite)
      controle.abort()
    }
  }, [])

  return { conteudo, produtos }
}
