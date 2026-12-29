import { useState } from 'react'
import { urlArquivo } from '../api/client'
import { useIdioma, useTextos } from '../conteudo/idioma'
import { formatarPreco, resumoDe } from '../conteudo/preco'
import { extrairIdYoutube } from '../conteudo/youtube'
import VideoYoutube from './VideoYoutube'

export default function CardDestaque({ produto, onAbrir }) {
  const idioma = useIdioma()
  const textos = useTextos()
  const [tocando, setTocando] = useState(false)
  const videoId = extrairIdYoutube(produto.videoUrl)
  const imagem = produto.imagens?.length ? urlArquivo(produto.imagens[0].url) : null
  const preco = formatarPreco(produto.preco, produto.moeda, idioma)
  const resumo = resumoDe(produto)

  let midia
  if (videoId) {
    midia = <VideoYoutube id={videoId} titulo={produto.titulo} capa={imagem} tocando={tocando} onTocar={() => setTocando(true)} />
  } else if (imagem) {
    midia = (
      <img
        src={imagem}
        alt={produto.titulo}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
    )
  } else {
    midia = (
      <div className="flex h-full w-full items-center justify-center text-gray-800">
        <i className="fa-solid fa-cube text-4xl" aria-hidden="true"></i>
      </div>
    )
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] transition duration-500 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="relative aspect-video overflow-hidden bg-[#111]">{midia}</div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold leading-snug tracking-tight line-clamp-2 sm:text-2xl">{produto.titulo}</h3>
        {resumo && <p className="mt-2 text-sm leading-relaxed text-gray-400 line-clamp-3">{resumo}</p>}

        <div className="mt-auto pt-6">
          {preco && <p className="mb-4 text-2xl font-extrabold tracking-tight text-white">{preco}</p>}
          <div className="flex gap-2">
            {produto.compraUrl && (
              <a
                href={produto.compraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
              >
                {textos.comprar}
                <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
              </a>
            )}
            <button
              type="button"
              onClick={() => onAbrir(produto.slug)}
              className={`inline-flex items-center justify-center gap-2 rounded-lg border border-gray-700 px-4 py-3 font-semibold text-white transition hover:border-blue-400 hover:text-blue-300 ${
                produto.compraUrl ? '' : 'flex-1'
              }`}
            >
              {textos.verDetalhes}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
