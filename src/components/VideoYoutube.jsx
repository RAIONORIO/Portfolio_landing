import { useTextos } from '../conteudo/idioma'
import { capaYoutube } from '../conteudo/youtube'

export default function VideoYoutube({ id, titulo, tocando, onTocar, capa }) {
  const textos = useTextos()

  if (tocando) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={textos.videoDe(titulo)}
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
      aria-label={textos.reproduzirVideoDe(titulo)}
      className="group/video relative block h-full w-full"
    >
      <img src={capa || capaYoutube(id)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover/video:scale-105" />
      <span className="absolute inset-0 bg-black/30 transition group-hover/video:bg-black/10" />
      <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg shadow-blue-500/40 transition group-hover/video:scale-110">
        <i className="fa-solid fa-play ml-1 text-lg" aria-hidden="true"></i>
      </span>
    </button>
  )
}
