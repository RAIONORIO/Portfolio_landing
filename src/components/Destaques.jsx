import CardDestaque from './CardDestaque'
import Revelar from './Revelar'

export default function Destaques({ titulo, subtitulo, produtos, onAbrirProduto }) {
  if (produtos.length === 0) return null

  return (
    <section id="trabalhos" className="relative scroll-mt-16 bg-black py-16 text-white lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      <div className="largura-site">
        <Revelar className="mb-10 lg:mb-14">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-blue-500" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-blue-400">
              {String(produtos.length).padStart(2, '0')}
            </span>
          </div>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">{titulo}</h2>
          {subtitulo && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-400">{subtitulo}</p>}
        </Revelar>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {produtos.map((produto, i) => (
            <Revelar key={produto.id} atraso={(i % 3) * 0.1} className="h-full">
              <CardDestaque produto={produto} onAbrir={onAbrirProduto} />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
