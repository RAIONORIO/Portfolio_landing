import { useState } from 'react'
import Navbar from './components/Navbar'
import HomeVitrine from './components/HomeVitrine'
import Destaques from './components/Destaques'
import About from './components/About'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'
import ProdutoPagina from './components/ProdutoPagina'
import { useConteudo } from './conteudo/useConteudo'

export default function SitePublico({ produtoSlug }) {
  const [page, setPage] = useState('home')
  const { conteudo, produtos, destaques } = useConteudo()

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
    <>
      <Navbar setPage={navegar} menu={conteudo.menu} />

      {produtoSlug ? (
        <ProdutoPagina
          slug={produtoSlug}
          rotuloVoltar={conteudo.menu.portfolio}
          onVoltar={() => navegar('portfolio')}
        />
      ) : (
        <>
          {page === 'home' && (
            <>
              <HomeVitrine home={conteudo.home} onInterno={irParaInterno} onAbrirAbout={() => navegar('about')} />
              <Destaques
                titulo={conteudo.home.destaquesTitulo}
                subtitulo={conteudo.home.destaquesSubtitulo}
                produtos={destaques}
                onAbrirProduto={abrirProduto}
              />
            </>
          )}
          {page === 'about' && <About about={conteudo.about} />}
          {page === 'resume' && <Resume resume={conteudo.resume} />}
          {page === 'portfolio' && (
            <Portfolio portfolio={conteudo.portfolio} produtos={produtos} onAbrirProduto={abrirProduto} />
          )}
        </>
      )}
    </>
  )
}
