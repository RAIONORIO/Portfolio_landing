import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client'
import BarraTopo from './BarraTopo'
import ConfirmDialog from './ConfirmDialog'
import { useAlteracoesPendentes } from './contexto'
import ImagensProduto from './ImagensProduto'
import { DICA_INGLES } from './ingles'
import { Alternador, AreaTexto, Aviso, Botao, Campo, Esqueleto, Secao, Selecao, Selo } from './ui'
import { urlEmbed } from '../conteudo/youtube'
import { formatarPreco, lerPreco, MOEDAS, precoParaTexto } from '../conteudo/preco'

const VAZIO = {
  titulo: '',
  slug: '',
  descricao: '',
  resumo: '',
  preco: '',
  moeda: 'BRL',
  videoUrl: '',
  compraUrl: '',
  textoBotao: 'Comprar',
  destaque: false,
  publicado: false,
  tituloEn: '',
  resumoEn: '',
  descricaoEn: '',
}

function paraForm(p) {
  return {
    titulo: p.titulo ?? '',
    slug: p.slug ?? '',
    descricao: p.descricao ?? '',
    resumo: p.resumo ?? '',
    preco: precoParaTexto(p.preco),
    moeda: p.moeda || 'BRL',
    videoUrl: p.videoUrl ?? '',
    compraUrl: p.compraUrl ?? '',
    textoBotao: p.textoBotao ?? 'Comprar',
    destaque: Boolean(p.destaque),
    publicado: Boolean(p.publicado),
    tituloEn: p.tituloEn ?? '',
    resumoEn: p.resumoEn ?? '',
    descricaoEn: p.descricaoEn ?? '',
  }
}

function iguais(a, b) {
  return Object.keys(VAZIO).every((k) => a[k] === b[k])
}

