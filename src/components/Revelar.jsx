import { useEffect, useRef, useState } from 'react'

export default function Revelar({ atraso = 0, className = '', children }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (!el || visivel) return
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [visivel])

  return (
    <div ref={ref} className={`revelar ${visivel ? 'visivel' : ''} ${className}`} style={{ '--atraso': `${atraso}s` }}>
      {children}
    </div>
  )
}
