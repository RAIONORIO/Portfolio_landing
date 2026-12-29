import { ACCEPT } from './arquivos'
import { Aviso, Botao } from './ui'

export default function CampoFoto({ exibida, padrao, pendente, onEscolher, onLimpar, erro, desabilitado, redonda = false }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
      <div
        className={`h-28 w-28 flex-shrink-0 overflow-hidden border border-neutral-800 bg-neutral-900 ${
          redonda ? 'rounded-full' : 'rounded-2xl'
        }`}
      >
        {exibida ? (
          <img src={exibida} alt="Foto atual" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-2xl text-neutral-700">
            <i className="fa-solid fa-image" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-4 text-sm font-medium text-gray-200 transition hover:border-neutral-700 hover:bg-neutral-800">
            <i className="fa-solid fa-upload" aria-hidden="true" />
            Trocar foto
            <input type="file" accept={ACCEPT} className="hidden" onChange={onEscolher} disabled={desabilitado} />
          </label>
          {pendente && (
            <Botao variante="fantasma" onClick={onLimpar} disabled={desabilitado}>
              Remover seleção
            </Botao>
          )}
        </div>
        <p className="text-xs text-gray-500">
          {pendente
            ? `${pendente.arquivo.name} será enviada ao salvar.`
            : padrao
              ? 'Usando a imagem padrão do site. jpg, png ou webp, até 10 MB.'
              : 'jpg, png ou webp, até 10 MB.'}
        </p>
        <Aviso>{erro}</Aviso>
      </div>
    </div>
  )
}
