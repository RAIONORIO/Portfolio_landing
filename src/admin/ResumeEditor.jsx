import { api } from '../api/client'
import { PADRAO } from '../conteudo/padrao'
import EditorPagina from './EditorPagina'
import ListaEditavel from './ListaEditavel'
import { AreaTexto, Campo, Secao } from './ui'
import { comChaves, semChaves, usePagina } from './usePagina'

function paraForm(d) {
  const r = d.resume
  return {
    titulo: r.titulo ?? '',
    tituloSkills: r.tituloSkills ?? '',
    tituloExperiencias: r.tituloExperiencias ?? '',
    tituloProjetos: r.tituloProjetos ?? '',
    skills: comChaves(r.skills),
    experiencias: comChaves(r.experiencias.map((e) => ({ ...e, descricao: e.descricao ?? '' }))),
    projetos: comChaves(r.projetos.map((p) => ({ ...p, descricao: p.descricao ?? '' }))),
  }
}

function Contador({ n }) {
  return <span className="text-xs tabular-nums text-gray-500">{n}</span>
}

export default function ResumeEditor() {
  const pagina = usePagina(paraForm)

  function salvar() {
    pagina.salvar((form) =>
      api('/api/admin/paginas/resume', {
        metodo: 'PUT',
        corpo: {
          ...form,
          skills: semChaves(form.skills),
          experiencias: semChaves(form.experiencias),
          projetos: semChaves(form.projetos),
        },
      }),
    )
  }

  return (
    <EditorPagina id="resume" titulo="Resume" pagina={pagina} onSalvar={salvar}>
      {(form) => (
        <>
          <div className="grid gap-6 2xl:grid-cols-2">
            <Secao titulo={PADRAO.resume.tituloSkills} descricao="Cada item vira um bloco na grade." acoes={<Contador n={form.skills.length} />}>
              <ListaEditavel
                nome="skills"
                itens={form.skills}
                onChange={(lista) => pagina.definir('skills', lista)}
                criar={() => ({ nome: '' })}
                campos={pagina.campos}
                colunas={2}
                rotuloAdicionar="Adicionar skill"
                vazio="Nenhuma skill."
              >
                {(item, i, { alterar, erro, novo }) => (
                  <Campo
                    aria-label={`Skill ${i + 1}`}
                    required
                    maxLength={100}
                    placeholder="Ex.: Unreal Engine"
                    autoFocus={novo}
                    value={item.nome}
                    onChange={(e) => alterar({ nome: e.target.value })}
                    erro={erro('nome')}
                  />
                )}
              </ListaEditavel>
            </Secao>

            <Secao
              titulo={PADRAO.resume.tituloExperiencias}
              descricao="Título e descrição de cada experiência."
              acoes={<Contador n={form.experiencias.length} />}
            >
              <ListaEditavel
                nome="experiencias"
                itens={form.experiencias}
                onChange={(lista) => pagina.definir('experiencias', lista)}
                criar={() => ({ titulo: '', descricao: '' })}
                campos={pagina.campos}
                rotuloAdicionar="Adicionar experiência"
                vazio="Nenhuma experiência."
              >
                {(item, i, { alterar, erro, novo }) => (
                  <div className="space-y-3">
                    <Campo
                      aria-label={`Título da experiência ${i + 1}`}
                      required
                      maxLength={150}
                      placeholder="Título"
                      autoFocus={novo}
                      value={item.titulo}
                      onChange={(e) => alterar({ titulo: e.target.value })}
                      erro={erro('titulo')}
                    />
                    <AreaTexto
                      aria-label={`Descrição da experiência ${i + 1}`}
                      rows={3}
                      maxLength={5000}
                      placeholder="Descrição"
                      value={item.descricao}
                      onChange={(e) => alterar({ descricao: e.target.value })}
                      erro={erro('descricao')}
                    />
                  </div>
                )}
              </ListaEditavel>
            </Secao>
          </div>

          <Secao
            titulo={PADRAO.resume.tituloProjetos}
            descricao="Cards de projetos no fim da página."
            acoes={<Contador n={form.projetos.length} />}
          >
            <ListaEditavel
              nome="projetos"
              itens={form.projetos}
              onChange={(lista) => pagina.definir('projetos', lista)}
              criar={() => ({ nome: '', descricao: '' })}
              campos={pagina.campos}
              colunas={2}
              rotuloAdicionar="Adicionar projeto"
              vazio="Nenhum projeto."
            >
              {(item, i, { alterar, erro, novo }) => (
                <div className="space-y-3">
                  <Campo
                    aria-label={`Nome do projeto ${i + 1}`}
                    required
                    maxLength={150}
                    placeholder="Nome"
                    autoFocus={novo}
                    value={item.nome}
                    onChange={(e) => alterar({ nome: e.target.value })}
                    erro={erro('nome')}
                  />
                  <AreaTexto
                    aria-label={`Descrição do projeto ${i + 1}`}
                    rows={3}
                    maxLength={5000}
                    placeholder="Descrição"
                    value={item.descricao}
                    onChange={(e) => alterar({ descricao: e.target.value })}
                    erro={erro('descricao')}
                  />
                </div>
              )}
            </ListaEditavel>
          </Secao>
        </>
      )}
    </EditorPagina>
  )
}
