const ID = /^[A-Za-z0-9_-]{11}$/
const HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com']

export function extrairIdYoutube(url) {
  if (!url || !url.trim()) return null
  let u
  try {
    u = new URL(url.trim())
  } catch {
    return null
  }
  if (!['http:', 'https:'].includes(u.protocol)) return null
  const host = u.hostname.toLowerCase()
  let candidato = null
  if (host === 'youtu.be') {
    candidato = u.pathname.slice(1)
  } else if (HOSTS.includes(host)) {
    if (u.pathname === '/watch') candidato = u.searchParams.get('v')
    else if (u.pathname.startsWith('/shorts/')) candidato = u.pathname.slice(8)
    else if (u.pathname.startsWith('/embed/')) candidato = u.pathname.slice(7)
  }
  if (candidato?.endsWith('/')) candidato = candidato.slice(0, -1)
  return candidato && ID.test(candidato) ? candidato : null
}

export function urlEmbed(url) {
  const id = extrairIdYoutube(url)
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
}

export function capaYoutube(id) {
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null
}
