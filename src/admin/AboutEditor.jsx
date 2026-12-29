import raiPadrao from '../assets/rai2.png'
import { api, urlArquivo } from '../api/client'
import { PADRAO, paragrafos } from '../conteudo/padrao'
import { LISTA_REDES, REDES } from '../conteudo/redes'
import CampoFoto from './CampoFoto'
import EditorPagina from './EditorPagina'
import { DICA_INGLES } from './ingles'
import ListaEditavel from './ListaEditavel'
import { AreaTexto, Campo, Secao, Selecao } from './ui'
import { useFotoPendente } from './useFotoPendente'
import { comChaves, semChaves, usePagina } from './usePagina'

const OPCOES_REDES = LISTA_REDES.map((r) => ({ valor: r, rotulo: REDES[r].nome }))

function paraForm(d) {
  const a = d.about
  return { titulo: a.titulo ?? '', texto: a.texto ?? '', textoEn: a.textoEn ?? '', sociais: comChaves(a.sociais) }
}

function Previa({ form, foto }) {
  const textos = paragrafos(form.texto)
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-black shadow-2xl shadow-blue-500/5">
      <div className="flex items-center gap-6 px-6 py-10 text-white">
        <img src={foto} alt="" className="h-24 w-24 flex-shrink-0 rounded-full object-cover shadow-xl 2xl:h-28 2xl:w-28" />
        <div className="min-w-0">
          <p className="text-xl font-bold">{PADRAO.about.titulo}</p>
          <div className="mt-3 space-y-2 text-[11px] leading-relaxed text-gray-400">
            {textos.length > 0 ? (
              textos.map((t, i) => (
                <p key={i} className="whitespace-pre-line">
                  {t}
                </p>
              ))
            ) : (
              <p className="italic opacity-40">Texto do About</p>
            )}
          </div>
          {form.sociais.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {form.sociais.map((s) => (
                <span
                  key={s._k}
                  title={s.url}
                  className={`flex h-9 w-9 items-center justify-center rounded-md bg-[#2b2b2b] text-sm text-white ${
                    s.url ? '' : 'opacity-40'
                  }`}
                >
                  <i className={REDES[s.rede]?.icone} aria-hidden="true" />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AboutEditor() {
  const pagina = usePagina(paraForm)
  const foto = useFotoPendente()

  const fotoSalva = urlArquivo(pagina.dados?.about?.fotoUrl)
  const exibida = foto.foto?.previa || fotoSalva || raiPadrao

  function salvar() {
    pagina.salvar(async (form, { mudou }) => {
      let resposta = null
      if (foto.foto) {
        try {
          resposta = await api('/api/admin/paginas/about/foto', { metodo: 'POST', corpo: foto.corpo() })
        } catch (e) {
          foto.setErro(e.message)
          throw e
        }
        foto.limpar()
      }
      if (mudou) {
        resposta = await api('/api/admin/paginas/about', {
          metodo: 'PUT',
          corpo: { titulo: form.titulo, texto: form.texto, textoEn: form.textoEn, sociais: semChaves(form.sociais) },
        })
      }
      return resposta
    })
  }

  function descartar() {
    pagina.descartar()
    foto.limpar()
  }

  return (
    <EditorPagina
      id="about"
      titulo="About"
      pagina={pagina}
      sujoExtra={foto.foto !== null}
      onSalvar={salvar}
      onDescartar={descartar}
      lateral={(form) => <Previa form={form} foto={exibida} />}
    >
      {(form) => (
        <>
          <Secao titulo="Texto">
            <AreaTexto
              rotulo="Parágrafos"
              dica="Deixe uma linha em branco entre os parágrafos."
              rows={9}
              maxLength={10000}
              value={form.texto}
              onChange={pagina.alterar('texto')}
              erro={pagina.campos.texto}
            />
            <AreaTexto
              rotulo="Parágrafos (inglês)"
              rows={9}
              maxLength={10000}
              value={form.textoEn}
              onChange={pagina.alterar('textoEn')}
              erro={pagina.campos.textoEn}
              dica={DICA_INGLES}
            />
          </Secao>

          <Secao titulo="Foto" descricao="Imagem própria do About, separada da Home.">
            <CampoFoto
              redonda
              exibida={exibida}
              padrao={!fotoSalva && !foto.foto}
              pendente={foto.foto}
              onEscolher={foto.escolher}
              onLimpar={foto.limpar}
              erro={foto.erro}
              desabilitado={pagina.salvando}
            />
          </Secao>

          <Secao
            titulo="Redes sociais"
            descricao="Ícones abaixo do texto, na ordem da lista."
            acoes={<span className="text-xs tabular-nums text-gray-500">{form.sociais.length}</span>}
          >
            <ListaEditavel
              nome="sociais"
              itens={form.sociais}
              onChange={(lista) => pagina.definir('sociais', lista)}
              criar={() => ({ rede: 'instagram', url: '' })}
              campos={pagina.campos}
              rotuloAdicionar="Adicionar rede"
              vazio="Nenhuma rede social."
            >
              {(item, i, { alterar, erro, novo }) => (
                <div className="grid gap-3 sm:grid-cols-[160px_minmax(0,1fr)]">
                  <Selecao
                    aria-label={`Rede ${i + 1}`}
                    opcoes={OPCOES_REDES}
                    value={item.rede}
                    onChange={(e) => alterar({ rede: e.target.value })}
                    erro={erro('rede')}
                  />
                  <Campo
                    aria-label={`Link ${i + 1}`}
                    type="url"
                    required
                    maxLength={500}
                    placeholder="https://..."
                    autoFocus={novo}
                    value={item.url}
                    onChange={(e) => alterar({ url: e.target.value })}
                    erro={erro('url')}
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
