import { useEffect } from 'react'
import { Botao } from './ui'

export default function ConfirmDialog({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Excluir',
  textoCarregando = 'Excluindo...',
  icone = 'fa-trash-can',
  carregando = false,
  onConfirmar,
  onCancelar,
}) {
  useEffect(() => {
    if (!aberto) return
    const tecla = (e) => {
      if (e.key === 'Escape' && !carregando) onCancelar()
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [aberto, carregando, onCancelar])

  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
      onClick={() => !carregando && onCancelar()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-titulo"
        className="w-full max-w-md rounded-2xl border border-neutral-800 bg-[#0a0a0a] p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-4">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
            <i className={`fa-solid ${icone}`} aria-hidden="true" />
          </div>
          <div>
            <h2 id="confirm-titulo" className="text-base font-semibold">
              {titulo}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">{mensagem}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Botao variante="secundario" onClick={onCancelar} disabled={carregando}>
            Cancelar
          </Botao>
          <Botao variante="perigo" onClick={onConfirmar} disabled={carregando} autoFocus>
            {carregando ? textoCarregando : textoConfirmar}
          </Botao>
        </div>
      </div>
    </div>
  )
}
