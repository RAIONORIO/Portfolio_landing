import { destinoInterno } from '../conteudo/links'

const ESTILOS = {
  principal:
    'bg-blue-500 text-white shadow-lg shadow-blue-500/25 hover:bg-blue-400 hover:shadow-blue-400/30',
  contorno: 'border border-gray-700 text-white hover:border-blue-400 hover:text-blue-300',
}

export default function BotaoLink({ link, variante = 'principal', icone, onInterno, children }) {
  const classe = `inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-base font-semibold transition ${ESTILOS[variante]}`
  const interno = destinoInterno(link)
  const conteudo = (
    <>
      {children}
      {icone && <i className={`fa-solid ${icone} text-sm`} aria-hidden="true"></i>}
    </>
  )

  if (interno) {
    return (
      <button type="button" className={classe} onClick={() => onInterno(interno)}>
        {conteudo}
      </button>
    )
  }

  const externo = link.trim().startsWith('https://')
  return (
    <a
      href={link.trim()}
      className={classe}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {conteudo}
    </a>
  )
}
