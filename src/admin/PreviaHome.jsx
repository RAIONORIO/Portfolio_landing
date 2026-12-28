import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ROTA_PREVIA, TIPO_DADOS, TIPO_PRONTA } from '../conteudo/previa'

const TELAS = [
  { id: 'fhd', rotulo: '1920 × 1080', icone: 'fa-desktop', largura: 1920, altura: 1080 },
  { id: 'hd', rotulo: '1366 × 768', icone: 'fa-laptop', largura: 1366, altura: 768 },
  { id: 'celular', rotulo: 'Celular', icone: 'fa-mobile-screen', largura: 390, altura: 844 },
]

export default function PreviaHome({ menu, home, destaques }) {
  const [telaId, setTelaId] = useState('fhd')
  const [largura, setLargura] = useState(0)
  const [pronta, setPronta] = useState(false)
  const caixa = useRef(null)
  const quadro = useRef(null)

  const tela = TELAS.find((t) => t.id === telaId)
  const celular = tela.id === 'celular'
  const disponivel = celular ? Math.min(largura, 330) : largura
  const escala = disponivel > 0 ? disponivel / tela.largura : 0

  useLayoutEffect(() => {
    const el = caixa.current
    if (!el) return
    const observador = new ResizeObserver(([e]) => setLargura(e.contentRect.width))
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  const enviar = useCallback(() => {
    quadro.current?.contentWindow?.postMessage({ tipo: TIPO_DADOS, menu, home, destaques }, window.location.origin)
  }, [menu, home, destaques])

  useEffect(() => {
    function receber(e) {
      if (e.origin !== window.location.origin || e.source !== quadro.current?.contentWindow) return
      if (e.data?.tipo === TIPO_PRONTA) setPronta(true)
    }
    window.addEventListener('message', receber)
    return () => window.removeEventListener('message', receber)
  }, [])

  useEffect(() => {
    if (pronta) enviar()
  }, [pronta, enviar])

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" aria-label="Tamanho da prévia" className="inline-flex gap-1 rounded-lg border border-neutral-800 bg-neutral-950 p-1">
          {TELAS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === telaId}
              onClick={() => setTelaId(t.id)}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                t.id === telaId ? 'bg-blue-500/15 text-blue-300' : 'text-gray-400 hover:text-white'
              }`}
            >
              <i className={`fa-solid ${t.icone}`} aria-hidden="true" />
              {t.rotulo}
            </button>
          ))}
        </div>
        <span className="text-xs tabular-nums text-gray-500">
          {tela.largura} × {tela.altura} · {Math.round(escala * 100)}%
        </span>
      </div>

      <div ref={caixa} className="w-full">
        <div
          className={`relative mx-auto overflow-hidden bg-black shadow-2xl shadow-blue-500/5 ring-1 ring-neutral-800 ${
            celular ? 'rounded-[1.75rem] ring-4' : 'rounded-xl'
          }`}
          style={{ width: tela.largura * escala, height: tela.altura * escala }}
        >
          <iframe
            ref={quadro}
            src={`${import.meta.env.BASE_URL}${ROTA_PREVIA}`}
            title="Prévia da Home"
            className="absolute left-0 top-0 origin-top-left border-0"
            style={{ width: tela.largura, height: tela.altura, transform: `scale(${escala})` }}
          />
          {!pronta && <div className="absolute inset-0 animate-pulse bg-neutral-900" />}
        </div>
      </div>

      <p className="text-xs text-gray-500">
        É o site de verdade, na resolução escolhida e reduzido para caber aqui. Role dentro da prévia para ver os destaques.
      </p>
    </div>
  )
}
