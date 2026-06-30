export default function Resume() {
  const skills = [
    "React",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Python",
    "FastAPI",
    "Java",
    "Spring Boot",
    "APIs REST",
    "Banco de Dados",
    "Git e GitHub",
    "Tauri",
    "Rust",
    "Kotlin / Android",
    "VS Code",
    "PyCharm",
    "Android Studio",
    "Suporte Técnico",
    "Redes e Infraestrutura"
  ]

  const experiences = [
    {
      title: "Desenvolvedor Full Stack",
      desc: "Criação de sistemas web completos, unindo frontend, backend, APIs, autenticação, banco de dados e integração entre serviços."
    },
    {
      title: "Desenvolvimento Frontend",
      desc: "Construção de interfaces responsivas com React, JavaScript, TypeScript, HTML, CSS e Tailwind CSS, com foco em organização visual e experiência do usuário."
    },
    {
      title: "Desenvolvimento Backend",
      desc: "Criação de APIs, regras de negócio e estruturas de dados usando Python, FastAPI, Java e Spring Boot."
    },
    {
      title: "Aplicações Desktop e Mobile",
      desc: "Desenvolvimento de aplicações com Tauri, React, Rust e integração Android com Kotlin, incluindo comunicação entre interface, sistema e recursos nativos."
    },
    {
      title: "Suporte Técnico e Infraestrutura",
      desc: "Atuação com diagnóstico de computadores, redes, impressoras, projetores, cabeamento, HDMI, switches, sistemas e ambientes técnicos em operação."
    }
  ]

  const projects = [
    {
      name: "Portfolio Landing",
      desc: "Portfólio pessoal desenvolvido com React e Tailwind CSS."
    },
    {
      name: "iNVOICE",
      desc: "Sistema para edição, organização e aprovação de orçamentos."
    },
    {
      name: "Hirui Naki Chisuji",
      desc: "Site oficial com frontend, backend, sistema de capítulos, usuários, avatares e recompensas."
    },
    {
      name: "Rai Code",
      desc: "Aplicativo desktop para análise local de arquivos de código e apoio ao desenvolvimento."
    },
    {
      name: "Jarvis Assistente Pessoal",
      desc: "Assistente pessoal com interface desktop, integração Android, voz nativa e comandos locais."
    },
    {
      name: "Lacerda Academy",
      desc: "Plataforma EAD para conteúdos, aulas e organização de cursos."
    },
    {
      name: "Yggdra System",
      desc: "Sistema frontend para configuração de soluções digitais."
    }
  ]

  return (
    <section className="min-h-screen bg-black text-white pt-28 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center md:text-left">
          Resume
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold text-blue-400 mb-6">
              Skills
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="text-gray-400 text-base border border-gray-800 rounded-lg px-4 py-3 bg-[#080808]"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-blue-400 mb-6">
              Experiência
            </h2>

            <div className="space-y-8">
              {experiences.map((item, index) => (
                <div key={index}>
                  <h3 className="text-white text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-base mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold text-blue-400 mb-6">
            Projetos em Destaque
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="border border-gray-800 rounded-xl p-6 bg-[#080808]"
              >
                <h3 className="text-white text-lg font-semibold">
                  {project.name}
                </h3>

                <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                  {project.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}