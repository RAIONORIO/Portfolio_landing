import { useCallback, useEffect, useRef, useState } from 'react'
import { api, urlArquivo } from '../api/client'
import { ACCEPT, MAX_IMAGENS, emLotes, validarArquivo } from './arquivos'
import ConfirmDialog from './ConfirmDialog'
import { Aviso, Botao, Secao } from './ui'

function BotaoIcone({ icone, rotulo, perigo = false, ...props }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      title={rotulo}
      {...props}
      className={`flex h-7 w-7 items-center justify-center rounded-md text-xs transition disabled:opacity-30 ${
        perigo ? 'text-gray-300 hover:bg-red-500/20 hover:text-red-300' : 'text-gray-300 hover:bg-white/10 hover:text-white'
      }`}
    >
      <i className={`fa-solid ${icone}`} aria-hidden="true" />
    </button>
  )
}

export default function ImagensProduto({ produtoId, imagens, onAtualizar }) {
  const [selecionadas, setSelecionadas] = useState([])
  const [enviando, setEnviando] = useState(false)
  const [progresso, setProgresso] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')
  const [arrastando, setArrastando] = useState(null)
  const [sobreZona, setSobreZona] = useState(false)
  const [alvo, setAlvo] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const previas = useRef([])

  const restantes = MAX_IMAGENS - imagens.length - selecionadas.length
  const travado = enviando || ocupado

  useEffect(() => {
    previas.current = selecionadas.map((s) => s.previa)
  }, [selecionadas])

  useEffect(() => () => previas.current.forEach((url) => URL.revokeObjectURL(url)), [])

  function descartar(lista) {
    lista.forEach((s) => URL.revokeObjectURL(s.previa))
  }

  function adicionar(arquivos) {
    setErro('')
    if (arquivos.length === 0) return
    const problemas = arquivos.map(validarArquivo).filter(Boolean)
    if (problemas.length > 0) {
      setErro(problemas.join(' · '))
      return
    }
    if (arquivos.length > restantes) {
      setErro(`Você pode adicionar mais ${Math.max(restantes, 0)} imagem(ns). O limite é ${MAX_IMAGENS} por produto.`)
      return
    }
    setSelecionadas((atual) => [
      ...atual,
      ...arquivos.map((arquivo) => ({ arquivo, previa: URL.createObjectURL(arquivo) })),
    ])
  }

  function escolher(e) {
    const arquivos = Array.from(e.target.files || [])
    e.target.value = ''
    adicionar(arquivos)
  }

  function soltarNaZona(e) {
    e.preventDefault()
    setSobreZona(false)
    if (travado || restantes <= 0) return
    adicionar(Array.from(e.dataTransfer.files || []))
  }

  function removerSelecionada(indice) {
    URL.revokeObjectURL(selecionadas[indice].previa)
    setSelecionadas((atual) => atual.filter((_, i) => i !== indice))
  }

  function limparSelecao() {
    descartar(selecionadas)
    setSelecionadas([])
  }

  async function enviar() {
    const lotes = emLotes(selecionadas.map((s) => s.arquivo))
    setEnviando(true)
    setErro('')
    let enviados = 0
    try {
      for (let i = 0; i < lotes.length; i++) {
        setProgresso(lotes.length > 1 ? `Enviando ${i + 1}/${lotes.length}...` : 'Enviando...')
        const corpo = new FormData()
        lotes[i].forEach((arquivo) => corpo.append('arquivos', arquivo))
        const dados = await api(`/api/admin/produtos/${produtoId}/imagens`, { metodo: 'POST', corpo })
        onAtualizar(dados)
        enviados += lotes[i].length
      }
      limparSelecao()
    } catch (err) {
      setErro(err.message)
      descartar(selecionadas.slice(0, enviados))
      setSelecionadas(selecionadas.slice(enviados))
    } finally {
      setEnviando(false)
      setProgresso('')
    }
  }

  async function mover(de, para) {
    if (de === null || de === para || para < 0 || para >= imagens.length) return
    const ids = imagens.map((i) => i.id)
    const [movido] = ids.splice(de, 1)
    ids.splice(para, 0, movido)
    setOcupado(true)
    setErro('')
    try {
      const dados = await api(`/api/admin/produtos/${produtoId}/imagens/ordem`, {
        metodo: 'PUT',
        corpo: { ids },
      })
      onAtualizar(dados)
    } catch (err) {
      setErro(err.message)
    } finally {
      setOcupado(false)
    }
  }

  const cancelar = useCallback(() => setAlvo(null), [])

  async function excluir() {
    setExcluindo(true)
    setErro('')
    try {
      const dados = await api(`/api/admin/produtos/${produtoId}/imagens/${alvo.id}`, { metodo: 'DELETE' })
      onAtualizar(dados)
    } catch (err) {
      setErro(err.message)
    } finally {
      setExcluindo(false)
      setAlvo(null)
    }
  }

  const ocupacao = Math.min(100, (imagens.length / MAX_IMAGENS) * 100)

  return (
    <Secao
      titulo="Imagens"
      descricao="Salvas na hora. A primeira é a capa."
      acoes={
        <span className="text-xs tabular-nums text-gray-500">
          {imagens.length}/{MAX_IMAGENS}
        </span>
      }
    >
      <div className="h-1 overflow-hidden rounded-full bg-neutral-800">
        <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${ocupacao}%` }} />
      </div>

      <Aviso>{erro}</Aviso>

      {imagens.length > 0 && (
        <ul className={`grid grid-cols-3 gap-3 transition ${ocupado ? 'pointer-events-none opacity-60' : ''}`}>
          {imagens.map((img, i) => (
            <li
              key={img.id}
              draggable={!travado}
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = 'move'
                setArrastando(i)
              }}
              onDragEnd={() => setArrastando(null)}
              onDragOver={(e) => arrastando !== null && e.preventDefault()}
              onDrop={(e) => {
                if (arrastando === null) return
                e.preventDefault()
                mover(arrastando, i)
                setArrastando(null)
              }}
              className={`group relative aspect-square overflow-hidden rounded-xl border bg-neutral-900 ${
                arrastando === i ? 'border-blue-500 opacity-40' : 'border-neutral-800'
              } ${travado ? '' : 'cursor-grab active:cursor-grabbing'} ${i === 0 ? 'ring-1 ring-blue-500/50' : ''}`}
            >
              <img src={urlArquivo(img.url)} alt={`Imagem ${i + 1}`} className="h-full w-full object-cover" draggable={false} />
              {i === 0 && (
                <span className="absolute left-1.5 top-1.5 rounded-md bg-blue-500 px-1.5 py-0.5 text-[10px] font-semibold text-white shadow">
                  Capa
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-1 pb-1 pt-5 opacity-100 transition lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
                <div className="flex">
                  <BotaoIcone icone="fa-chevron-left" rotulo="Mover para trás" disabled={travado || i === 0} onClick={() => mover(i, i - 1)} />
                  <BotaoIcone
                    icone="fa-chevron-right"
                    rotulo="Mover para frente"
                    disabled={travado || i === imagens.length - 1}
                    onClick={() => mover(i, i + 1)}
                  />
                </div>
                <BotaoIcone icone="fa-trash-can" rotulo="Excluir imagem" perigo disabled={travado} onClick={() => setAlvo(img)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      {selecionadas.length > 0 && (
        <div className="space-y-3 rounded-xl border border-blue-500/30 bg-blue-500/5 p-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-blue-300">
              {selecionadas.length} pronta{selecionadas.length === 1 ? '' : 's'} para enviar
            </p>
            <button
              type="button"
              onClick={limparSelecao}
              disabled={enviando}
              className="text-xs text-gray-400 hover:text-white disabled:opacity-40"
            >
              Limpar
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {selecionadas.map((s, i) => (
              <div key={s.previa} className="relative aspect-square overflow-hidden rounded-lg border border-neutral-800">
                <img src={s.previa} alt={s.arquivo.name} className="h-full w-full object-cover" />
                {!enviando && (
                  <button
                    type="button"
                    aria-label={`Remover ${s.arquivo.name}`}
                    onClick={() => removerSelecionada(i)}
                    className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/80 text-[10px] text-white hover:bg-red-600"
                  >
                    <i className="fa-solid fa-xmark" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <Botao icone="fa-cloud-arrow-up" onClick={enviar} disabled={enviando} className="w-full">
            {enviando ? progresso : `Enviar ${selecionadas.length} imagem${selecionadas.length === 1 ? '' : 'ns'}`}
          </Botao>
        </div>
      )}

      {restantes > 0 ? (
        <label
          onDragOver={(e) => {
            if (arrastando !== null) return
            e.preventDefault()
            setSobreZona(true)
          }}
          onDragLeave={() => setSobreZona(false)}
          onDrop={soltarNaZona}
          className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
            travado
              ? 'cursor-not-allowed border-neutral-800 opacity-50'
              : sobreZona
                ? 'cursor-copy border-blue-500 bg-blue-500/10'
                : 'cursor-pointer border-neutral-800 hover:border-blue-500/50 hover:bg-white/[0.02]'
          }`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
            <i className="fa-solid fa-cloud-arrow-up" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-gray-200">
            {imagens.length === 0 && selecionadas.length === 0 ? 'Adicione as primeiras imagens' : 'Adicionar mais imagens'}
          </span>
          <span className="text-xs text-gray-500">Arraste aqui ou clique · jpg, png ou webp até 10 MB</span>
          <input type="file" accept={ACCEPT} multiple className="hidden" disabled={travado} onChange={escolher} />
        </label>
      ) : (
        <p className="rounded-xl border border-neutral-800 px-4 py-3 text-center text-xs text-gray-500">
          Limite de {MAX_IMAGENS} imagens atingido.
        </p>
      )}

      {imagens.length > 1 && (
        <p className="text-xs text-gray-600">Arraste as imagens ou use as setas para mudar a ordem.</p>
      )}

      <ConfirmDialog
        aberto={alvo !== null}
        titulo="Excluir imagem?"
        mensagem="A imagem será excluída permanentemente do produto."
        carregando={excluindo}
        onConfirmar={excluir}
        onCancelar={cancelar}
      />
    </Secao>
  )
}
