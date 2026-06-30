export default function Portfolio() {
  const projects = [
    {
      name: "Portfolio Landing",
      desc: "Meu portfólio pessoal e landing page profissional.",
      tech: "React / Tailwind CSS",
      url: "https://github.com/RAIONORIO/Portfolio_landing"
    },
    {
      name: "iNVOICE",
      desc: "Sistema para edição e aprovação de orçamentos.",
      tech: "TypeScript",
      url: "https://github.com/RAIONORIO/iNVOICE"
    },
    {
      name: "Hirui Livro Projeto",
      desc: "Projeto editorial editável do livro Hirui Naki Chisuji.",
      tech: "HTML / Python",
      url: "https://github.com/RAIONORIO/hirui-livro-projeto"
    },
    {
      name: "Rai Code",
      desc: "App desktop para auxiliar diretamente na pasta do código.",
      tech: "Tauri / React / Rust",
      url: "https://github.com/RAIONORIO/rai-code"
    },
    {
      name: "Hirui Frontend",
      desc: "Frontend do site oficial de Hirui Naki Chisuji.",
      tech: "HTML / CSS / JavaScript",
      url: "https://github.com/RAIONORIO/hirui-naki-chisuji-frontend"
    },
    {
      name: "Hirui Backend",
      desc: "Backend do site oficial de Hirui Naki Chisuji.",
      tech: "Python / FastAPI",
      url: "https://github.com/RAIONORIO/hirui-naki-chisuji-backend"
    },
    {
      name: "Jarvis Assistente Pessoal",
      desc: "Assistente pessoal desktop e Android com interface minimalista.",
      tech: "Tauri / React / Kotlin",
      url: "https://github.com/RAIONORIO/jarvis-assistente-pessoal"
    },
    {
      name: "Lacerda Academy",
      desc: "Plataforma EAD para Direito Imobiliário e Notarial.",
      tech: "React / TypeScript",
      url: "https://github.com/RAIONORIO/lacerda-academy-2"
    },
    {
      name: "Yggdra System",
      desc: "Sistema de configuração de soluções digitais.",
      tech: "JavaScript / Frontend",
      url: "https://github.com/RAIONORIO/yggdra-system-frontend"
    }
  ]

  return (
    <section className="min-h-screen bg-black text-white pt-28 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center md:text-left">
          Portfolio
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-card h-full block cursor-pointer transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="portfolio-card-inner h-full flex flex-col justify-between">
                <div>
                  <h2 className="title text-lg font-semibold">
                    {project.name}
                  </h2>

                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                <div className="mt-6">
                  <span className="text-xs text-blue-400 block">
                    {project.tech}
                  </span>

                  <span className="text-xs text-gray-500 mt-3 block">
                    Abrir repositório →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}