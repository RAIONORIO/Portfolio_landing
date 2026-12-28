import Socials from "./Socials"
import rai from "../assets/rai2.png"

export default function About() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center pt-28 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* FOTO */}
        <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 relative flex-shrink-0">
          <img
            src={rai}
            alt="Raí Onorio"
            className="w-full h-full object-cover rounded-full shadow-xl"
          />
        </div>

        {/* TEXTO */}
        <div className="text-center md:text-left max-w-md md:max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Sobre mim
          </h1>

          <div className="text-gray-400 leading-relaxed space-y-4">
            <p>
              Raí Onorio. Game developer, 3D artist e creator.
            </p>

            <p>
              Crio jogos com Unreal Engine e produzo modelos 3D no Blender.
            </p>

            <p>
              Com base Full Stack, desenvolvo também o que sustenta o jogo: backend, banco de dados e autenticação.
            </p>
          </div>

          {/* ÍCONES */}
          <div className="mt-8 flex justify-center md:justify-start">
            <Socials />
          </div>
        </div>
      </div>
    </section>
  )
}