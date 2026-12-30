import Socials from "./Socials"
import raiPadrao from "../assets/rai2.png"
import { urlArquivo } from "../api/client"
import { paragrafos } from "../conteudo/padrao"

export default function About({ about }) {
  const foto = urlArquivo(about.fotoUrl) || raiPadrao

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center pt-28 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">

        <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 relative flex-shrink-0">
          <img
            src={foto}
            alt="Raí Onorio"
            className="w-full h-full object-cover rounded-full shadow-xl"
          />
        </div>

        <div className="text-center md:text-left max-w-md md:max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            {about.titulo}
          </h1>

          <div className="text-gray-400 leading-relaxed space-y-4">
            {paragrafos(about.texto).map((texto, index) => (
              <p key={index} className="whitespace-pre-line">
                {texto}
              </p>
            ))}
          </div>

          {about.sociais.length > 0 && (
            <div className="mt-8 flex justify-center md:justify-start">
              <Socials sociais={about.sociais} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
