import { useId } from 'react'

function Rotulo({ htmlFor, children, extra }) {
  if (!children) return null
  return (
    <div className="mb-1.5 flex items-baseline justify-between gap-3">
      <label htmlFor={htmlFor} className="text-sm font-medium text-gray-200">
        {children}
      </label>
      {extra}
    </div>
  )
}

function Rodape({ erro, dica }) {
  if (erro) return <p className="mt-1.5 text-xs text-red-400">{erro}</p>
  if (dica) return <p className="mt-1.5 text-xs text-gray-500">{dica}</p>
  return null
}

function moldura(erro) {
  return `rounded-lg border bg-neutral-950 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 ${
    erro ? 'border-red-500/70' : 'border-neutral-800 hover:border-neutral-700'
  }`
}

export function Campo({ rotulo, dica, erro, prefixo, id, ...props }) {
  const automatico = useId()
  const campoId = id || automatico
  return (
    <div>
      <Rotulo htmlFor={campoId}>{rotulo}</Rotulo>
      <div className={`flex items-center ${moldura(erro)}`}>
        {prefixo && <span className="select-none pl-3 text-sm text-gray-500">{prefixo}</span>}
        <input
          id={campoId}
          {...props}
          className={`w-full min-w-0 bg-transparent py-2.5 pr-3 text-sm text-white placeholder-gray-600 outline-none ${
            prefixo ? 'pl-0.5' : 'pl-3'
          }`}
        />
      </div>
      <Rodape erro={erro} dica={dica} />
    </div>
  )
}

export function Selecao({ rotulo, dica, erro, id, opcoes, ...props }) {
  const automatico = useId()
  const campoId = id || automatico
  return (
    <div>
      <Rotulo htmlFor={campoId}>{rotulo}</Rotulo>
      <div className={`relative ${moldura(erro)}`}>
        <select
          id={campoId}
          {...props}
          className="w-full appearance-none bg-transparent py-2.5 pl-3 pr-9 text-sm text-white outline-none [&>option]:bg-neutral-900"
        >
          {opcoes.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.rotulo}
            </option>
          ))}
        </select>
        <i
          className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-500"
          aria-hidden="true"
        />
      </div>
      <Rodape erro={erro} dica={dica} />
    </div>
  )
}

export function AreaTexto({ rotulo, dica, erro, rows = 4, id, value = '', maxLength, ...props }) {
  const automatico = useId()
  const campoId = id || automatico
  const contador = maxLength ? (
    <span className={`text-xs tabular-nums ${value.length > maxLength * 0.9 ? 'text-amber-400' : 'text-gray-600'}`}>
      {value.length}/{maxLength}
    </span>
  ) : null
  return (
    <div>
      <Rotulo htmlFor={campoId} extra={contador}>
        {rotulo}
      </Rotulo>
      <div className={moldura(erro)}>
        <textarea
          id={campoId}
          {...props}
          value={value}
          maxLength={maxLength}
          rows={rows}
          className="block w-full resize-y bg-transparent px-3 py-2.5 text-sm leading-relaxed text-white placeholder-gray-600 outline-none"
        />
      </div>
      <Rodape erro={erro} dica={dica} />
    </div>
  )
}

const VARIANTES = {
  primario: 'bg-blue-500 text-white shadow-lg shadow-blue-500/20 hover:bg-blue-400',
  secundario: 'border border-neutral-800 bg-neutral-900 text-gray-200 hover:border-neutral-700 hover:bg-neutral-800',
  fantasma: 'text-gray-400 hover:bg-white/5 hover:text-white',
  perigo: 'bg-red-600 text-white hover:bg-red-500',
  perigoSuave: 'border border-red-500/30 text-red-400 hover:bg-red-500/10',
}

const TAMANHOS = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
}

export function Botao({ variante = 'primario', tamanho = 'md', icone, className = '', type = 'button', children, ...props }) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex items-center justify-center rounded-lg font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${VARIANTES[variante]} ${TAMANHOS[tamanho]} ${className}`}
    >
      {icone && <i className={`fa-solid ${icone}`} aria-hidden="true" />}
      {children}
    </button>
  )
}

export function Alternador({ rotulo, descricao, checked, onChange }) {
  return (
    <label className="-mx-3 flex cursor-pointer select-none items-start justify-between gap-4 rounded-lg p-3 transition hover:bg-white/[0.03]">
      <span>
        <span className="block text-sm font-medium text-gray-200">{rotulo}</span>
        {descricao && <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">{descricao}</span>}
      </span>
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="relative mt-0.5 h-6 w-11 flex-shrink-0 rounded-full bg-neutral-700 transition peer-checked:bg-blue-500 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500/40 after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition after:content-[''] peer-checked:after:translate-x-5" />
    </label>
  )
}

export function Aviso({ tipo = 'erro', children }) {
  if (!children) return null
  const estilos = {
    erro: ['border-red-500/30 bg-red-500/10 text-red-300', 'fa-circle-exclamation'],
    ok: ['border-blue-500/30 bg-blue-500/10 text-blue-300', 'fa-circle-check'],
    info: ['border-neutral-800 bg-neutral-900 text-gray-400', 'fa-circle-info'],
  }
  const [cor, icone] = estilos[tipo]
  return (
    <div role={tipo === 'erro' ? 'alert' : 'status'} className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${cor}`}>
      <i className={`fa-solid ${icone} mt-0.5`} aria-hidden="true" />
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export function Cartao({ className = '', children }) {
  return <div className={`rounded-2xl border border-neutral-800 bg-[#0a0a0a] p-6 ${className}`}>{children}</div>
}

export function Secao({ titulo, descricao, acoes, className = '', children }) {
  return (
    <section className={`rounded-2xl border border-neutral-800 bg-[#0a0a0a] ${className}`}>
      {(titulo || acoes) && (
        <header className="flex items-start justify-between gap-4 border-b border-neutral-800/80 px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold text-white">{titulo}</h2>
            {descricao && <p className="mt-0.5 text-xs text-gray-500">{descricao}</p>}
          </div>
          {acoes}
        </header>
      )}
      <div className="space-y-5 p-6">{children}</div>
    </section>
  )
}

const TONS = {
  azul: 'bg-blue-500/15 text-blue-300 ring-blue-500/30',
  cinza: 'bg-neutral-800/80 text-gray-400 ring-neutral-700',
  ambar: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
}

export function Selo({ tom = 'cinza', icone, children }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${TONS[tom]}`}>
      {icone && <i className={`fa-solid ${icone} text-[9px]`} aria-hidden="true" />}
      {children}
    </span>
  )
}

export function Esqueleto({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-neutral-800/60 ${className}`} />
}

export function EstadoVazio({ icone, titulo, texto, children }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-800 px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-xl text-blue-400 ring-1 ring-blue-500/20">
        <i className={`fa-solid ${icone}`} aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-base font-semibold text-white">{titulo}</h3>
      {texto && <p className="mt-1.5 max-w-sm text-sm text-gray-500">{texto}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  )
}
