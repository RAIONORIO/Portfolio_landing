import { useEffect, useState } from 'react'
import { api, buscarPublico, urlArquivo } from '../api/client'
import { PADRAO } from '../conteudo/padrao'
import { capaYoutube, extrairIdYoutube } from '../conteudo/youtube'
import { formatarPreco } from '../conteudo/preco'
import CampoFoto from './CampoFoto'
import EditorPagina from './EditorPagina'
import { DICA_INGLES } from './ingles'
import PreviaHome from './PreviaHome'
import { AreaTexto, Aviso, Botao, Campo, Secao, Selo } from './ui'
import { useFotoPendente } from './useFotoPendente'
import { usePagina } from './usePagina'

const CAMPOS = [
  'chamada',
  'frase',
  'subtitulo',
  'botaoPrincipalTexto',
  'botaoPrincipalLink',
  'botaoContatoTexto',
  'botaoContatoLink',
  'tituloEsquerdo',
  'textoEsquerdo',
  'tituloDireito',
  'textoDireito',
  'destaquesTitulo',
  'destaquesSubtitulo',
  'chamadaEn',
  'fraseEn',
  'subtituloEn',
  'textoEsquerdoEn',
  'textoDireitoEn',
  'destaquesSubtituloEn',
]

function paraForm(d) {
  return Object.fromEntries(CAMPOS.map((c) => [c, d.home?.[c] ?? '']))
}

function ListaDestaques({ destaques, carregando, onIrProdutos }) {
  if (carregando) return <p className="text-sm text-gray-500">Carregando destaques...</p>
  if (destaques.length === 0) {
    return (
      <Aviso tipo="info">
        Nenhum produto publicado está marcado como destaque, então a seção fica oculta no site.{' '}
        <button type="button" onClick={onIrProdutos} className="font-medium text-blue-400 hover:text-blue-300">
          Marcar em Produtos →
        </button>
      </Aviso>
    )
  }
  return (
    <div className="space-y-3">
      <ul className="divide-y divide-neutral-800/80 rounded-xl border border-neutral-800">
        {destaques.map((p) => {
          const videoId = extrairIdYoutube(p.videoUrl)
          const capa = p.imagens?.length ? urlArquivo(p.imagens[0].url) : capaYoutube(videoId)
          return (
            <li key={p.id} className="flex items-center gap-3 px-3 py-2.5">
              <div className="h-10 w-16 flex-shrink-0 overflow-hidden rounded-md bg-neutral-900">
                {capa ? (
                  <img src={capa} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-neutral-700">
                    <i className="fa-solid fa-cube" aria-hidden="true" />
                  </div>
                )}
              </div>
              <span className="min-w-0 flex-1 truncate text-sm text-gray-200">{p.titulo}</span>
              <div className="flex flex-shrink-0 gap-1.5">
                {videoId && <Selo tom="azul" icone="fa-play">Vídeo</Selo>}
                {formatarPreco(p.preco, p.moeda) && <Selo tom="azul">{formatarPreco(p.preco, p.moeda)}</Selo>}
                {p.compraUrl && <Selo tom="cinza">Compra</Selo>}
              </div>
            </li>
          )
        })}
      </ul>
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-gray-500">Até 6 produtos publicados com destaque, dos mais recentes aos mais antigos. Ficam entre o topo e os blocos.</p>
        <Botao variante="secundario" tamanho="sm" onClick={onIrProdutos}>
          Gerenciar
        </Botao>
      </div>
    </div>
  )
}

