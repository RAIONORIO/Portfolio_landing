import { useState } from 'react'
import { urlArquivo } from '../api/client'
import { capaYoutube, extrairIdYoutube } from '../conteudo/youtube'
import VideoYoutube from './VideoYoutube'

function Miniatura({ ativa, rotulo, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={rotulo}
      className={`relative aspect-video overflow-hidden rounded-md border transition ${
        ativa ? 'border-blue-400' : 'border-gray-800 opacity-60 hover:opacity-100'
      }`}
    >
      {children}
    </button>
  )
}

export default function CardDestaque({ produto, onAbrir }) {
  const videoId = extrairIdYoutube(produto.videoUrl)
  const imagens = produto.imagens || []
  const [ativo, setAtivo] = useState(imagens.length > 0 ? 0 : videoId ? 'video' : null)
  const [tocando, setTocando] = useState(false)

  const miniaturas = (videoId ? 1 : 0) + imagens.length

  function mostrar(item) {
    setAtivo(item)
    setTocando(false)
  }

  function assistir() {
    setAtivo('video')
    setTocando(true)
  }

  let midia
  if (ativo === 'video' && videoId) {
    midia = <VideoYoutube id={videoId} titulo={produto.titulo} tocando={tocando} onTocar={() => setTocando(true)} />
  } else if (typeof ativo === 'number' && imagens[ativo]) {
    midia = (
      <div className="relative h-full w-full">
        <img src={urlArquivo(imagens[ativo].url)} alt={produto.titulo} loading="lazy" className="h-full w-full object-cover" />
        {videoId && (
          <button
            type="button"
            onClick={assistir}
            className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-blue-500"
          >
            <i className="fa-solid fa-play text-xs" aria-hidden="true"></i>
            Assistir vídeo
          </button>
        )}
      </div>
    )
  } else {
    midia = (
      <div className="flex h-full w-full items-center justify-center text-gray-800">
        <i className="fa-solid fa-cube text-4xl" aria-hidden="true"></i>
      </div>
    )
  }

  return (
    <article className="grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent shadow-2xl shadow-black transition duration-500 hover:border-blue-500/40 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="p-3 sm:p-4">
        <div className="aspect-video overflow-hidden rounded-xl bg-[#111]">{midia}</div>

        {miniaturas > 1 && (
          <div className="mt-3 grid grid-cols-4 sm:grid-cols-6 gap-2">
            {videoId && (
              <Miniatura ativa={ativo === 'video'} rotulo="Vídeo" onClick={() => mostrar('video')}>
                <img src={capaYoutube(videoId)} alt="" loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
                  <i className="fa-solid fa-play text-xs" aria-hidden="true"></i>
                </span>
              </Miniatura>
            )}
            {imagens.slice(0, videoId ? 5 : 6).map((img, i) => (
              <Miniatura key={img.id} ativa={ativo === i} rotulo={`Imagem ${i + 1}`} onClick={() => mostrar(i)}>
                <img src={urlArquivo(img.url)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </Miniatura>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center px-6 pb-8 sm:px-8 lg:py-8 lg:pl-4">
        <h3 className="text-2xl sm:text-3xl xl:text-4xl font-bold leading-tight tracking-tight">
          {produto.titulo}
        </h3>

        {produto.descricao && (
          <p className="mt-4 text-gray-400 leading-relaxed line-clamp-5 whitespace-pre-line">
            {produto.descricao}
          </p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          {produto.compraUrl && (
            <a
              href={produto.compraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
            >
              {produto.textoBotao || 'Comprar'}
              <i className="fa-solid fa-arrow-up-right-from-square text-sm" aria-hidden="true"></i>
            </a>
          )}
          <button
            type="button"
            onClick={() => onAbrir(produto.slug)}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-700 px-6 py-3 font-semibold text-white transition hover:border-blue-400 hover:text-blue-300"
          >
            Ver detalhes
          </button>
        </div>
      </div>
    </article>
  )
}
