import { useEffect, useState } from 'react'
import { api, aoExpirar, sessao } from '../api/client'

export function useAuth() {
  const [atual, setAtual] = useState(() => sessao.obter())

  useEffect(() => aoExpirar(() => setAtual(null)), [])

  useEffect(() => {
    if (!atual) return
    const restante = new Date(atual.expiraEm).getTime() - Date.now()
    const timer = setTimeout(() => {
      sessao.limpar()
      setAtual(null)
    }, Math.max(restante, 0))
    return () => clearTimeout(timer)
  }, [atual])

  async function entrar(email, senha) {
    const resposta = await api('/api/auth/login', {
      metodo: 'POST',
      corpo: { email, senha },
      autenticado: false,
    })
    sessao.salvar(resposta)
    setAtual(sessao.obter())
  }

  function sair() {
    sessao.limpar()
    setAtual(null)
  }

  return { logado: atual !== null, entrar, sair }
}
