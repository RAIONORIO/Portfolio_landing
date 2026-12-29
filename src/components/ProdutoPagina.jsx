import { useEffect, useState } from 'react'
import { buscarPublico, urlArquivo } from '../api/client'
import { capaYoutube, extrairIdYoutube } from '../conteudo/youtube'
import { useIdioma, useTextos } from '../conteudo/idioma'
import { formatarPreco } from '../conteudo/preco'
import { traduzirProduto } from '../conteudo/traducao'
import VideoYoutube from './VideoYoutube'

function itensDaGaleria(produto) {
  const itens = []
  const idVideo = extrairIdYoutube(produto.videoUrl) || extrairIdYoutube(produto.videoEmbedUrl)
  if (idVideo) itens.push({ chave: `video-${idVideo}`, tipo: 'video', id: idVideo })
  for (const img of produto.imagens || []) {
    itens.push({ chave: `img-${img.id}`, tipo: 'imagem', url: urlArquivo(img.url) })
  }
  return itens
}

export default function ProdutoPagina({ slug, rotuloVoltar, onVoltar }) {
  const idioma = useIdioma()
  const textos = useTextos()
  const [produto, setProduto] = useState(null)
  const [estado, setEstado] = useState('carregando')
  const [atual, setAtual] = useState(0)
  const [tocando, setTocando] = useState(false)

  useEffect(() => {
    const controle = new AbortController()
    buscarPublico(`/api/produtos/${encodeURIComponent(slug)}`, controle.signal)
      .then((dados) => {
        setProduto(traduzirProduto(dados, idioma))
        setAtual(0)
        setTocando(false)
        setEstado('ok')
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setEstado(e.status === 404 ? 'inexistente' : 'erro')
      })
    return () => controle.abort()
  }, [slug, idioma])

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
      <section className="min-h-screen bg-black text-white pt-28 pb-20">
        <div className="largura-site animate-pulse">
          {voltar}
          <div className="h-12 w-2/3 rounded-lg bg-[#111] mb-10" />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] xl:gap-14">
            <div className="aspect-video rounded-xl bg-[#111]" />
            <div className="space-y-4">
              <div className="h-10 w-1/3 rounded bg-[#111]" />
              <div className="h-12 w-1/2 rounded-lg bg-[#111]" />
              <div className="h-4 rounded bg-[#111]" />
              <div className="h-4 w-5/6 rounded bg-[#111]" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (estado !== 'ok') {
    return (
      <section className="min-h-screen bg-black text-white pt-28 pb-20">
        <div className="largura-site">
          {voltar}
          <h1 className="text-3xl sm:text-4xl font-bold">
            {estado === 'inexistente' ? textos.produtoInexistente : textos.produtoErro}
          </h1>
          <p className="text-gray-400 mt-4">
            {estado === 'inexistente'
              ? textos.produtoInexistenteDetalhe
              : textos.produtoErroDetalhe}
          </p>
        </div>
      </section>
    )
  }

  const itens = itensDaGaleria(produto)
  const item = itens[atual] || itens[0]
  const primeiraImagem = itens.find((i) => i.tipo === 'imagem')?.url
  const preco = formatarPreco(produto.preco, produto.moeda, idioma)

  const selecionar = (index) => {
    setAtual(index)
    setTocando(itens[index].tipo === 'video')
  }

  return (
    <section className="min-h-screen bg-black text-white pt-28 pb-20">
      <div className="largura-site">
        {voltar}

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 lg:mb-10">
          {produto.titulo}
        </h1>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] xl:gap-14">
          <div className="min-w-0">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-gray-800 bg-[#080808] shadow-2xl shadow-blue-950/40">
              {!item && (
                <div className="flex h-full w-full items-center justify-center text-gray-700">
                  <i className="fa-solid fa-cube text-5xl" aria-hidden="true"></i>
                </div>
              )}
              {item?.tipo === 'video' && (
                <VideoYoutube
                  key={item.chave}
                  id={item.id}
                  titulo={produto.titulo}
                  tocando={tocando}
                  onTocar={() => setTocando(true)}
                  capa={primeiraImagem}
                />
              )}
              {item?.tipo === 'imagem' && (
                <img src={item.url} alt={produto.titulo} className="h-full w-full object-contain" />
              )}
            </div>

            {itens.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-6 sm:overflow-visible sm:pb-0 xl:grid-cols-8">
                {itens.map((it, index) => (
                  <button
                    key={it.chave}
                    type="button"
                    onClick={() => selecionar(index)}
                    aria-label={it.tipo === 'video' ? textos.reproduzirVideo : textos.imagem(index + 1)}
                    aria-current={index === atual}
                    className={`relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border-2 transition sm:w-auto ${
                      index === atual ? 'border-blue-400' : 'border-gray-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={it.tipo === 'video' ? capaYoutube(it.id) : it.url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {it.tipo === 'video' && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-white">
                          <i className="fa-solid fa-play ml-0.5 text-[10px]" aria-hidden="true"></i>
                        </span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {(preco || produto.compraUrl || produto.descricao) && (
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-gray-800 bg-[#0a0a0a] p-6 sm:p-8">
              {preco && (
                <p className="text-3xl font-bold text-blue-400 sm:text-4xl">{preco}</p>
              )}

              {produto.compraUrl && (
                <a
                  href={produto.compraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${preco ? 'mt-6' : ''} flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-500/30`}
                >
                  {textos.comprar}
                  <i className="fa-solid fa-arrow-up-right-from-square text-sm"></i>
                </a>
              )}

              {produto.descricao && (
                <p
                  className={`${preco || produto.compraUrl ? 'mt-8 border-t border-gray-800 pt-8' : ''} text-gray-400 leading-relaxed whitespace-pre-line`}
                >
                  {produto.descricao}
                </p>
              )}
            </div>
          </aside>
          )}
        </div>
      </div>
    </section>
  )
}
