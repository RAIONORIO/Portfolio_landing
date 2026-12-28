import { api } from '../api/client'
import EditorPagina from './EditorPagina'
import { Campo, Secao } from './ui'
import { usePagina } from './usePagina'

const CAMPOS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['resume', 'Resume'],
  ['portfolio', 'Portfolio'],
]

function paraForm(d) {
  const m = d.menu
  return { logo: m.logo ?? '', home: m.home ?? '', about: m.about ?? '', resume: m.resume ?? '', portfolio: m.portfolio ?? '' }
}

function Previa({ form }) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 shadow-2xl shadow-blue-500/5">
      <div className="flex items-center justify-between gap-4 bg-white px-6 py-4 text-black">
        <h1 className="logo-glitch" data-text={form.logo}>
          {form.logo || 'Logo'}
        </h1>
        <nav className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-sm font-medium">
          {CAMPOS.map(([campo, reserva]) => (
            <span key={campo} className="glitch-btn" data-text={form[campo] || reserva}>
              {form[campo] || reserva}
            </span>
          ))}
        </nav>
      </div>
      <div className="flex h-40 items-center justify-center bg-black text-xs text-gray-600">Conteúdo da página</div>
    </div>
  )
}

export default function MenuEditor() {
  const pagina = usePagina(paraForm)

  function salvar() {
    pagina.salvar((form) => api('/api/admin/paginas/menu', { metodo: 'PUT', corpo: form }))
  }

  return (
    <EditorPagina id="menu" titulo="Menu" pagina={pagina} onSalvar={salvar} lateral={(form) => <Previa form={form} />}>
      {(form) => (
        <>
          <Secao titulo="Logo" descricao="Texto do canto esquerdo do menu.">
            <Campo maxLength={40} required value={form.logo} onChange={pagina.alterar('logo')} erro={pagina.campos.logo} />
          </Secao>
          <Secao titulo="Páginas" descricao="Nomes que aparecem nos botões do menu, no computador e no celular.">
            <div className="grid gap-5 sm:grid-cols-2">
              {CAMPOS.map(([campo, rotulo]) => (
                <Campo
                  key={campo}
                  rotulo={rotulo}
                  maxLength={40}
                  required
                  value={form[campo]}
                  onChange={pagina.alterar(campo)}
                  erro={pagina.campos[campo]}
                />
              ))}
            </div>
          </Secao>
        </>
      )}
    </EditorPagina>
  )
}
