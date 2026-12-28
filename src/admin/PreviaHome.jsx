function Texto({ valor, reserva, className }) {
  if (valor && valor.trim()) return <p className={className}>{valor}</p>
  return <p className={`${className} italic opacity-40`}>{reserva}</p>
}

function Foto({ src, className, redonda = false }) {
  if (src) return <img src={src} alt="" className={`${className} object-cover`} />
  return (
    <div className={`${className} flex items-center justify-center bg-neutral-900 text-neutral-700`}>
      <i className={`fa-solid fa-user ${redonda ? 'text-lg' : 'text-3xl'}`} aria-hidden="true" />
    </div>
  )
}

export default function PreviaHome({ form, foto }) {
  const paragrafos = (form.sobre || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-black shadow-2xl shadow-blue-500/5">
      <div className="flex items-center gap-2 border-b border-neutral-800 bg-neutral-900/80 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
        </div>
        <div className="mx-auto truncate rounded-md bg-black/60 px-3 py-0.5 text-[10px] text-gray-500">
          Portfolio_landing / home
        </div>
      </div>

      <div className="flex items-center justify-between bg-white px-4 py-2 text-black">
        <span className="text-xs font-bold">RAÍ</span>
        <div className="flex gap-3 text-[9px] font-medium">
          <span>Home</span>
          <span>About</span>
          <span>Resume</span>
          <span>Portfolio</span>
        </div>
      </div>

      <div className="grid grid-cols-3 items-center gap-4 bg-gradient-to-r from-black via-black/80 to-black px-5 py-8 text-white">
        <div>
          <Texto valor={form.tituloEsquerdo} reserva="Título" className="text-lg font-bold leading-tight xl:text-xl" />
          <Texto
            valor={form.textoEsquerdo}
            reserva="Texto do lado esquerdo"
            className="mt-2 text-[10px] leading-relaxed text-gray-400"
          />
        </div>
        <div className="flex justify-center">
          <Foto src={foto} className="aspect-[3/4] w-full max-w-[140px] rounded-xl" />
        </div>
        <div className="text-right">
          <Texto valor={form.tituloDireito} reserva="Título" className="text-lg font-bold leading-tight xl:text-xl" />
          <Texto
            valor={form.textoDireito}
            reserva="Texto do lado direito"
            className="mt-2 text-[10px] leading-relaxed text-gray-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-5 border-t border-neutral-900 px-5 py-7 text-white">
        <Foto src={foto} redonda className="h-16 w-16 flex-shrink-0 rounded-full" />
        <div className="min-w-0">
          <p className="text-sm font-bold">Sobre mim</p>
          <div className="mt-2 space-y-1.5 text-[10px] leading-relaxed text-gray-400">
            {paragrafos.length > 0 ? (
              paragrafos.map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))
            ) : (
              <p className="italic opacity-40">Texto do “sobre”</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
