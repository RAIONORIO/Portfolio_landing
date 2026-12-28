import { useState } from 'react'
import { Aviso, Botao, Campo, Cartao } from './ui'

export default function Login({ onEntrar }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      await onEntrar(email, senha)
    } catch (err) {
      setErro(err.message)
      setCarregando(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4 text-white">
      <div className="portfolio-card w-full max-w-sm hover:translate-y-0">
        <Cartao className="border-0">
          <h1 className="text-2xl font-bold">
            RAÍ <span className="text-blue-400">Admin</span>
          </h1>
          <p className="mt-1 text-sm text-gray-500">Entre para editar o site.</p>

          <form onSubmit={enviar} className="mt-6 space-y-4">
            <Campo
              rotulo="E-mail"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Campo
              rotulo="Senha"
              type="password"
              autoComplete="current-password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
            <Aviso>{erro}</Aviso>
            <Botao type="submit" className="w-full" disabled={carregando}>
              {carregando ? 'Entrando...' : 'Entrar'}
            </Botao>
          </form>

          <a href="#/" className="mt-6 block text-center text-xs text-gray-500 hover:text-blue-400">
            ← Voltar ao site
          </a>
        </Cartao>
      </div>
    </div>
  )
}
