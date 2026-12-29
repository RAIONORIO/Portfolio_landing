import { useTextos } from '../conteudo/idioma'
import CardProduto from './CardProduto'
import Revelar from './Revelar'

export default function Produtos({ titulo, produtos, onAbrirProduto }) {
  const textos = useTextos()

  return (
    <section className="min-h-svh bg-black pb-24 pt-28 text-white lg:pt-32">
      <div className="largura-site">
        <Revelar className="mb-10 lg:mb-14">
          <span className="block h-px w-10 bg-blue-500" />
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">{titulo}</h1>
        </Revelar>

        {produtos?.length === 0 && (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/10 px-6 py-20 text-center">
            <i className="fa-solid fa-box-open text-3xl text-gray-700" aria-hidden="true"></i>
            <p className="text-gray-500">{textos.semProdutos}</p>
          </div>
        )}
        {produtos?.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {produtos.map((produto, i) => (
              <Revelar key={produto.id} atraso={(i % 3) * 0.1} className="h-full">
                <CardProduto produto={produto} onAbrir={onAbrirProduto} />
              </Revelar>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
