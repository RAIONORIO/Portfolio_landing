import { useAdmin } from './contexto'

function Status({ sujo, salvo }) {
  if (sujo) {
    return (
      <span className="flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 ring-1 ring-inset ring-amber-500/30">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
        <span className="hidden sm:inline">Alterações não salvas</span>
        <span className="sm:hidden">Não salvo</span>
      </span>
    )
  }
  if (salvo) {
    return (
      <span className="flex items-center gap-1.5 text-xs text-gray-500">
        <i className="fa-solid fa-check text-blue-400" aria-hidden="true" />
        <span className="hidden sm:inline">Tudo salvo</span>
      </span>
    )
  }
  return null
}

export default function BarraTopo({ titulo, trilha, sujo = false, salvo = false, children }) {
  const { abrirMenu } = useAdmin()
  return (
    <div className="sticky top-0 z-30 border-b border-neutral-800 bg-black/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={abrirMenu}
          aria-label="Abrir menu"
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-gray-400 hover:bg-white/5 hover:text-white lg:hidden"
        >
          <i className="fa-solid fa-bars" aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1">
          {trilha && <div className="hidden text-xs text-gray-500 sm:block">{trilha}</div>}
          <h1 className="truncate text-lg font-semibold text-white">{titulo}</h1>
        </div>
        <Status sujo={sujo} salvo={salvo} />
        <div className="flex flex-shrink-0 items-center gap-2">{children}</div>
      </div>
    </div>
  )
}
