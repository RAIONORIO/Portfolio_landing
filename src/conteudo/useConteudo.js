import { useEffect, useState } from 'react'
import { buscarPublico } from '../api/client'
import { mesclar, PADRAO } from './padrao'

const TEMPO_LIMITE = 5000

export function useConteudo() {
  const [conteudo, setConteudo] = useState(null)
  const [produtos, setProdutos] = useState(null)
  const [destaques, setDestaques] = useState([])

  useEffect(() => {
    let ativo = true
    const controle = new AbortController()
    const limite = setTimeout(() => controle.abort(), TEMPO_LIMITE)

    const carregar = (caminho, aplicar, reserva) =>
      buscarPublico(caminho, controle.signal)
        .then(aplicar)
        .catch(() => reserva)
        .then((valor) => ativo && valor)

    const pedidos = [
      carregar('/api/site', mesclar, PADRAO).then((valor) => valor && setConteudo(valor)),
      carregar('/api/produtos', (lista) => lista, []).then((valor) => valor && setProdutos(valor)),
      carregar('/api/destaques', (lista) => lista, []).then((valor) => valor && setDestaques(valor)),
    ]

    Promise.allSettled(pedidos).finally(() => clearTimeout(limite))

    return () => {
      ativo = false
      clearTimeout(limite)
      controle.abort()
    }
  }, [])

  return { conteudo, produtos, destaques }
}
