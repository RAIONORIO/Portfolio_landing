export default function Resume({ resume }) {
  return (
    <section className="min-h-screen bg-black text-white pt-28 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center md:text-left">
          {resume.titulo}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold text-blue-400 mb-6">
              {resume.tituloSkills}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {resume.skills.map((skill, index) => (
                <div
                  key={skill.id ?? index}
                  className="text-gray-400 text-base border border-gray-800 rounded-lg px-4 py-3 bg-[#080808]"
                >
                  {skill.nome}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-blue-400 mb-6">
              {resume.tituloExperiencias}
            </h2>

            <div className="space-y-8">
              {resume.experiencias.map((item, index) => (
                <div key={item.id ?? index}>
                  <h3 className="text-white text-lg font-semibold">
                    {item.titulo}
                  </h3>

                  {item.descricao && (
                    <p className="text-gray-400 text-base mt-2 leading-relaxed">
                      {item.descricao}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold text-blue-400 mb-6">
            {resume.tituloProjetos}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {resume.projetos.map((project, index) => (
              <div
                key={project.id ?? index}
                className="border border-gray-800 rounded-xl p-6 bg-[#080808]"
              >
                <h3 className="text-white text-lg font-semibold">
                  {project.nome}
                </h3>

                {project.descricao && (
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {project.descricao}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
