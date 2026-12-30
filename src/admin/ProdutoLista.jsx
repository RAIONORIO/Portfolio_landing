import { useCallback, useEffect, useMemo, useState } from 'react'
import { api, urlArquivo } from '../api/client'
import BarraTopo from './BarraTopo'
import ConfirmDialog from './ConfirmDialog'
import { Aviso, Botao, EstadoVazio, Esqueleto, Selo } from './ui'
import { formatarPreco } from '../conteudo/preco'

const FILTROS = [
  { id: 'todos', rotulo: 'Todos', teste: () => true },
  { id: 'publicados', rotulo: 'Publicados', teste: (p) => p.publicado },
  { id: 'rascunhos', rotulo: 'Rascunhos', teste: (p) => !p.publicado },
  { id: 'destaques', rotulo: 'Destaques', teste: (p) => p.destaque },
]

function normalizar(texto) {
  return (texto || '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
}

function CartaoProduto({ produto, onEditar, onExcluir }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#0a0a0a] transition hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5">
      <button
        type="button"
        onClick={onEditar}
        className="relative block aspect-video w-full overflow-hidden bg-neutral-900"
        aria-label={`Editar ${produto.titulo}`}
      >
        {produto.capaUrl ? (
          <img
            src={urlArquivo(produto.capaUrl)}
            alt=""
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-neutral-700">
            <i className="fa-solid fa-image text-2xl" aria-hidden="true" />
            <span className="text-xs">Sem imagem</span>
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-1.5">
          {produto.publicado ? (
            <Selo tom="azul" icone="fa-circle">
              Publicado
            </Selo>
          ) : (
            <Selo tom="cinza">Rascunho</Selo>
          )}
          {produto.destaque && (
            <Selo tom="ambar" icone="fa-star">
              Destaque
            </Selo>
          )}
        </div>
      </button>
      <div className="flex flex-1 items-start justify-between gap-3 p-4">
        <button type="button" onClick={onEditar} className="min-w-0 text-left">
          <h3 className="truncate text-sm font-semibold text-white group-hover:text-blue-300">{produto.titulo}</h3>
          <p className="mt-0.5 truncate text-xs text-gray-500">/{produto.slug}</p>
          {formatarPreco(produto.preco, produto.moeda) && (
            <p className="mt-1.5 text-sm font-semibold text-blue-300">{formatarPreco(produto.preco, produto.moeda)}</p>
          )}
        </button>
        <div className="flex flex-shrink-0 gap-1">
          <button
            type="button"
            onClick={onEditar}
            aria-label="Editar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/5 hover:text-white"
          >
            <i className="fa-solid fa-pen text-xs" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onExcluir}
            aria-label="Excluir"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <i className="fa-solid fa-trash-can text-xs" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

function GradeCarregando() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#0a0a0a]">
          <Esqueleto className="aspect-video rounded-none" />
          <div className="space-y-2 p-4">
            <Esqueleto className="h-4 w-2/3" />
            <Esqueleto className="h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ProdutoLista({ onNovo, onEditar }) {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('todos')
  const [alvo, setAlvo] = useState(null)
  const [excluindo, setExcluindo] = useState(false)

  useEffect(() => {
    let ativo = true
    api('/api/admin/produtos')
      .then((dados) => ativo && setProdutos(dados))
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [])

  const contagens = useMemo(
    () => Object.fromEntries(FILTROS.map((f) => [f.id, produtos.filter(f.teste).length])),
    [produtos],
  )

  const visiveis = useMemo(() => {
    const termo = normalizar(busca.trim())
    const teste = FILTROS.find((f) => f.id === filtro).teste
    return produtos.filter(
      (p) => teste(p) && (!termo || normalizar(p.titulo).includes(termo) || normalizar(p.slug).includes(termo)),
    )
  }, [produtos, busca, filtro])

  const cancelar = useCallback(() => setAlvo(null), [])

  async function excluir() {
    setExcluindo(true)
    setErro('')
    try {
      await api(`/api/admin/produtos/${alvo.id}`, { metodo: 'DELETE' })
      setProdutos((lista) => lista.filter((p) => p.id !== alvo.id))
    } catch (e) {
      setErro(e.message)
    } finally {
      setExcluindo(false)
      setAlvo(null)
    }
  }

  function limparFiltros() {
    setBusca('')
    setFiltro('todos')
  }

  const resumo = carregando
    ? 'Carregando...'
    : `${produtos.length} ${produtos.length === 1 ? 'produto' : 'produtos'} · ${contagens.publicados} publicado${
        contagens.publicados === 1 ? '' : 's'
      }`

  return (
    <>
      <BarraTopo titulo="Produtos" trilha={resumo}>
        <Botao icone="fa-plus" onClick={onNovo}>
          <span className="hidden sm:inline">Novo produto</span>
          <span className="sm:hidden">Novo</span>
        </Botao>
      </BarraTopo>

      <div className="space-y-6 px-4 py-8 sm:px-6 lg:px-10">
        <Aviso>{erro}</Aviso>

        {!carregando && produtos.length > 0 && (
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <i
                className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por título ou slug"
                aria-label="Buscar produtos"
                className="h-10 w-full rounded-lg border border-neutral-800 bg-neutral-950 pl-9 pr-3 text-sm text-white placeholder-gray-600 outline-none transition hover:border-neutral-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div
              role="tablist"
              aria-label="Filtrar produtos"
              className="flex gap-1 overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-950 p-1"
            >
              {FILTROS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filtro === f.id}
                  onClick={() => setFiltro(f.id)}
                  className={`flex flex-shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    filtro === f.id ? 'bg-blue-500/15 text-blue-300' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {f.rotulo}
                  <span
                    className={`rounded px-1.5 text-[10px] tabular-nums ${
                      filtro === f.id ? 'bg-blue-500/20' : 'bg-neutral-800'
                    }`}
                  >
                    {contagens[f.id]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {carregando && <GradeCarregando />}

        {!carregando && produtos.length === 0 && !erro && (
          <EstadoVazio
            icone="fa-box-open"
            titulo="Nenhum produto ainda"
            texto="Crie o primeiro produto com imagens, vídeo e link de compra na Fab."
          >
            <Botao icone="fa-plus" onClick={onNovo}>
              Criar primeiro produto
            </Botao>
          </EstadoVazio>
        )}

        {!carregando && produtos.length > 0 && visiveis.length === 0 && (
          <EstadoVazio
            icone="fa-magnifying-glass"
            titulo="Nenhum produto encontrado"
            texto="Tente outro termo de busca ou outro filtro."
          >
            <Botao variante="secundario" onClick={limparFiltros}>
              Limpar filtros
            </Botao>
          </EstadoVazio>
        )}

        {!carregando && visiveis.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {visiveis.map((p) => (
              <CartaoProduto key={p.id} produto={p} onEditar={() => onEditar(p.id)} onExcluir={() => setAlvo(p)} />
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        aberto={alvo !== null}
        titulo="Excluir produto?"
        mensagem={alvo ? `"${alvo.titulo}" e todas as suas imagens serão excluídos. Essa ação não pode ser desfeita.` : ''}
        carregando={excluindo}
        onConfirmar={excluir}
        onCancelar={cancelar}
      />
    </>
  )
}
