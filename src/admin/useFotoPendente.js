import { useEffect, useState } from 'react'
import { validarArquivo } from './arquivos'

export function useFotoPendente() {
  const [foto, setFoto] = useState(null)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (!foto) return
    return () => URL.revokeObjectURL(foto.previa)
  }, [foto])

  function escolher(e) {
    const arquivo = e.target.files?.[0]
    e.target.value = ''
    setErro('')
    if (!arquivo) return
    const problema = validarArquivo(arquivo)
    if (problema) {
      setErro(problema)
      return
    }
    setFoto({ arquivo, previa: URL.createObjectURL(arquivo) })
  }

  function limpar() {
    setFoto(null)
    setErro('')
  }

  function corpo() {
    const dados = new FormData()
    dados.append('arquivo', foto.arquivo)
    return dados
  }

  return { foto, erro, setErro, escolher, limpar, corpo }
}
