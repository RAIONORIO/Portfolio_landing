const GRUPOS = [
  {
    titulo: 'Páginas',
    itens: [
      { id: 'menu', rotulo: 'Menu', icone: 'fa-bars-staggered' },
      { id: 'home', rotulo: 'Home', icone: 'fa-house' },
      { id: 'about', rotulo: 'About', icone: 'fa-user' },
      { id: 'resume', rotulo: 'Resume', icone: 'fa-file-lines' },
      { id: 'portfolio', rotulo: 'Portfolio', icone: 'fa-briefcase' },
    ],
  },
  {
    titulo: 'Loja',
    itens: [{ id: 'produtos', rotulo: 'Produtos', icone: 'fa-box-open' }],
  },
]

function Item({ ativo, icone, children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
        ativo ? 'bg-blue-500/10 text-blue-300' : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      {ativo && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-blue-400" />}
      <i className={`fa-solid ${icone} w-4 text-center`} aria-hidden="true" />
      {children}
    </button>
  )
}

export default function Sidebar({ aba, aberto, onFechar, onAba, onVerSite, onSair }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity lg:hidden ${
          aberto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onFechar}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-neutral-800 bg-[#060606] transition-transform duration-200 lg:translate-x-0 ${
          aberto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-neutral-800 px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#1df2f0] to-blue-500 text-sm font-black text-black">
              R
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-wide text-white">RAÍ</p>
              <p className="text-[11px] text-gray-500">Painel admin</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 space-y-4 overflow-y-auto p-3">
          {GRUPOS.map((grupo) => (
            <div key={grupo.titulo} className="space-y-1">
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-gray-600">{grupo.titulo}</p>
              {grupo.itens.map((item) => (
                <Item key={item.id} ativo={aba === item.id} icone={item.icone} onClick={() => onAba(item.id)}>
                  {item.rotulo}
                </Item>
              ))}
            </div>
          ))}
        </nav>

        <div className="space-y-1 border-t border-neutral-800 p-3">
          <Item icone="fa-arrow-up-right-from-square" onClick={onVerSite}>
            Ver site
          </Item>
          <Item icone="fa-right-from-bracket" onClick={onSair}>
            Sair
          </Item>
        </div>
      </aside>
    </>
  )
}
