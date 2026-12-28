import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'
import ProdutoPagina from './components/ProdutoPagina'
import { useConteudo } from './conteudo/useConteudo'

export default function SitePublico({ produtoSlug }) {
  const [page, setPage] = useState('home')
  const { conteudo, produtos } = useConteudo()

  function navegar(destino) {
    setPage(destino)
    if (produtoSlug) window.location.hash = '#/'
  }

  function abrirProduto(slug) {
    window.location.hash = `#/produtos/${encodeURIComponent(slug)}`
    window.scrollTo(0, 0)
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
          {page === 'home' && <Hero setPage={setPage} home={conteudo.home} />}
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
