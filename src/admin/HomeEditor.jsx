import raiPadrao from '../assets/rai.png'
import { api, urlArquivo } from '../api/client'
import CampoFoto from './CampoFoto'
import EditorPagina from './EditorPagina'
import PreviaHome from './PreviaHome'
import { AreaTexto, Campo, Secao } from './ui'
import { useFotoPendente } from './useFotoPendente'
import { usePagina } from './usePagina'

function paraForm(d) {
  const h = d.home
  return {
    tituloEsquerdo: h.tituloEsquerdo ?? '',
    textoEsquerdo: h.textoEsquerdo ?? '',
    tituloDireito: h.tituloDireito ?? '',
    textoDireito: h.textoDireito ?? '',
  }
}

export default function HomeEditor() {
  const pagina = usePagina(paraForm)
  const foto = useFotoPendente()

  const fotoSalva = urlArquivo(pagina.dados?.home?.fotoUrl)
  const exibida = foto.foto?.previa || fotoSalva || raiPadrao

  function salvar() {
    pagina.salvar(async (form, { dados, mudou }) => {
      let home = dados.home
      if (foto.foto) {
        try {
          home = await api('/api/admin/home/foto', { metodo: 'POST', corpo: foto.corpo() })
        } catch (e) {
          foto.setErro(e.message)
          throw e
        }
        foto.limpar()
      }
      if (mudou) {
        home = await api('/api/admin/home', { metodo: 'PUT', corpo: form })
      }
      return { ...dados, home }
    })
  }

  function descartar() {
    pagina.descartar()
    foto.limpar()
  }

  return (
    <EditorPagina
      id="home"
      titulo="Home"
      pagina={pagina}
      sujoExtra={foto.foto !== null}
      onSalvar={salvar}
      onDescartar={descartar}
      lateral={(form) => <PreviaHome form={form} menu={pagina.dados.menu} foto={exibida} />}
    >
      {(form) => (
        <>
          <Secao titulo="Imagem central" descricao="A foto no meio da Home. Ao clicar nela, o visitante vai para o About.">
            <CampoFoto
              exibida={exibida}
              padrao={!fotoSalva && !foto.foto}
              pendente={foto.foto}
              onEscolher={foto.escolher}
              onLimpar={foto.limpar}
              erro={foto.erro}
              desabilitado={pagina.salvando}
            />
          </Secao>

          <Secao titulo="Blocos" descricao="Os dois textos ao lado da imagem. No computador, cada título fica em uma linha.">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">Lado esquerdo</p>
                <Campo
                  rotulo="Título"
                  maxLength={100}
                  required
                  value={form.tituloEsquerdo}
                  onChange={pagina.alterar('tituloEsquerdo')}
                  erro={pagina.campos.tituloEsquerdo}
                />
                <AreaTexto
                  rotulo="Texto"
                  rows={4}
                  maxLength={5000}
                  value={form.textoEsquerdo}
                  onChange={pagina.alterar('textoEsquerdo')}
                  erro={pagina.campos.textoEsquerdo}
                />
              </div>
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">Lado direito</p>
                <Campo
                  rotulo="Título"
                  maxLength={100}
                  required
                  value={form.tituloDireito}
                  onChange={pagina.alterar('tituloDireito')}
                  erro={pagina.campos.tituloDireito}
                />
                <AreaTexto
                  rotulo="Texto"
                  rows={4}
                  maxLength={5000}
                  value={form.textoDireito}
                  onChange={pagina.alterar('textoDireito')}
                  erro={pagina.campos.textoDireito}
                />
              </div>
            </div>
          </Secao>
        </>
      )}
    </EditorPagina>
  )
}
