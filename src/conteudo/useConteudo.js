import { useEffect, useState } from 'react'
import { buscarPublico } from '../api/client'
import { mesclar, PADRAO } from './padrao'

const TEMPO_LIMITE = 5000

export function useConteudo() {
  const [conteudo, setConteudo] = useState(PADRAO)
  const [produtos, setProdutos] = useState([])
  const [destaques, setDestaques] = useState([])

  useEffect(() => {
    const controle = new AbortController()
    const limite = setTimeout(() => controle.abort(), TEMPO_LIMITE)

    const pedidos = [
      buscarPublico('/api/site', controle.signal).then((dados) => setConteudo(mesclar(dados))),
      buscarPublico('/api/produtos', controle.signal).then((dados) => Array.isArray(dados) && setProdutos(dados)),
      buscarPublico('/api/destaques', controle.signal).then((dados) => Array.isArray(dados) && setDestaques(dados)),
    ].map((p) => p.catch(() => {}))

    Promise.allSettled(pedidos).finally(() => clearTimeout(limite))

    return () => {
      clearTimeout(limite)
      controle.abort()
    }
  }, [])

  return { conteudo, produtos, destaques }
}
