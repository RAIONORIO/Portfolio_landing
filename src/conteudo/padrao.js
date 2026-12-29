import { REDES } from './redes'
import { traduzido } from './traducao'

export const PADRAO = {
  menu: {
    logo: 'RAÍ',
    home: 'Início',
    about: 'Sobre',
    portfolio: 'Produtos',
  },
  home: {
    chamada: 'Game dev · 3D artist',
    frase: 'Jogos e mundos 3D, do conceito ao gameplay.',
    subtitulo: '',
    botaoPrincipalTexto: 'Ver trabalhos',
    botaoPrincipalLink: '#trabalhos',
    botaoContatoTexto: 'Falar comigo',
    botaoContatoLink: 'https://wa.me/5511970587597',
    destaquesTitulo: 'Trabalhos em destaque',
    destaquesSubtitulo: '',
    tituloEsquerdo: 'Game Creator',
    textoEsquerdo: 'Crio jogos do conceito ao gameplay. Mundos, sistemas e experiências feitos para jogar.',
    tituloDireito: '3D Artist',
    textoDireito: 'Modelo peças e cenários em 3D no Blender, prontos para ganhar vida dentro do jogo.',
    fotoUrl: null,
  },
  about: {
    titulo: 'Sobre mim',
    texto:
      'Raí Onorio. Game developer, 3D artist e creator.\n\nCrio jogos com Unreal Engine e produzo modelos 3D no Blender.\n\nCom base Full Stack, desenvolvo também o que sustenta o jogo: backend, banco de dados e autenticação.',
    fotoUrl: null,
    sociais: [
      { rede: 'instagram', url: 'https://www.instagram.com/raionorio/' },
      { rede: 'github', url: 'https://github.com/RAIONORIO' },
      { rede: 'linkedin', url: 'https://www.linkedin.com/in/ra%C3%AD-on%C3%B3rio-30a003243/' },
      { rede: 'whatsapp', url: 'https://wa.me/5511970587597' },
    ],
  },
  portfolio: {
    titulo: 'Produtos',
  },
}

const PADRAO_EN = {
  menu: { ...PADRAO.menu, home: 'Home', about: 'About', portfolio: 'Products' },
  home: {
    ...PADRAO.home,
    frase: 'Games and 3D worlds, from concept to gameplay.',
    botaoPrincipalTexto: 'View work',
    botaoContatoTexto: 'Get in touch',
    destaquesTitulo: 'Featured work',
    textoEsquerdo: 'I create games from concept to gameplay. Worlds, systems and experiences made to be played.',
    textoDireito: 'I model 3D props and environments in Blender, ready to come alive inside the game.',
  },
  about: {
    ...PADRAO.about,
    titulo: 'About me',
    texto:
      'Raí Onorio. Game developer, 3D artist and creator.\n\nI create games with Unreal Engine and produce 3D models in Blender.\n\nWith a Full Stack background, I also build what supports the game: backend, database and authentication.',
  },
  portfolio: {
    titulo: 'Products',
  },
}

export const PADROES = { pt: PADRAO, en: PADRAO_EN }

function obrigatorio(valor, reserva) {
  return typeof valor === 'string' && valor.trim() ? valor : reserva
}

function opcional(valor, reserva) {
  if (typeof valor === 'string') return valor
  if (valor === null) return ''
  return reserva
}

function lista(valor, reserva) {
  return Array.isArray(valor) ? valor : reserva
}

export function mesclar(dados, idioma = 'pt') {
  const P = PADROES[idioma]
  if (!dados || typeof dados !== 'object') return P
  const h = dados.home || {}
  const a = dados.about || {}

  return {
    home: {
      chamada: opcional(traduzido(h, 'chamada', idioma), P.home.chamada),
      frase: obrigatorio(traduzido(h, 'frase', idioma), P.home.frase),
      subtitulo: opcional(traduzido(h, 'subtitulo', idioma), P.home.subtitulo),
      botaoPrincipalTexto: P.home.botaoPrincipalTexto,
      botaoPrincipalLink: P.home.botaoPrincipalLink,
      botaoContatoTexto: P.home.botaoContatoTexto,
      botaoContatoLink: P.home.botaoContatoLink,
      destaquesTitulo: P.home.destaquesTitulo,
      destaquesSubtitulo: opcional(traduzido(h, 'destaquesSubtitulo', idioma), P.home.destaquesSubtitulo),
      tituloEsquerdo: P.home.tituloEsquerdo,
      textoEsquerdo: opcional(traduzido(h, 'textoEsquerdo', idioma), P.home.textoEsquerdo),
      tituloDireito: P.home.tituloDireito,
      textoDireito: opcional(traduzido(h, 'textoDireito', idioma), P.home.textoDireito),
      fotoUrl: h.fotoUrl || null,
    },
    about: {
      titulo: P.about.titulo,
      texto: opcional(traduzido(a, 'texto', idioma), P.about.texto),
      fotoUrl: a.fotoUrl || null,
      sociais: lista(a.sociais, P.about.sociais).filter((s) => s && REDES[s.rede] && s.url),
    },
  }
}

export function paragrafos(texto) {
  return (texto || '')
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .filter(Boolean)
}
