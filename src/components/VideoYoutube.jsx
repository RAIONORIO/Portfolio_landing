import { capaYoutube } from '../conteudo/youtube'

export default function VideoYoutube({ id, titulo, tocando, onTocar }) {
  if (tocando) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={`Vídeo de ${titulo}`}
        className="h-full w-full"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      onClick={onTocar}
      aria-label={`Reproduzir vídeo de ${titulo}`}
      className="group relative block h-full w-full"
    >
      <img src={capaYoutube(id)} alt="" loading="lazy" className="h-full w-full object-cover" />
      <span className="absolute inset-0 bg-black/35 transition group-hover:bg-black/15" />
      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg shadow-blue-500/40 transition group-hover:scale-110">
        <i className="fa-solid fa-play ml-1 text-xl" aria-hidden="true"></i>
      </span>
    </button>
  )
}
