export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '')

const CHAVE = 'admin_sessao'
const ouvintes = new Set()

export class ApiErro extends Error {
  constructor(status, mensagem, campos = {}) {
    super(mensagem)
    this.status = status
    this.campos = campos
  }
}

export const sessao = {
  obter() {
    const bruto = sessionStorage.getItem(CHAVE)
    if (!bruto) return null
    try {
      const s = JSON.parse(bruto)
      if (!s.token || !s.expiraEm || new Date(s.expiraEm) <= new Date()) {
        sessionStorage.removeItem(CHAVE)
        return null
      }
      return s
    } catch {
      sessionStorage.removeItem(CHAVE)
      return null
    }
  },
  salvar(s) {
    sessionStorage.setItem(CHAVE, JSON.stringify({ token: s.token, expiraEm: s.expiraEm }))
  },
  limpar() {
    sessionStorage.removeItem(CHAVE)
  },
}

export function aoExpirar(fn) {
  ouvintes.add(fn)
  return () => {
    ouvintes.delete(fn)
  }
}

function expirar() {
  sessao.limpar()
  ouvintes.forEach((fn) => fn())
}

export function urlArquivo(caminho) {
  if (!caminho) return null
  return /^(https?:\/\/|blob:)/.test(caminho) ? caminho : API_URL + caminho
}

export async function buscarPublico(caminho, signal) {
  const resposta = await fetch(API_URL + caminho, { signal })
  if (!resposta.ok) throw new ApiErro(resposta.status, `Erro ${resposta.status}`)
  return resposta.json()
}

export async function api(caminho, { metodo = 'GET', corpo, autenticado = true } = {}) {
  const headers = {}
  if (autenticado) {
    const s = sessao.obter()
    if (!s) {
      expirar()
      throw new ApiErro(401, 'Sessão expirada. Faça login novamente.')
    }
    headers.Authorization = `Bearer ${s.token}`
  }

  let body
  if (corpo instanceof FormData) {
    body = corpo
  } else if (corpo !== undefined) {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(corpo)
  }

  let resposta
  try {
    resposta = await fetch(API_URL + caminho, { method: metodo, headers, body })
  } catch {
    throw new ApiErro(0, 'Não foi possível conectar à API.')
  }

  if (resposta.status === 401 && autenticado) {
    expirar()
    throw new ApiErro(401, 'Sessão expirada. Faça login novamente.')
  }

  if (resposta.status === 204) return null

  const texto = await resposta.text()
  let dados = null
  if (texto) {
    try {
      dados = JSON.parse(texto)
    } catch {
      dados = null
    }
  }

  if (!resposta.ok) {
    throw new ApiErro(resposta.status, dados?.erro || `Erro ${resposta.status}`, dados?.campos || {})
  }
  return dados
}
