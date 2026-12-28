import raiPadrao from '../assets/rai.png'
import { urlArquivo } from '../api/client'

const TITULO =
  'text-4xl sm:text-5xl md:text-[2rem] lg:text-[2.75rem] xl:text-6xl font-bold leading-tight md:whitespace-nowrap'

export default function Hero({ setPage, home }) {
  const foto = urlArquivo(home.fotoUrl) || raiPadrao

  return (
    <section className="relative min-h-screen pt-28 bg-black text-white flex items-center justify-center overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black z-0" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-12 md:gap-8 max-w-7xl 2xl:max-w-[1440px] w-full px-6">

        <div className="flex justify-center order-1 md:order-2">
          <div
            className="glitch-img cursor-pointer"
            style={{ '--glitch-img': `url("${foto}")` }}
            onClick={() => setPage('about')}
          >
            <img
              src={foto}
              alt="Raí"
              className="w-56 sm:w-64 md:w-[220px] lg:w-[280px] xl:w-[360px] 2xl:w-[420px] object-cover shadow-2xl"
            />
          </div>
        </div>

        <div className="order-2 md:order-1 text-center md:text-left">
          <h1 className={TITULO}>
            {home.tituloEsquerdo}
          </h1>

          {home.textoEsquerdo && (
            <p className="mt-4 text-gray-400 leading-relaxed max-w-md mx-auto md:mx-0">
              {home.textoEsquerdo}
            </p>
          )}
        </div>

        <div className="order-3 text-center md:text-right">
          <h1 className={TITULO}>
            {home.tituloDireito}
          </h1>

          {home.textoDireito && (
            <p className="mt-4 text-gray-400 leading-relaxed max-w-md mx-auto md:mx-0">
              {home.textoDireito}
            </p>
          )}
        </div>

      </div>
    </section>
  )
}
