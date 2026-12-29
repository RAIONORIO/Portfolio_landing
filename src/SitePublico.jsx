import { useState } from 'react'
import Navbar from './components/Navbar'
import HomeVitrine from './components/HomeVitrine'
import Destaques from './components/Destaques'
import About from './components/About'
import Produtos from './components/Produtos'
import ProdutoPagina from './components/ProdutoPagina'
import { IDIOMA, IdiomaContexto } from './conteudo/idioma'
import { PADROES } from './conteudo/padrao'
import { useConteudo } from './conteudo/useConteudo'

const { menu, portfolio } = PADROES[IDIOMA]

export default function SitePublico({ produtoSlug }) {
  const [page, setPage] = useState('home')
  const { conteudo, produtos, destaques } = useConteudo(IDIOMA)

  function navegar(destino) {
    setPage(destino)
    if (produtoSlug) window.location.hash = '#/'
    window.scrollTo(0, 0)
  }

  function abrirProduto(slug) {
    window.location.hash = `#/produtos/${encodeURIComponent(slug)}`
    window.scrollTo(0, 0)
  }

  function irParaInterno(destino) {
    if (destino === 'trabalhos') {
      const secao = document.getElementById('trabalhos')
      if (secao) {
        secao.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      navegar('portfolio')
      return
    }
    navegar(destino)
  }

  return (
    <IdiomaContexto.Provider value={IDIOMA}>
      <Navbar setPage={navegar} menu={menu} />

      {produtoSlug ? (
        <ProdutoPagina
          slug={produtoSlug}
          rotuloVoltar={menu.portfolio}
          onVoltar={() => navegar('portfolio')}
        />
      ) : (
        <>
          {!conteudo && page !== 'portfolio' && <div className="min-h-svh bg-black" />}
          {conteudo && page === 'home' && (
            <HomeVitrine home={conteudo.home} onInterno={irParaInterno} onAbrirAbout={() => navegar('about')}>
              <Destaques
                titulo={conteudo.home.destaquesTitulo}
                subtitulo={conteudo.home.destaquesSubtitulo}
                produtos={destaques}
                onAbrirProduto={abrirProduto}
              />
            </HomeVitrine>
          )}
          {conteudo && page === 'about' && <About about={conteudo.about} />}
          {page === 'portfolio' && (
            <Produtos titulo={portfolio.titulo} produtos={produtos} onAbrirProduto={abrirProduto} />
          )}
        </>
      )}
    </IdiomaContexto.Provider>
  )
}
