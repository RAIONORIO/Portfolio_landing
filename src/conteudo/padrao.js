import { REDES } from './redes'

export const PADRAO = {
  menu: {
    logo: 'RAÍ',
    home: 'Home',
    about: 'About',
    resume: 'Resume',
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
  const P = PADRAO
  const h = dados.home || {}
  const a = dados.about || {}
  const r = dados.resume || {}

  return {
    menu: P.menu,
    home: {
      chamada: opcional(h.chamada, P.home.chamada),
      frase: obrigatorio(h.frase, P.home.frase),
      subtitulo: opcional(h.subtitulo, P.home.subtitulo),
      botaoPrincipalTexto: P.home.botaoPrincipalTexto,
      botaoPrincipalLink: P.home.botaoPrincipalLink,
      botaoContatoTexto: P.home.botaoContatoTexto,
      botaoContatoLink: P.home.botaoContatoLink,
      destaquesTitulo: P.home.destaquesTitulo,
      destaquesSubtitulo: opcional(h.destaquesSubtitulo, P.home.destaquesSubtitulo),
      tituloEsquerdo: P.home.tituloEsquerdo,
      textoEsquerdo: opcional(h.textoEsquerdo, P.home.textoEsquerdo),
      tituloDireito: P.home.tituloDireito,
      textoDireito: opcional(h.textoDireito, P.home.textoDireito),
      fotoUrl: h.fotoUrl || null,
    },
    about: {
      titulo: P.about.titulo,
      texto: opcional(a.texto, P.about.texto),
      fotoUrl: a.fotoUrl || null,
      sociais: lista(a.sociais, P.about.sociais).filter((s) => s && REDES[s.rede] && s.url),
    },
    resume: {
      titulo: P.resume.titulo,
      tituloSkills: P.resume.tituloSkills,
      tituloExperiencias: P.resume.tituloExperiencias,
      tituloProjetos: P.resume.tituloProjetos,
      skills: lista(r.skills, P.resume.skills).filter((s) => s && s.nome),
      experiencias: lista(r.experiencias, P.resume.experiencias).filter((e) => e && e.titulo),
      projetos: lista(r.projetos, P.resume.projetos).filter((e) => e && e.nome),
    },
    portfolio: P.portfolio,
  }
}

export function paragrafos(texto) {
  return (texto || '')
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .filter(Boolean)
}