export default function HomeEditor({ onIrProdutos }) {
  const pagina = usePagina(paraForm)
  const foto = useFotoPendente()
  const [destaques, setDestaques] = useState([])
  const [carregandoDestaques, setCarregandoDestaques] = useState(true)

  useEffect(() => {
    const controle = new AbortController()
    buscarPublico('/api/destaques', controle.signal)
      .then((dados) => Array.isArray(dados) && setDestaques(dados))
      .catch(() => {})
      .finally(() => setCarregandoDestaques(false))
    return () => controle.abort()
  }, [])

  const fotoSalva = urlArquivo(pagina.dados?.home?.fotoUrl)
  const exibida = foto.foto?.previa || fotoSalva

  function salvar() {
    pagina.salvar(async (form, { dados, mudou }) => {
      let home = dados.home
      if (foto.foto) {
        try {
          home = await api('/api/admin/home/foto', { metodo: 'POST', corpo: foto.corpo() })
        } catch (e) {
          foto.setErro(e.message)
          throw e
        }
        foto.limpar()
      }
      if (mudou) {
        home = await api('/api/admin/home', { metodo: 'PUT', corpo: form })
      }
      return { ...dados, home }
    })
  }

  function descartar() {
    pagina.descartar()
    foto.limpar()
  }

  const c = pagina.campos

  return (
    <EditorPagina
      id="home"
      titulo="Home"
      pagina={pagina}
      sujoExtra={foto.foto !== null}
      onSalvar={salvar}
      onDescartar={descartar}
      lateral={(form) => (
        <PreviaHome
          home={{ ...form, fotoUrl: foto.foto?.previa || pagina.dados.home?.fotoUrl || null }}
          destaques={destaques}
        />
      )}
    >
      {(form) => (
        <>
          <Secao titulo="Chamada" descricao="O topo da Home: a primeira coisa que o visitante lê.">
            <Campo
              rotulo="Linha acima da frase"
              maxLength={80}
              placeholder="Ex.: Game dev · 3D artist"
              value={form.chamada}
              onChange={pagina.alterar('chamada')}
              erro={c.chamada}
              dica="Opcional. Aparece em azul, em letras pequenas."
            />
            <Campo
              rotulo="Linha acima da frase (inglês)"
              maxLength={80}
              value={form.chamadaEn}
              onChange={pagina.alterar('chamadaEn')}
              erro={pagina.campos.chamadaEn}
              dica={DICA_INGLES}
            />
            <AreaTexto
              rotulo="Frase principal"
              rows={2}
              maxLength={160}
              required
              value={form.frase}
              onChange={pagina.alterar('frase')}
              erro={c.frase}
            />
            <AreaTexto
              rotulo="Frase principal (inglês)"
              rows={2}
              maxLength={160}
              value={form.fraseEn}
              onChange={pagina.alterar('fraseEn')}
              erro={pagina.campos.fraseEn}
              dica={DICA_INGLES}
            />
            <AreaTexto
              rotulo="Subtítulo"
              rows={2}
              maxLength={300}
              value={form.subtitulo}
              onChange={pagina.alterar('subtitulo')}
              erro={c.subtitulo}
              dica="Opcional."
            />
            <AreaTexto
              rotulo="Subtítulo (inglês)"
              rows={2}
              maxLength={300}
              value={form.subtituloEn}
              onChange={pagina.alterar('subtituloEn')}
              erro={pagina.campos.subtituloEn}
              dica={DICA_INGLES}
            />
          </Secao>

          <Secao titulo="Imagem principal" descricao="Fica ao lado da frase no computador e abaixo dos botões no celular.">
            <CampoFoto
              exibida={exibida}
              pendente={foto.foto}
              onEscolher={foto.escolher}
              onLimpar={foto.limpar}
              erro={foto.erro}
              desabilitado={pagina.salvando}
            />
          </Secao>

          <Secao titulo="Blocos" descricao="Textos dos dois cards abaixo do topo.">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">{PADRAO.home.tituloEsquerdo}</p>
                <AreaTexto
                  rotulo="Texto"
                  rows={4}
                  maxLength={5000}
                  value={form.textoEsquerdo}
                  onChange={pagina.alterar('textoEsquerdo')}
                  erro={c.textoEsquerdo}
                />
                <AreaTexto
                  rotulo="Texto (inglês)"
                  rows={4}
                  maxLength={5000}
                  value={form.textoEsquerdoEn}
                  onChange={pagina.alterar('textoEsquerdoEn')}
                  erro={pagina.campos.textoEsquerdoEn}
                  dica={DICA_INGLES}
                />
              </div>
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">{PADRAO.home.tituloDireito}</p>
                <AreaTexto
                  rotulo="Texto"
                  rows={4}
                  maxLength={5000}
                  value={form.textoDireito}
                  onChange={pagina.alterar('textoDireito')}
                  erro={c.textoDireito}
                />
                <AreaTexto
                  rotulo="Texto (inglês)"
                  rows={4}
                  maxLength={5000}
                  value={form.textoDireitoEn}
                  onChange={pagina.alterar('textoDireitoEn')}
                  erro={pagina.campos.textoDireitoEn}
                  dica={DICA_INGLES}
                />
              </div>
            </div>
          </Secao>

          <Secao titulo={PADRAO.home.destaquesTitulo} descricao="Produtos publicados e marcados como destaque, com imagem, vídeo e botão de compra.">
            <Campo
              rotulo="Subtítulo"
              maxLength={300}
              value={form.destaquesSubtitulo}
              onChange={pagina.alterar('destaquesSubtitulo')}
              erro={c.destaquesSubtitulo}
              dica="Opcional."
            />
            <Campo
              rotulo="Subtítulo (inglês)"
              maxLength={300}
              value={form.destaquesSubtituloEn}
              onChange={pagina.alterar('destaquesSubtituloEn')}
              erro={pagina.campos.destaquesSubtituloEn}
              dica={DICA_INGLES}
            />
            <ListaDestaques destaques={destaques} carregando={carregandoDestaques} onIrProdutos={onIrProdutos} />
          </Secao>
        </>
      )}
    </EditorPagina>
  )
}
