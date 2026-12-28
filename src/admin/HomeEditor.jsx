import { useEffect, useState } from 'react'
import { api, urlArquivo } from '../api/client'
import { ACCEPT, validarArquivo } from './arquivos'
import BarraTopo from './BarraTopo'
import { useAlteracoesPendentes } from './contexto'
import PreviaHome from './PreviaHome'
import { AreaTexto, Aviso, Botao, Campo, Esqueleto, Secao } from './ui'

const VAZIO = { tituloEsquerdo: '', textoEsquerdo: '', tituloDireito: '', textoDireito: '', sobre: '' }

function paraForm(dados) {
  return Object.fromEntries(Object.keys(VAZIO).map((k) => [k, dados?.[k] ?? '']))
}

function iguais(a, b) {
  return Object.keys(VAZIO).every((k) => a[k] === b[k])
}

function Carregando() {
  return (
    <div className="grid gap-8 px-4 py-8 sm:px-6 lg:px-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        <Esqueleto className="h-48 rounded-2xl" />
        <Esqueleto className="h-72 rounded-2xl" />
        <Esqueleto className="h-56 rounded-2xl" />
      </div>
      <Esqueleto className="hidden h-[520px] rounded-2xl xl:block" />
    </div>
  )
}

export default function HomeEditor() {
  const [original, setOriginal] = useState(VAZIO)
  const [form, setForm] = useState(VAZIO)
  const [fotoUrl, setFotoUrl] = useState(null)
  const [foto, setFoto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [salvo, setSalvo] = useState(false)
  const [erro, setErro] = useState('')
  const [erroFoto, setErroFoto] = useState('')
  const [campos, setCampos] = useState({})

  const sujo = !iguais(form, original) || foto !== null
  useAlteracoesPendentes(sujo)

  useEffect(() => {
    let ativo = true
    api('/api/admin/home')
      .then((dados) => {
        if (!ativo) return
        const inicial = paraForm(dados)
        setOriginal(inicial)
        setForm(inicial)
        setFotoUrl(dados.fotoUrl)
        setSalvo(true)
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [])

  useEffect(() => {
    if (!foto) return
    return () => URL.revokeObjectURL(foto.previa)
  }, [foto])

  function alterar(campo) {
    return (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))
  }

  function escolherFoto(e) {
    const arquivo = e.target.files?.[0]
    e.target.value = ''
    setErroFoto('')
    if (!arquivo) return
    const problema = validarArquivo(arquivo)
    if (problema) {
      setErroFoto(problema)
      return
    }
    setFoto({ arquivo, previa: URL.createObjectURL(arquivo) })
  }

  async function salvar(e) {
    e.preventDefault()
    if (!sujo) return
    setSalvando(true)
    setErro('')
    setErroFoto('')
    setCampos({})
    try {
      if (foto) {
        const corpo = new FormData()
        corpo.append('arquivo', foto.arquivo)
        try {
          const dados = await api('/api/admin/home/foto', { metodo: 'POST', corpo })
          setFotoUrl(dados.fotoUrl)
          setFoto(null)
        } catch (err) {
          setErroFoto(err.message)
          throw err
        }
      }
      if (!iguais(form, original)) {
        const dados = await api('/api/admin/home', { metodo: 'PUT', corpo: form })
        const atualizado = paraForm(dados)
        setOriginal(atualizado)
        setForm(atualizado)
      }
      setSalvo(true)
    } catch (err) {
      setErro(err.message)
      setCampos(err.campos || {})
    } finally {
      setSalvando(false)
    }
  }

  function descartar() {
    setForm(original)
    setFoto(null)
    setCampos({})
    setErro('')
    setErroFoto('')
  }

  const fotoExibida = foto?.previa || urlArquivo(fotoUrl)

  return (
    <>
      <BarraTopo titulo="Home" trilha="Conteúdo" sujo={sujo} salvo={salvo && !carregando}>
        {sujo && (
          <Botao variante="fantasma" onClick={descartar} disabled={salvando} className="hidden sm:inline-flex">
            Descartar
          </Botao>
        )}
        <Botao type="submit" form="home-form" icone="fa-floppy-disk" disabled={!sujo || salvando || carregando}>
          {salvando ? 'Salvando...' : 'Salvar'}
        </Botao>
      </BarraTopo>

      {carregando ? (
        <Carregando />
      ) : (
        <form
          id="home-form"
          onSubmit={salvar}
          className="grid gap-8 px-4 py-8 sm:px-6 lg:px-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
        >
          <div className="min-w-0 space-y-6">
            <Aviso>{erro}</Aviso>

            <Secao titulo="Foto" descricao="Aparece no centro da Home e na página Sobre.">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="h-28 w-28 flex-shrink-0 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
                  {fotoExibida ? (
                    <img src={fotoExibida} alt="Foto atual" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl text-neutral-700">
                      <i className="fa-solid fa-image" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-4 text-sm font-medium text-gray-200 transition hover:border-neutral-700 hover:bg-neutral-800">
                      <i className="fa-solid fa-upload" aria-hidden="true" />
                      {fotoExibida ? 'Trocar foto' : 'Escolher foto'}
                      <input type="file" accept={ACCEPT} className="hidden" onChange={escolherFoto} />
                    </label>
                    {foto && (
                      <Botao variante="fantasma" onClick={() => setFoto(null)} disabled={salvando}>
                        Remover seleção
                      </Botao>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {foto ? `${foto.arquivo.name} será enviada ao salvar.` : 'jpg, png ou webp, até 10 MB.'}
                  </p>
                  <Aviso>{erroFoto}</Aviso>
                </div>
              </div>
            </Secao>

            <Secao titulo="Destaques" descricao="Os dois blocos ao lado da foto.">
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">Lado esquerdo</p>
                  <Campo
                    rotulo="Título"
                    maxLength={100}
                    required
                    value={form.tituloEsquerdo}
                    onChange={alterar('tituloEsquerdo')}
                    erro={campos.tituloEsquerdo}
                  />
                  <AreaTexto
                    rotulo="Texto"
                    rows={4}
                    maxLength={5000}
                    value={form.textoEsquerdo}
                    onChange={alterar('textoEsquerdo')}
                    erro={campos.textoEsquerdo}
                  />
                </div>
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">Lado direito</p>
                  <Campo
                    rotulo="Título"
                    maxLength={100}
                    required
                    value={form.tituloDireito}
                    onChange={alterar('tituloDireito')}
                    erro={campos.tituloDireito}
                  />
                  <AreaTexto
                    rotulo="Texto"
                    rows={4}
                    maxLength={5000}
                    value={form.textoDireito}
                    onChange={alterar('textoDireito')}
                    erro={campos.textoDireito}
                  />
                </div>
              </div>
            </Secao>

            <Secao titulo="Sobre mim" descricao="Deixe uma linha em branco entre os parágrafos.">
              <AreaTexto
                rows={9}
                maxLength={10000}
                value={form.sobre}
                onChange={alterar('sobre')}
                erro={campos.sobre}
              />
            </Secao>
          </div>

          <aside className="min-w-0">
            <div className="space-y-3 xl:sticky xl:top-24">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">Prévia ao vivo</h2>
                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Atualiza enquanto você digita
                </span>
              </div>
              <PreviaHome form={form} foto={fotoExibida} />
            </div>
          </aside>
        </form>
      )}
    </>
  )
}
