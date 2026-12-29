import { createContext, useContext } from 'react'
import { TEXTOS } from './textos'

export function idiomaDe(codigo) {
  return String(codigo || '').toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export const IDIOMA = idiomaDe(navigator.languages?.[0] || navigator.language)

export const IdiomaContexto = createContext('pt')

export function useIdioma() {
  return useContext(IdiomaContexto)
}

export function useTextos() {
  return TEXTOS[useIdioma()]
}
