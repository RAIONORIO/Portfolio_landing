import { linkValido } from './links'
import { REDES } from './redes'

export const PADRAO = {
  menu: {
    logo: 'RAÍ',
    home: 'Home',
    about: 'About',
    resume: 'Resume',
    portfolio: 'Portfolio',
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
  resume: {
    titulo: 'Resume',
    tituloSkills: 'Skills',
    tituloExperiencias: 'Experiência',
    tituloProjetos: 'Projetos em Destaque',
    skills: [
      'React',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'Java',
      'Spring Boot',
      'APIs REST',
      'Banco de Dados',
      'Git e GitHub',
      'Tauri',
      'Rust',
      'Kotlin / Android',
      'VS Code',
      'PyCharm',
      'Android Studio',
      'Suporte Técnico',
      'Redes e Infraestrutura',
    ].map((nome) => ({ nome })),
    experiencias: [
      {
        titulo: 'Desenvolvedor Full Stack',
        descricao:
          'Criação de sistemas web completos, unindo frontend, backend, APIs, autenticação, banco de dados e integração entre serviços.',
      },
      {
        titulo: 'Desenvolvimento Frontend',
        descricao:
          'Construção de interfaces responsivas com React, JavaScript, TypeScript, HTML, CSS e Tailwind CSS, com foco em organização visual e experiência do usuário.',
      },
      {
        titulo: 'Desenvolvimento Backend',
        descricao: 'Criação de APIs, regras de negócio e estruturas de dados usando Python, FastAPI, Java e Spring Boot.',
      },
      {
        titulo: 'Aplicações Desktop e Mobile',
        descricao:
          'Desenvolvimento de aplicações com Tauri, React, Rust e integração Android com Kotlin, incluindo comunicação entre interface, sistema e recursos nativos.',
      },
      {
        titulo: 'Suporte Técnico e Infraestrutura',
        descricao:
          'Atuação com diagnóstico de computadores, redes, impressoras, projetores, cabeamento, HDMI, switches, sistemas e ambientes técnicos em operação.',
      },
    ],
    projetos: [
      { nome: 'Portfolio Landing', descricao: 'Portfólio pessoal desenvolvido com React e Tailwind CSS.' },
      { nome: 'iNVOICE', descricao: 'Sistema para edição, organização e aprovação de orçamentos.' },
      {
        nome: 'Hirui Naki Chisuji',
        descricao: 'Site oficial com frontend, backend, sistema de capítulos, usuários, avatares e recompensas.',
      },
      { nome: 'Rai Code', descricao: 'Aplicativo desktop para análise local de arquivos de código e apoio ao desenvolvimento.' },
      {
        nome: 'Jarvis Assistente Pessoal',
        descricao: 'Assistente pessoal com interface desktop, integração Android, voz nativa e comandos locais.',
      },
      { nome: 'Lacerda Academy', descricao: 'Plataforma EAD para conteúdos, aulas e organização de cursos.' },
      { nome: 'Yggdra System', descricao: 'Sistema frontend para configuração de soluções digitais.' },
    ],
  },
  portfolio: {
    titulo: 'Portfolio',
    tituloProdutos: 'Produtos',
    textoLink: 'Abrir repositório →',
    cards: [
      {
        nome: 'Portfolio Landing',
        descricao: 'Meu portfólio pessoal e landing page profissional.',
        tecnologia: 'React / Tailwind CSS',
        url: 'https://github.com/RAIONORIO/Portfolio_landing',
      },
      {
        nome: 'iNVOICE',
        descricao: 'Sistema para edição e aprovação de orçamentos.',
        tecnologia: 'TypeScript',
        url: 'https://github.com/RAIONORIO/iNVOICE',
      },
      {
        nome: 'Hirui Livro Projeto',
        descricao: 'Projeto editorial editável do livro Hirui Naki Chisuji.',
        tecnologia: 'HTML / Python',
        url: 'https://github.com/RAIONORIO/hirui-livro-projeto',
      },
      {
        nome: 'Rai Code',
        descricao: 'App desktop para auxiliar diretamente na pasta do código.',
        tecnologia: 'Tauri / React / Rust',
        url: 'https://github.com/RAIONORIO/rai-code',
      },
      {
        nome: 'Hirui Frontend',
        descricao: 'Frontend do site oficial de Hirui Naki Chisuji.',
        tecnologia: 'HTML / CSS / JavaScript',
        url: 'https://github.com/RAIONORIO/hirui-naki-chisuji-frontend',
      },
      {
        nome: 'Hirui Backend',
        descricao: 'Backend do site oficial de Hirui Naki Chisuji.',
        tecnologia: 'Python / FastAPI',
        url: 'https://github.com/RAIONORIO/hirui-naki-chisuji-backend',
      },
      {
        nome: 'Jarvis Assistente Pessoal',
        descricao: 'Assistente pessoal desktop e Android com interface minimalista.',
        tecnologia: 'Tauri / React / Kotlin',
        url: 'https://github.com/RAIONORIO/jarvis-assistente-pessoal',
      },
      {
        nome: 'Lacerda Academy',
        descricao: 'Plataforma EAD para Direito Imobiliário e Notarial.',
        tecnologia: 'React / TypeScript',
        url: 'https://github.com/RAIONORIO/lacerda-academy-2',
      },
      {
        nome: 'Yggdra System',
        descricao: 'Sistema de configuração de soluções digitais.',
        tecnologia: 'JavaScript / Frontend',
        url: 'https://github.com/RAIONORIO/yggdra-system-frontend',
      },
    ],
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
  const P = PADRAO
  const m = dados.menu || {}
  const h = dados.home || {}
  const a = dados.about || {}
  const r = dados.resume || {}
  const p = dados.portfolio || {}

  return {
    menu: {
      logo: obrigatorio(m.logo, P.menu.logo),
      home: obrigatorio(m.home, P.menu.home),
      about: obrigatorio(m.about, P.menu.about),
      resume: obrigatorio(m.resume, P.menu.resume),
      portfolio: obrigatorio(m.portfolio, P.menu.portfolio),
    },
    home: {
      chamada: opcional(h.chamada, P.home.chamada),
      frase: obrigatorio(h.frase, P.home.frase),
      subtitulo: opcional(h.subtitulo, P.home.subtitulo),
      botaoPrincipalTexto: obrigatorio(h.botaoPrincipalTexto, P.home.botaoPrincipalTexto),
      botaoPrincipalLink: linkValido(h.botaoPrincipalLink) ? h.botaoPrincipalLink.trim() : P.home.botaoPrincipalLink,
      botaoContatoTexto: obrigatorio(h.botaoContatoTexto, P.home.botaoContatoTexto),
      botaoContatoLink: linkValido(h.botaoContatoLink) ? h.botaoContatoLink.trim() : P.home.botaoContatoLink,
      destaquesTitulo: obrigatorio(h.destaquesTitulo, P.home.destaquesTitulo),
      destaquesSubtitulo: opcional(h.destaquesSubtitulo, P.home.destaquesSubtitulo),
      tituloEsquerdo: obrigatorio(h.tituloEsquerdo, P.home.tituloEsquerdo),
      textoEsquerdo: opcional(h.textoEsquerdo, P.home.textoEsquerdo),
      tituloDireito: obrigatorio(h.tituloDireito, P.home.tituloDireito),
      textoDireito: opcional(h.textoDireito, P.home.textoDireito),
      fotoUrl: h.fotoUrl || null,
    },
    about: {
      titulo: obrigatorio(a.titulo, P.about.titulo),
      texto: opcional(a.texto, P.about.texto),
      fotoUrl: a.fotoUrl || null,
      sociais: lista(a.sociais, P.about.sociais).filter((s) => s && REDES[s.rede] && s.url),
    },
    resume: {
      titulo: obrigatorio(r.titulo, P.resume.titulo),
      tituloSkills: obrigatorio(r.tituloSkills, P.resume.tituloSkills),
      tituloExperiencias: obrigatorio(r.tituloExperiencias, P.resume.tituloExperiencias),
      tituloProjetos: obrigatorio(r.tituloProjetos, P.resume.tituloProjetos),
      skills: lista(r.skills, P.resume.skills).filter((s) => s && s.nome),
      experiencias: lista(r.experiencias, P.resume.experiencias).filter((e) => e && e.titulo),
      projetos: lista(r.projetos, P.resume.projetos).filter((e) => e && e.nome),
    },
    portfolio: {
      titulo: obrigatorio(p.titulo, P.portfolio.titulo),
      tituloProdutos: obrigatorio(p.tituloProdutos, P.portfolio.tituloProdutos),
      textoLink: obrigatorio(p.textoLink, P.portfolio.textoLink),
      cards: lista(p.cards, P.portfolio.cards).filter((c) => c && c.nome),
    },
  }
}

export function paragrafos(texto) {
  return (texto || '')
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .filter(Boolean)
}
