import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'

const AdminApp = lazy(() => import('./admin/AdminApp'))

function rotaAdmin() {
  return window.location.hash.startsWith('#/admin')
}

export default function App() {
  const [page, setPage] = useState('home')
  const [admin, setAdmin] = useState(rotaAdmin)

  useEffect(() => {
    const aoMudar = () => setAdmin(rotaAdmin())
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  if (admin) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <AdminApp />
      </Suspense>
    )
  }

  return (
    <>
      <Navbar setPage={setPage} />

      {page === 'home' && <Hero setPage={setPage} />}
      {page === 'about' && <About />}
      {page === 'resume' && <Resume />}
      {page === 'portfolio' && <Portfolio />}
    </>
  )
}
