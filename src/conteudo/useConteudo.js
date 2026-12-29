import { useEffect, useState } from 'react'
import { buscarPublico } from '../api/client'
import { mesclar, PADROES } from './padrao'
import { traduzirProduto } from './traducao'

const TEMPO_LIMITE = 5000

export function useConteudo(idioma) {
  const [conteudo, setConteudo] = useState(null)
  const [produtos, setProdutos] = useState(null)
  const [destaques, setDestaques] = useState([])

  useEffect(() => {
    let ativo = true
    const controle = new AbortController()
    const limite = setTimeout(() => controle.abort(), TEMPO_LIMITE)

    const traduzir = (lista) => lista.map((p) => traduzirProduto(p, idioma))

    const carregar = (caminho, aplicar, reserva) =>
      buscarPublico(caminho, controle.signal)
        .then(aplicar)
        .catch(() => reserva)
        .then((valor) => ativo && valor)

    const pedidos = [
      carregar('/api/site', (dados) => mesclar(dados, idioma), PADROES[idioma]).then((valor) => valor && setConteudo(valor)),
      carregar('/api/produtos', traduzir, []).then((valor) => valor && setProdutos(valor)),
      carregar('/api/destaques', traduzir, []).then((valor) => valor && setDestaques(valor)),
    ]

    Promise.allSettled(pedidos).finally(() => clearTimeout(limite))

    return () => {
      ativo = false
      clearTimeout(limite)
      controle.abort()
    }
  }, [idioma])

  return { conteudo, produtos, destaques }
}
