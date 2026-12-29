import { urlArquivo } from '../api/client'
import { useIdioma, useTextos } from '../conteudo/idioma'
import { formatarPreco } from '../conteudo/preco'
import { capaYoutube, extrairIdYoutube } from '../conteudo/youtube'

export default function CardProduto({ produto, onAbrir }) {
  const idioma = useIdioma()
  const textos = useTextos()
  const capa = urlArquivo(produto.capaUrl) || capaYoutube(extrairIdYoutube(produto.videoUrl))
  const preco = formatarPreco(produto.preco, produto.moeda, idioma)
  const abrir = () => onAbrir(produto.slug)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] transition duration-500 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10">
      <button
        type="button"
        onClick={abrir}
        aria-label={textos.abrir(produto.titulo)}
        className="relative block aspect-video overflow-hidden bg-[#111]"
      >
        {capa ? (
          <img
            src={capa}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-gray-800">
            <i className="fa-solid fa-cube text-4xl" aria-hidden="true"></i>
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="text-xl font-bold leading-snug tracking-tight sm:text-2xl">
          <button type="button" onClick={abrir} className="line-clamp-2 text-left transition hover:text-blue-300">
            {produto.titulo}
          </button>
        </h2>
        {produto.resumo && <p className="mt-2 text-sm leading-relaxed text-gray-400 line-clamp-3">{produto.resumo}</p>}

        {(preco || produto.compraUrl) && (
          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            {preco ? <p className="text-2xl font-extrabold tracking-tight text-white">{preco}</p> : <span />}
            {produto.compraUrl && (
              <a
                href={produto.compraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
              >
                {textos.comprar}
                <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
