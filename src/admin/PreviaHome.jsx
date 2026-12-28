function Texto({ valor, reserva, className }) {
  if (valor && valor.trim()) return <p className={className}>{valor}</p>
  return <p className={`${className} italic opacity-40`}>{reserva}</p>
}

export default function PreviaHome({ form, menu, foto }) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-black shadow-2xl shadow-blue-500/5">
      <div className="flex items-center gap-2 border-b border-neutral-800 bg-neutral-900/80 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
        </div>
        <div className="mx-auto truncate rounded-md bg-black/60 px-3 py-0.5 text-[10px] text-gray-500">Portfolio_landing / home</div>
      </div>

      <div className="flex items-center justify-between bg-white px-4 py-2 text-black">
        <span className="text-xs font-bold">{menu?.logo}</span>
        <div className="flex gap-3 text-[9px] font-medium">
          <span>{menu?.home}</span>
          <span>{menu?.about}</span>
          <span>{menu?.resume}</span>
          <span>{menu?.portfolio}</span>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 bg-gradient-to-r from-black via-black/80 to-black px-5 py-10 text-white">
        <div>
          <Texto valor={form.tituloEsquerdo} reserva="Título" className="whitespace-nowrap text-base font-bold leading-tight 2xl:text-lg" />
          <Texto valor={form.textoEsquerdo} reserva="" className="mt-2 text-[10px] leading-relaxed text-gray-400" />
        </div>
        <img src={foto} alt="" className="w-28 rounded-xl object-cover shadow-2xl 2xl:w-32" />
        <div className="text-right">
          <Texto valor={form.tituloDireito} reserva="Título" className="whitespace-nowrap text-base font-bold leading-tight 2xl:text-lg" />
          <Texto valor={form.textoDireito} reserva="" className="mt-2 text-[10px] leading-relaxed text-gray-400" />
        </div>
      </div>
    </div>
  )
}
