import { createContext, useContext, useEffect } from 'react'

export const AdminContexto = createContext(null)

export function useAdmin() {
  return useContext(AdminContexto)
}

export function useAlteracoesPendentes(sujo) {
  const { marcarSujo } = useAdmin()

  useEffect(() => {
    marcarSujo(sujo)
  }, [sujo, marcarSujo])

  useEffect(() => () => marcarSujo(false), [marcarSujo])
}
