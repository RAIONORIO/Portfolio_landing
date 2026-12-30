import { REDES } from './redes'

export const PADRAO = {
  menu: {
    logo: 'RAÍ',
    home: 'Início',
    about: 'Sobre mim',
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

export function mesclar(dados) {
  if (!dados || typeof dados !== 'object') return PADRAO
  const h = dados.home || {}
  const a = dados.about || {}

  return {
    home: {
      chamada: opcional(h.chamada, PADRAO.home.chamada),
      frase: obrigatorio(h.frase, PADRAO.home.frase),
      subtitulo: opcional(h.subtitulo, PADRAO.home.subtitulo),
      botaoPrincipalTexto: PADRAO.home.botaoPrincipalTexto,
      botaoPrincipalLink: PADRAO.home.botaoPrincipalLink,
      botaoContatoTexto: PADRAO.home.botaoContatoTexto,
      botaoContatoLink: PADRAO.home.botaoContatoLink,
      destaquesTitulo: PADRAO.home.destaquesTitulo,
      destaquesSubtitulo: opcional(h.destaquesSubtitulo, PADRAO.home.destaquesSubtitulo),
      tituloEsquerdo: PADRAO.home.tituloEsquerdo,
      textoEsquerdo: opcional(h.textoEsquerdo, PADRAO.home.textoEsquerdo),
      tituloDireito: PADRAO.home.tituloDireito,
      textoDireito: opcional(h.textoDireito, PADRAO.home.textoDireito),
      fotoUrl: h.fotoUrl || null,
    },
    about: {
      titulo: PADRAO.about.titulo,
      texto: opcional(a.texto, PADRAO.about.texto),
      fotoUrl: a.fotoUrl || null,
      sociais: lista(a.sociais, PADRAO.about.sociais).filter((s) => s && REDES[s.rede] && s.url),
    },
  }
}

export function paragrafos(texto) {
  return (texto || '')
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .filter(Boolean)
}