function slugDe(texto) {
  return (texto || '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function Carregando() {
  return (
    <div className="grid gap-8 px-4 py-8 sm:px-6 lg:px-10 xl:grid-cols-[minmax(0,1fr)_440px]">
      <div className="space-y-6">
        <Esqueleto className="h-96 rounded-2xl" />
        <Esqueleto className="h-56 rounded-2xl" />
      </div>
      <div className="space-y-6">
        <Esqueleto className="h-44 rounded-2xl" />
        <Esqueleto className="h-72 rounded-2xl" />
      </div>
    </div>
  )
}

export default function ProdutoForm({ id, onVoltar, onCriado, onExcluido }) {
  const novo = id === null
  const [produto, setProduto] = useState(null)
  const [original, setOriginal] = useState(VAZIO)
  const [form, setForm] = useState(VAZIO)
  const [carregando, setCarregando] = useState(!novo)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [campos, setCampos] = useState({})
  const [confirmarExclusao, setConfirmarExclusao] = useState(false)
  const [excluindo, setExcluindo] = useState(false)

  const sujo = !iguais(form, original)
  useAlteracoesPendentes(sujo)

  useEffect(() => {
    if (novo) return
    let ativo = true
    api(`/api/admin/produtos/${id}`)
      .then((dados) => {
        if (!ativo) return
        const inicial = paraForm(dados)
        setProduto(dados)
        setOriginal(inicial)
        setForm(inicial)
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [id, novo])

  function alterar(campo) {
    return (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))
  }

  function alternar(campo) {
    return (valor) => setForm((f) => ({ ...f, [campo]: valor }))
  }

  async function salvar(e) {
    e.preventDefault()
    if (!sujo && !novo) return
    const preco = lerPreco(form.preco)
    if (!preco.valido) {
      setCampos({ preco: 'Use um número com até 2 casas decimais, ex.: 49,90' })
      return
    }
    setSalvando(true)
    setErro('')
    setCampos({})
    try {
      const dados = await api(novo ? '/api/admin/produtos' : `/api/admin/produtos/${id}`, {
        metodo: novo ? 'POST' : 'PUT',
        corpo: { ...form, preco: preco.valor },
      })
      if (novo) {
        onCriado(dados.id)
        return
      }
      const atualizado = paraForm(dados)
      setProduto(dados)
      setOriginal(atualizado)
      setForm(atualizado)
    } catch (err) {
      setErro(err.message)
      setCampos(err.campos || {})
    } finally {
      setSalvando(false)
    }
  }

  async function excluir() {
    setExcluindo(true)
    try {
      await api(`/api/admin/produtos/${id}`, { metodo: 'DELETE' })
      onExcluido()
    } catch (err) {
      setErro(err.message)
      setExcluindo(false)
      setConfirmarExclusao(false)
    }
  }

  const cancelarExclusao = useCallback(() => setConfirmarExclusao(false), [])

  const embed = urlEmbed(form.videoUrl)
  const videoInvalido = form.videoUrl.trim() !== '' && !embed
  const precoLido = lerPreco(form.preco)
  const precoExibido = precoLido.valido ? formatarPreco(precoLido.valor, form.moeda) : null
  const titulo = form.titulo.trim() || (novo ? 'Novo produto' : 'Produto sem título')

  const trilha = (
    <button type="button" onClick={onVoltar} className="inline-flex items-center gap-1.5 hover:text-blue-400">
      <i className="fa-solid fa-arrow-left text-[10px]" aria-hidden="true" />
      Produtos
    </button>
  )

  return (
    <>
      <BarraTopo titulo={titulo} trilha={trilha} sujo={sujo} salvo={!novo && !carregando}>
        <Botao variante="fantasma" icone="fa-arrow-left" onClick={onVoltar} className="sm:hidden" aria-label="Voltar" />
        {!novo && produto && (
          <Botao
            variante="perigoSuave"
            icone="fa-trash-can"
            onClick={() => setConfirmarExclusao(true)}
            disabled={salvando}
            className="hidden md:inline-flex"
          >
            Excluir
          </Botao>
        )}
        <Botao
          type="submit"
          form="produto-form"
          icone={novo ? 'fa-plus' : 'fa-floppy-disk'}
          disabled={salvando || carregando || (!novo && !sujo)}
        >
          {salvando ? 'Salvando...' : novo ? 'Criar' : 'Salvar'}
        </Botao>
      </BarraTopo>

      {carregando ? (
        <Carregando />
      ) : (
        <form
          id="produto-form"
          onSubmit={salvar}
          className="grid gap-8 px-4 py-8 sm:px-6 lg:px-10 xl:grid-cols-[minmax(0,1fr)_440px]"
        >
          <div className="min-w-0 space-y-6">
            <Aviso>{erro}</Aviso>

            <Secao titulo="Informações" descricao="Título, endereço e descrição do produto.">
              <Campo
                rotulo="Título"
                required
                maxLength={200}
                placeholder="Ex.: Kit Medieval"
                value={form.titulo}
                onChange={alterar('titulo')}
                erro={campos.titulo}
              />
              <Campo
                rotulo="Título (inglês)"
                maxLength={200}
                value={form.tituloEn}
                onChange={alterar('tituloEn')}
                erro={campos.tituloEn}
                dica={DICA_INGLES}
              />
              <Campo
                rotulo="Slug"
                prefixo="/produtos/"
                maxLength={200}
                placeholder={slugDe(form.titulo) || 'gerado-a-partir-do-titulo'}
                value={form.slug}
                onChange={alterar('slug')}
                erro={campos.slug}
                dica="Letras minúsculas, números e hífen. Se ficar vazio, é gerado a partir do título."
              />
              <AreaTexto
                rotulo="Descrição"
                rows={12}
                maxLength={20000}
                placeholder="Conte o que vem no pacote, formatos, compatibilidade..."
                value={form.descricao}
                onChange={alterar('descricao')}
                erro={campos.descricao}
              />
              <AreaTexto
                rotulo="Descrição (inglês)"
                rows={12}
                maxLength={20000}
                value={form.descricaoEn}
                onChange={alterar('descricaoEn')}
                erro={campos.descricaoEn}
                dica={DICA_INGLES}
              />
              <AreaTexto
                rotulo="Resumo curto"
                rows={2}
                maxLength={200}
                placeholder="Uma ou duas frases para o card de destaque."
                value={form.resumo}
                onChange={alterar('resumo')}
                erro={campos.resumo}
                dica="Aparece nos cards. Se ficar vazio, usa o começo da descrição."
              />
              <AreaTexto
                rotulo="Resumo curto (inglês)"
                rows={2}
                maxLength={200}
                value={form.resumoEn}
                onChange={alterar('resumoEn')}
                erro={campos.resumoEn}
                dica={DICA_INGLES}
              />
            </Secao>

            <Secao titulo="Compra" descricao="Preço e para onde o botão do produto leva.">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_180px]">
                <Campo
                  rotulo="Preço"
                  inputMode="decimal"
                  maxLength={12}
                  placeholder="Ex.: 49,90"
                  value={form.preco}
                  onChange={alterar('preco')}
                  erro={campos.preco || (precoLido.valido ? undefined : 'Use um número com até 2 casas decimais, ex.: 49,90')}
                  dica="Opcional. Use 0 para Grátis; vazio esconde o preço."
                />
                <Selecao rotulo="Moeda" opcoes={MOEDAS} value={form.moeda} onChange={alterar('moeda')} erro={campos.moeda} />
              </div>
              <Campo
                rotulo="Link de compra"
                type="url"
                maxLength={500}
                placeholder="https://www.fab.com/listings/..."
                value={form.compraUrl}
                onChange={alterar('compraUrl')}
                erro={campos.compraUrl}
                dica="Precisa começar com https://"
              />
              <div className="flex items-center gap-4 rounded-xl border border-dashed border-neutral-800 px-4 py-3">
                <span className="text-xs text-gray-500">Prévia</span>
                {precoExibido && <span className="text-lg font-bold text-white">{precoExibido}</span>}
                <span className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white">
                  Comprar
                  <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true" />
                </span>
              </div>
            </Secao>
          </div>

          <aside className="min-w-0 space-y-6">
            <Secao
              titulo="Publicação"
              acoes={form.publicado ? <Selo tom="azul">No ar</Selo> : <Selo tom="cinza">Rascunho</Selo>}
            >
              <div className="-my-2 divide-y divide-neutral-800/80">
                <Alternador
                  rotulo="Publicado"
                  descricao="Visível no site público."
                  checked={form.publicado}
                  onChange={alternar('publicado')}
                />
                <Alternador
                  rotulo="Destaque"
                  descricao="Aparece primeiro na lista e na seção de destaques."
                  checked={form.destaque}
                  onChange={alternar('destaque')}
                />
              </div>
            </Secao>

            <Secao titulo="Vídeo" descricao="Link do YouTube; toca na página do produto.">
              <Campo
                type="url"
                maxLength={500}
                placeholder="https://www.youtube.com/watch?v=..."
                value={form.videoUrl}
                onChange={alterar('videoUrl')}
                erro={campos.videoUrl || (videoInvalido ? 'Link do YouTube não reconhecido.' : undefined)}
              />
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
                {embed ? (
                  <iframe
                    src={embed}
                    title="Prévia do vídeo"
                    className="h-full w-full"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-neutral-700">
                    <i className="fa-brands fa-youtube text-3xl" aria-hidden="true" />
                    <span className="text-xs">A prévia aparece aqui</span>
                  </div>
                )}
              </div>
            </Secao>

            {novo || !produto ? (
              <Secao titulo="Imagens">
                <div className="flex flex-col items-center gap-2 py-6 text-center">
                  <i className="fa-solid fa-images text-2xl text-neutral-700" aria-hidden="true" />
                  <p className="text-sm text-gray-400">Crie o produto para enviar imagens.</p>
                  <p className="text-xs text-gray-600">As imagens precisam do produto salvo no servidor.</p>
                </div>
              </Secao>
            ) : (
              <ImagensProduto produtoId={produto.id} imagens={produto.imagens} onAtualizar={setProduto} />
            )}

            {!novo && produto && (
              <Botao
                variante="perigoSuave"
                icone="fa-trash-can"
                onClick={() => setConfirmarExclusao(true)}
                className="w-full md:hidden"
              >
                Excluir produto
              </Botao>
            )}
          </aside>
        </form>
      )}

      <ConfirmDialog
        aberto={confirmarExclusao}
        titulo="Excluir produto?"
        mensagem={`"${titulo}" e todas as suas imagens serão excluídos. Essa ação não pode ser desfeita.`}
        carregando={excluindo}
        onConfirmar={excluir}
        onCancelar={cancelarExclusao}
      />
    </>
  )
}
