import { useCallback, useEffect, useMemo, useState } from 'react'
import AboutEditor from './AboutEditor'
import ConfirmDialog from './ConfirmDialog'
import { AdminContexto } from './contexto'
import HomeEditor from './HomeEditor'
import Login from './Login'
import MenuEditor from './MenuEditor'
import PortfolioEditor from './PortfolioEditor'
import ProdutoForm from './ProdutoForm'
import ProdutoLista from './ProdutoLista'
import ResumeEditor from './ResumeEditor'
import Sidebar from './Sidebar'
import { useAuth } from './useAuth'

export default function AdminApp() {
  const { logado, entrar, sair } = useAuth()
  const [aba, setAba] = useState('home')
  const [produtoAberto, setProdutoAberto] = useState(undefined)
  const [menuAberto, setMenuAberto] = useState(false)
  const [sujo, setSujo] = useState(false)
  const [pendente, setPendente] = useState(null)

  useEffect(() => {
    if (!sujo) return
    const aviso = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', aviso)
    return () => window.removeEventListener('beforeunload', aviso)
  }, [sujo])

  const navegar = useCallback(
    (acao) => {
      setMenuAberto(false)
      if (sujo) setPendente(() => acao)
      else acao()
    },
    [sujo],
  )

  const contexto = useMemo(
    () => ({
      abrirMenu: () => setMenuAberto(true),
      marcarSujo: setSujo,
      navegar,
    }),
    [navegar],
  )

  const cancelarDescarte = useCallback(() => setPendente(null), [])

  if (!logado) return <Login onEntrar={entrar} />

  function descartar() {
    const acao = pendente
    setPendente(null)
    setSujo(false)
    acao()
  }

  function irPara(nova) {
    setAba(nova)
    setProdutoAberto(undefined)
  }

  return (
    <AdminContexto.Provider value={contexto}>
      <div className="min-h-screen bg-black text-white antialiased">
        <Sidebar
          aba={aba}
          aberto={menuAberto}
          onFechar={() => setMenuAberto(false)}
          onAba={(nova) => navegar(() => irPara(nova))}
          onVerSite={() => navegar(() => (window.location.hash = '#/'))}
          onSair={() => navegar(sair)}
        />

        <div className="lg:pl-64">
          {aba === 'menu' && <MenuEditor />}
          {aba === 'home' && <HomeEditor onIrProdutos={() => navegar(() => irPara('produtos'))} />}
          {aba === 'about' && <AboutEditor />}
          {aba === 'resume' && <ResumeEditor />}
          {aba === 'portfolio' && <PortfolioEditor onIrProdutos={() => navegar(() => irPara('produtos'))} />}
          {aba === 'produtos' && produtoAberto === undefined && (
            <ProdutoLista onNovo={() => setProdutoAberto(null)} onEditar={(id) => setProdutoAberto(id)} />
          )}
          {aba === 'produtos' && produtoAberto !== undefined && (
            <ProdutoForm
              key={produtoAberto ?? 'novo'}
              id={produtoAberto}
              onVoltar={() => navegar(() => setProdutoAberto(undefined))}
              onCriado={(id) => {
                setSujo(false)
                setProdutoAberto(id)
              }}
              onExcluido={() => {
                setSujo(false)
                setProdutoAberto(undefined)
              }}
            />
          )}
        </div>

        <ConfirmDialog
          aberto={pendente !== null}
          titulo="Descartar alterações?"
          mensagem="Há alterações que ainda não foram salvas. Se sair agora, elas serão perdidas."
          textoConfirmar="Descartar"
          icone="fa-triangle-exclamation"
          onConfirmar={descartar}
          onCancelar={cancelarDescarte}
        />
      </div>
    </AdminContexto.Provider>
  )
}
