import { REDES } from "../conteudo/redes"

export default function Socials({ sociais }) {
  return (
    <div className="social-container">
      {sociais.map((social, index) => {
        const rede = REDES[social.rede]
        if (!rede) return null
        return (
          <a
            key={social.id ?? index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={rede.nome}
            className={`social-card ${social.rede}`}
          >
            <i className={rede.icone}></i>
          </a>
        )
      })}
    </div>
  )
}
