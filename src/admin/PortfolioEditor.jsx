import { api } from '../api/client'
import EditorPagina from './EditorPagina'
import ListaEditavel from './ListaEditavel'
import { AreaTexto, Aviso, Campo, Secao } from './ui'
import { comChaves, semChaves, usePagina } from './usePagina'

function paraForm(d) {
  const p = d.portfolio
  return {
    titulo: p.titulo ?? '',
    tituloProdutos: p.tituloProdutos ?? '',
    textoLink: p.textoLink ?? '',
    cards: comChaves(
      p.cards.map((c) => ({ ...c, descricao: c.descricao ?? '', tecnologia: c.tecnologia ?? '', url: c.url ?? '' })),
    ),
  }
}

export default function PortfolioEditor({ onIrProdutos }) {
  const pagina = usePagina(paraForm)

  function salvar() {
    pagina.salvar((form) =>
      api('/api/admin/paginas/portfolio', {
        metodo: 'PUT',
        corpo: { ...form, cards: semChaves(form.cards) },
      }),
    )
  }

  return (
    <EditorPagina id="portfolio" titulo="Portfolio" pagina={pagina} onSalvar={salvar}>
      {(form) => (
        <>
          <Secao titulo="Títulos">
            <div className="grid gap-5 md:grid-cols-3">
              <Campo
                rotulo="Título da página"
                maxLength={100}
                required
                value={form.titulo}
                onChange={pagina.alterar('titulo')}
                erro={pagina.campos.titulo}
              />
              <Campo
                rotulo="Título da seção de produtos"
                maxLength={100}
                required
                value={form.tituloProdutos}
                onChange={pagina.alterar('tituloProdutos')}
                erro={pagina.campos.tituloProdutos}
              />
              <Campo
                rotulo="Texto do link dos cards"
                maxLength={60}
                required
                value={form.textoLink}
                onChange={pagina.alterar('textoLink')}
                erro={pagina.campos.textoLink}
              />
            </div>
          </Secao>

          <Secao
            titulo="Cards"
            descricao="Projetos exibidos em cards. Sem link, o card aparece sem o texto do link."
            acoes={<span className="text-xs tabular-nums text-gray-500">{form.cards.length}</span>}
          >
            <ListaEditavel
              nome="cards"
              itens={form.cards}
              onChange={(lista) => pagina.definir('cards', lista)}
              criar={() => ({ nome: '', descricao: '', tecnologia: '', url: '' })}
              campos={pagina.campos}
              colunas={2}
              rotuloAdicionar="Adicionar card"
              vazio="Nenhum card."
            >
              {(item, i, { alterar, erro, novo }) => (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Campo
                      aria-label={`Nome do card ${i + 1}`}
                      required
                      maxLength={150}
                      placeholder="Nome"
                      autoFocus={novo}
                      value={item.nome}
                      onChange={(e) => alterar({ nome: e.target.value })}
                      erro={erro('nome')}
                    />
                    <Campo
                      aria-label={`Tecnologia do card ${i + 1}`}
                      maxLength={150}
                      placeholder="Tecnologia"
                      value={item.tecnologia}
                      onChange={(e) => alterar({ tecnologia: e.target.value })}
                      erro={erro('tecnologia')}
                    />
                  </div>
                  <Campo
                    aria-label={`Link do card ${i + 1}`}
                    type="url"
                    maxLength={500}
                    placeholder="https://github.com/..."
                    value={item.url}
                    onChange={(e) => alterar({ url: e.target.value })}
                    erro={erro('url')}
                  />
                  <AreaTexto
                    aria-label={`Descrição do card ${i + 1}`}
                    rows={2}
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

          <Aviso tipo="info">
            Os produtos publicados aparecem abaixo dos cards, com o título acima.{' '}
            <button type="button" onClick={onIrProdutos} className="font-medium text-blue-400 hover:text-blue-300">
              Gerenciar produtos →
            </button>
          </Aviso>
        </>
      )}
    </EditorPagina>
  )
}
