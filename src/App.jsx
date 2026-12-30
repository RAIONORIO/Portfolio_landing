import { lazy, Suspense, useEffect, useState } from 'react'
import SitePublico from './SitePublico'
import PreviaSite from './PreviaSite'

const AdminApp = lazy(() => import('./admin/AdminApp'))

function lerRota() {
  const hash = window.location.hash
  if (hash.startsWith('#/admin')) return { tipo: 'admin' }
  if (hash.startsWith('#/previa-home')) return { tipo: 'previa' }
  const produto = hash.match(/^#\/produtos\/([^/?#]+)/)
  if (produto) {
    try {
      return { tipo: 'produto', slug: decodeURIComponent(produto[1]) }
    } catch {
      return { tipo: 'site' }
    }
  }
  return { tipo: 'site' }
}

export default function App() {
  const [rota, setRota] = useState(lerRota)

  useEffect(() => {
    const aoMudar = () => setRota(lerRota())
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  if (rota.tipo === 'admin') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <AdminApp />
      </Suspense>
    )
  }

  if (rota.tipo === 'previa') return <PreviaSite />

  return <SitePublico produtoSlug={rota.tipo === 'produto' ? rota.slug : null} />
}
