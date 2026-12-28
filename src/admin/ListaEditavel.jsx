import { useState } from 'react'
import { novaChave } from './usePagina'

function Acao({ icone, rotulo, perigo = false, ...props }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      title={rotulo}
      {...props}
      className={`flex h-7 w-7 items-center justify-center rounded-md text-xs transition disabled:pointer-events-none disabled:opacity-25 ${
        perigo ? 'text-gray-500 hover:bg-red-500/10 hover:text-red-400' : 'text-gray-500 hover:bg-white/5 hover:text-white'
      }`}
    >
      <i className={`fa-solid ${icone}`} aria-hidden="true" />
    </button>
  )
}

export default function ListaEditavel({
  nome,
  itens,
  onChange,
  criar,
  campos = {},
  rotuloAdicionar = 'Adicionar',
  vazio = 'Nenhum item.',
  max = 100,
  colunas = 1,
  children,
}) {
  const [arrastavel, setArrastavel] = useState(null)
  const [arrastando, setArrastando] = useState(null)
  const [recente, setRecente] = useState(null)

  function alterar(indice, mudanca) {
    onChange(itens.map((item, i) => (i === indice ? { ...item, ...mudanca } : item)))
  }

  function remover(indice) {
    onChange(itens.filter((_, i) => i !== indice))
  }

  function mover(de, para) {
    if (de === null || de === para || para < 0 || para >= itens.length) return
    const nova = [...itens]
    const [movido] = nova.splice(de, 1)
    nova.splice(para, 0, movido)
    onChange(nova)
  }

  function adicionar() {
    const chave = novaChave()
    setRecente(chave)
    onChange([...itens, { ...criar(), _k: chave }])
  }

  function encerrarArraste() {
    setArrastando(null)
    setArrastavel(null)
  }

  return (
    <div className="space-y-3">
      {itens.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-800 px-4 py-8 text-center text-sm text-gray-500">{vazio}</p>
      ) : (
        <ul className={`grid gap-3 ${colunas === 2 ? 'md:grid-cols-2' : ''}`}>
          {itens.map((item, i) => (
            <li
              key={item._k}
              draggable={arrastavel === i}
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = 'move'
                setArrastando(i)
              }}
              onDragEnd={encerrarArraste}
              onDragOver={(e) => arrastando !== null && e.preventDefault()}
              onDrop={(e) => {
                if (arrastando === null) return
                e.preventDefault()
                mover(arrastando, i)
                encerrarArraste()
              }}
              className={`flex gap-2 rounded-xl border bg-neutral-950/60 p-3 transition ${
                arrastando === i ? 'border-blue-500 opacity-40' : 'border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <div className="flex w-5 flex-shrink-0 flex-col items-center gap-1.5 pt-2.5">
                <span
                  onMouseDown={() => setArrastavel(i)}
                  onMouseUp={() => setArrastavel(null)}
                  title="Arraste para reordenar"
                  className="cursor-grab text-gray-600 transition hover:text-gray-300 active:cursor-grabbing"
                >
                  <i className="fa-solid fa-grip-vertical text-xs" aria-hidden="true" />
                </span>
                <span className="text-[10px] tabular-nums text-gray-600">{i + 1}</span>
              </div>
              <div className="min-w-0 flex-1">
                {children(item, i, {
                  alterar: (mudanca) => alterar(i, mudanca),
                  erro: (campo) => campos[`${nome}[${i}].${campo}`],
                  novo: item._k === recente,
                })}
              </div>
              <div className="flex flex-shrink-0 flex-col">
                <Acao icone="fa-chevron-up" rotulo="Mover para cima" disabled={i === 0} onClick={() => mover(i, i - 1)} />
                <Acao
                  icone="fa-chevron-down"
                  rotulo="Mover para baixo"
                  disabled={i === itens.length - 1}
                  onClick={() => mover(i, i + 1)}
                />
                <Acao icone="fa-trash-can" rotulo="Remover" perigo onClick={() => remover(i)} />
              </div>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={adicionar}
        disabled={itens.length >= max}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-800 py-2.5 text-sm font-medium text-gray-400 transition hover:border-blue-500/50 hover:bg-blue-500/5 hover:text-blue-300 disabled:pointer-events-none disabled:opacity-40"
      >
        <i className="fa-solid fa-plus text-xs" aria-hidden="true" />
        {rotuloAdicionar}
      </button>
    </div>
  )
}
