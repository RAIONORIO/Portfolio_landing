import raiPadrao from '../assets/rai.png'
import { urlArquivo } from '../api/client'
import BotaoLink from './BotaoLink'
import Revelar from './Revelar'

function atraso(segundos) {
  return { '--atraso': `${segundos}s` }
}

function Bloco({ titulo, texto, icone, numero, espera }) {
  return (
    <Revelar atraso={espera} className="h-full">
      <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.01] p-5 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-blue-500/50 lg:p-6">
        <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl transition duration-500 group-hover:bg-blue-500/25" />
        <div className="relative flex items-start gap-4 lg:gap-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30 lg:h-12 lg:w-12">
            <i className={`fa-solid ${icone}`} aria-hidden="true"></i>
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-bold leading-tight md:whitespace-nowrap xl:text-3xl">{titulo}</h2>
              <span className="hidden font-mono text-xs text-blue-400/60 sm:block">{numero}</span>
            </div>
            {texto && <p className="mt-2 text-sm leading-relaxed text-gray-400 lg:text-base">{texto}</p>}
          </div>
        </div>
      </div>
    </Revelar>
  )
}

export default function HomeVitrine({ home, onInterno, onAbrirAbout, children }) {
  const foto = urlArquivo(home.fotoUrl) || raiPadrao

  return (
    <>
      <section className="relative isolate overflow-hidden bg-black text-white">
        <div className="largura-site flex min-h-svh flex-col pt-16">
          <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:py-8">
            <div className="min-w-0">
              {home.chamada && (
                <p
                  className="entrar inline-flex items-center gap-2.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-blue-300 sm:text-xs"
                  style={atraso(0.05)}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
                  </span>
                  {home.chamada}
                </p>
              )}

              <h1
                className="entrar texto-destaque mt-6 -mb-[0.15em] pb-[0.15em] text-[clamp(2.5rem,min(5vw,9svh),7rem)] font-extrabold leading-[1.02] tracking-tight text-balance"
                style={atraso(0.15)}
              >
                {home.frase}
              </h1>

              {home.subtitulo && (
                <p
                  className="entrar mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg xl:text-xl"
                  style={atraso(0.28)}
                >
                  {home.subtitulo}
                </p>
              )}

              <div className="entrar mt-9 flex flex-col gap-4 sm:flex-row" style={atraso(0.4)}>
                <BotaoLink link={home.botaoPrincipalLink} icone="fa-arrow-down" onInterno={onInterno}>
                  {home.botaoPrincipalTexto}
                </BotaoLink>
                <BotaoLink link={home.botaoContatoLink} variante="contorno" onInterno={onInterno}>
                  {home.botaoContatoTexto}
                </BotaoLink>
              </div>
            </div>

            <div className="entrar-imagem flex min-w-0 justify-center lg:justify-end" style={atraso(0.25)}>
              <div className="relative max-w-full">
                <div className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-blue-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -inset-3 rounded-[1.6rem] border border-blue-400/20" />
                <div
                  className="glitch-img relative max-w-full cursor-pointer"
                  style={{ '--glitch-img': `url("${foto}")` }}
                  onClick={onAbrirAbout}
                >
                  <img
                    src={foto}
                    alt="Raí"
                    className="h-auto max-h-[62svh] w-auto max-w-full object-contain shadow-2xl shadow-blue-950/60 ring-1 ring-white/10 lg:max-h-[calc(100svh-10rem)]"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {children}

      <section className="bg-black pb-20 pt-4 text-white lg:pb-28">
        <div className="largura-site grid gap-4 md:grid-cols-2 lg:gap-6">
          <Bloco titulo={home.tituloEsquerdo} texto={home.textoEsquerdo} icone="fa-gamepad" numero="01" espera={0} />
          <Bloco titulo={home.tituloDireito} texto={home.textoDireito} icone="fa-cube" numero="02" espera={0.1} />
        </div>
      </section>
    </>
  )
}
