import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import HomeVitrine from './components/HomeVitrine'
import Destaques from './components/Destaques'
import { mesclar } from './conteudo/padrao'
import { TIPO_DADOS, TIPO_PRONTA } from './conteudo/previa'


function rolarParaTrabalhos(destino) {
  if (destino === 'trabalhos') document.getElementById('trabalhos')?.scrollIntoView({ behavior: 'smooth' })
}

export default function PreviaSite() {
  const [dados, setDados] = useState(null)

  useEffect(() => {
    if (window.parent === window) return
    function receber(e) {
      if (e.origin !== window.location.origin || e.source !== window.parent) return
      if (e.data?.tipo !== TIPO_DADOS) return
      const conteudo = mesclar({ home: e.data.home })
      setDados({ menu: conteudo.menu, home: conteudo.home, destaques: e.data.destaques || [] })
    }
    window.addEventListener('message', receber)
    window.parent.postMessage({ tipo: TIPO_PRONTA }, window.location.origin)
    return () => window.removeEventListener('message', receber)
  }, [])

  if (!dados) return <div className="min-h-svh bg-black" />

  return (
    <>
      <Navbar setPage={() => {}} menu={dados.menu} />
      <HomeVitrine home={dados.home} onInterno={rolarParaTrabalhos} onAbrirAbout={() => {}}>
        <Destaques
          titulo={dados.home.destaquesTitulo}
          subtitulo={dados.home.destaquesSubtitulo}
          produtos={dados.destaques}
          onAbrirProduto={() => {}}
        />
      </HomeVitrine>
    </>
  )
}
