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
            alt="Raí Onório"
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
              Sou desenvolvedor Full Stack e suporte técnico, com experiência prática na criação de aplicações web, APIs, sistemas internos, automações e ferramentas próprias.
            </p>

            <p>
              Trabalho com React, JavaScript, TypeScript, Python, FastAPI, Java, Spring Boot, Git, GitHub, Tauri e integração Android, desenvolvendo soluções completas do frontend ao backend.
            </p>

            <p>
              Tenho foco em transformar problemas reais em sistemas funcionais, organizados e escaláveis, com atenção à interface, arquitetura, banco de dados, autenticação, performance e experiência do usuário.
            </p>

            <p>
              Também atuo com diagnóstico técnico de computadores, redes, impressoras, projetores, cabeamento, HDMI, switches e infraestrutura, unindo conhecimento de software, hardware e operação no ambiente real.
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