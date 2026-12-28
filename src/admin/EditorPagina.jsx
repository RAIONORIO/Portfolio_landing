import BarraTopo from './BarraTopo'
import { useAlteracoesPendentes } from './contexto'
import { Aviso, Botao, Esqueleto } from './ui'

function Carregando({ lateral }) {
  return (
    <div className={`grid gap-8 px-4 py-8 sm:px-6 lg:px-10 ${lateral ? 'xl:grid-cols-2' : ''}`}>
      <div className="space-y-6">
        <Esqueleto className="h-40 rounded-2xl" />
        <Esqueleto className="h-72 rounded-2xl" />
        <Esqueleto className="h-56 rounded-2xl" />
      </div>
      {lateral && <Esqueleto className="hidden h-[480px] rounded-2xl xl:block" />}
    </div>
  )
}

export default function EditorPagina({
  id,
  titulo,
  pagina,
  sujoExtra = false,
  onSalvar,
  onDescartar,
  tituloLateral,
  lateral,
  children,
}) {
  const sujo = pagina.sujo || sujoExtra
  useAlteracoesPendentes(sujo)

  return (
    <>
      <BarraTopo titulo={titulo} trilha="Páginas" sujo={sujo} salvo={!pagina.carregando && pagina.form !== null}>
        {sujo && (
          <Botao variante="fantasma" onClick={onDescartar || pagina.descartar} disabled={pagina.salvando} className="hidden sm:inline-flex">
            Descartar
          </Botao>
        )}
        <Botao
          type="submit"
          form={`form-${id}`}
          icone="fa-floppy-disk"
          disabled={!sujo || pagina.salvando || pagina.carregando}
        >
          {pagina.salvando ? 'Salvando...' : 'Salvar'}
        </Botao>
      </BarraTopo>

      {pagina.carregando && <Carregando lateral={Boolean(lateral)} />}

      {!pagina.carregando && pagina.form === null && (
        <div className="px-4 py-8 sm:px-6 lg:px-10">
          <Aviso>{pagina.erro || 'Não foi possível carregar o conteúdo.'}</Aviso>
        </div>
      )}

      {!pagina.carregando && pagina.form !== null && (
        <form
          id={`form-${id}`}
          onSubmit={(e) => {
            e.preventDefault()
            if (sujo && !pagina.salvando) onSalvar()
          }}
          className={`grid gap-8 px-4 py-8 sm:px-6 lg:px-10 ${lateral ? 'xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]' : ''}`}
        >
          <div className="min-w-0 space-y-6">
            <Aviso>{pagina.erro}</Aviso>
            {children(pagina.form)}
          </div>
          {lateral && (
            <aside className="min-w-0">
              <div className="space-y-3 xl:sticky xl:top-24">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white">{tituloLateral || 'Prévia ao vivo'}</h2>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    Atualiza enquanto você digita
                  </span>
                </div>
                {lateral(pagina.form)}
              </div>
            </aside>
          )}
        </form>
      )}
    </>
  )
}
