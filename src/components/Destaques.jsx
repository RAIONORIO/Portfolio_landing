import CardDestaque from './CardDestaque'
import Revelar from './Revelar'

export default function Destaques({ titulo, subtitulo, produtos, onAbrirProduto }) {
  if (produtos.length === 0) return null

  return (
    <section id="trabalhos" className="relative isolate scroll-mt-16 overflow-hidden bg-black py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[70%] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="largura-site">
        <Revelar className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-blue-500" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-blue-400">
              {String(produtos.length).padStart(2, '0')}
            </span>
          </div>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">{titulo}</h2>
          {subtitulo && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-400">{subtitulo}</p>}
        </Revelar>

        <div className="space-y-10 lg:space-y-14">
          {produtos.map((produto) => (
            <Revelar key={produto.id}>
              <CardDestaque produto={produto} onAbrir={onAbrirProduto} />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
