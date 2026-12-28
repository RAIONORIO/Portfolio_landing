import { useEffect, useState } from 'react'
import { buscarPublico, urlArquivo } from '../api/client'

export default function ProdutoPagina({ slug, rotuloVoltar, onVoltar }) {
  const [produto, setProduto] = useState(null)
  const [estado, setEstado] = useState('carregando')
  const [imagemAtual, setImagemAtual] = useState(0)

  useEffect(() => {
    const controle = new AbortController()
    buscarPublico(`/api/produtos/${encodeURIComponent(slug)}`, controle.signal)
      .then((dados) => {
        setProduto(dados)
        setImagemAtual(0)
        setEstado('ok')
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setEstado(e.status === 404 ? 'inexistente' : 'erro')
      })
    return () => controle.abort()
  }, [slug])

  const voltar = (
    <button
      type="button"
      onClick={onVoltar}
      className="text-sm text-gray-500 hover:text-blue-400 transition mb-8 inline-flex items-center gap-2"
    >
      ← {rotuloVoltar}
    </button>
  )

  if (estado === 'carregando') {
    return (
      <section className="min-h-screen bg-black text-white pt-28 px-4">
        <div className="max-w-6xl mx-auto animate-pulse">
          {voltar}
          <div className="h-12 w-2/3 rounded-lg bg-[#111] mb-10" />
          <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-12">
            <div className="aspect-video rounded-xl bg-[#111]" />
            <div className="space-y-3">
              <div className="h-4 rounded bg-[#111]" />
              <div className="h-4 w-5/6 rounded bg-[#111]" />
              <div className="h-4 w-4/6 rounded bg-[#111]" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (estado !== 'ok') {
    return (
      <section className="min-h-screen bg-black text-white pt-28 px-4">
        <div className="max-w-6xl mx-auto">
          {voltar}
          <h1 className="text-3xl sm:text-4xl font-bold">
            {estado === 'inexistente' ? 'Produto não encontrado' : 'Não foi possível carregar o produto'}
          </h1>
          <p className="text-gray-400 mt-4">
            {estado === 'inexistente'
              ? 'Ele pode ter sido removido ou ainda não foi publicado.'
              : 'Tente novamente em alguns instantes.'}
          </p>
        </div>
      </section>
    )
  }

  const imagens = produto.imagens || []
  const principal = imagens[imagemAtual] || imagens[0]

  return (
    <section className="min-h-screen bg-black text-white pt-28 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {voltar}

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10">
          {produto.titulo}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-12">
          <div className="space-y-6">
            {produto.videoEmbedUrl && (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-gray-800">
                <iframe
                  src={produto.videoEmbedUrl}
                  title={`Vídeo de ${produto.titulo}`}
                  className="w-full h-full"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            {principal && (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-gray-800 bg-[#080808]">
                <img src={urlArquivo(principal.url)} alt={produto.titulo} className="w-full h-full object-contain" />
              </div>
            )}

            {imagens.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {imagens.map((img, index) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setImagemAtual(index)}
                    aria-label={`Imagem ${index + 1}`}
                    className={`aspect-square overflow-hidden rounded-lg border transition ${
                      index === imagemAtual ? 'border-blue-400' : 'border-gray-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={urlArquivo(img.url)} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            {produto.descricao && (
              <p className="text-gray-400 leading-relaxed whitespace-pre-line">
                {produto.descricao}
              </p>
            )}

            {produto.compraUrl && (
              <a
                href={produto.compraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-400"
              >
                {produto.textoBotao || 'Comprar'}
                <i className="fa-solid fa-arrow-up-right-from-square text-sm"></i>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
