import { urlArquivo } from '../api/client'

function ConteudoCard({ card, textoLink }) {
  return (
    <div className="portfolio-card-inner h-full flex flex-col justify-between">
      <div>
        <h2 className="title text-lg font-semibold">
          {card.nome}
        </h2>

        {card.descricao && (
          <p className="text-gray-400 text-sm mt-3 leading-relaxed">
            {card.descricao}
          </p>
        )}
      </div>

      <div className="mt-6">
        {card.tecnologia && (
          <span className="text-xs text-blue-400 block">
            {card.tecnologia}
          </span>
        )}

        {card.url && (
          <span className="text-xs text-gray-500 mt-3 block">
            {textoLink}
          </span>
        )}
      </div>
    </div>
  )
}

export default function Portfolio({ portfolio, produtos = [], onAbrirProduto }) {
  return (
    <section className="min-h-screen bg-black text-white pt-28 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center md:text-left">
          {portfolio.titulo}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {portfolio.cards.map((card, index) =>
            card.url ? (
              <a
                key={card.id ?? index}
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card h-full block cursor-pointer transition-transform duration-300 hover:-translate-y-2"
              >
                <ConteudoCard card={card} textoLink={portfolio.textoLink} />
              </a>
            ) : (
              <div key={card.id ?? index} className="portfolio-card h-full block">
                <ConteudoCard card={card} textoLink={portfolio.textoLink} />
              </div>
            ),
          )}
        </div>

        {produtos.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-blue-400 mb-6">
              {portfolio.tituloProdutos}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {produtos.map((produto) => (
                <button
                  key={produto.id}
                  type="button"
                  onClick={() => onAbrirProduto(produto.slug)}
                  className="portfolio-card h-full block text-left cursor-pointer transition-transform duration-300 hover:-translate-y-2"
                >
                  <div className="portfolio-card-inner h-full flex flex-col">
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-[#111] mb-5">
                      {produto.capaUrl ? (
                        <img
                          src={urlArquivo(produto.capaUrl)}
                          alt={produto.titulo}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-700">
                          <i className="fa-solid fa-cube text-3xl"></i>
                        </div>
                      )}
                    </div>
                    <h3 className="title text-lg font-semibold">
                      {produto.titulo}
                    </h3>
                    <span className="text-xs text-gray-500 mt-3 block">
                      Ver produto →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
