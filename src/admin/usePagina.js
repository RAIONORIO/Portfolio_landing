import { useEffect, useState } from 'react'
import { api } from '../api/client'

export function novaChave() {
  return `n-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`
}

export function comChaves(lista) {
  return (lista || []).map((item) => ({ ...item, _k: item.id != null ? `id-${item.id}` : novaChave() }))
}

export function semChaves(lista) {
  return lista.map((item) => {
    const copia = { ...item }
    delete copia._k
    return copia
  })
}

export function usePagina(paraForm) {
  const [dados, setDados] = useState(null)
  const [original, setOriginal] = useState(null)
  const [form, setForm] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [campos, setCampos] = useState({})

  useEffect(() => {
    let ativo = true
    api('/api/admin/paginas')
      .then((d) => {
        if (!ativo) return
        const f = paraForm(d)
        setDados(d)
        setOriginal(f)
        setForm(f)
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [paraForm])

  const sujo = form !== null && JSON.stringify(form) !== JSON.stringify(original)

  function aplicar(d) {
    const f = paraForm(d)
    setDados(d)
    setOriginal(f)
    setForm(f)
  }

  async function salvar(enviar) {
    setSalvando(true)
    setErro('')
    setCampos({})
    try {
      const d = await enviar(form, { dados, mudou: sujo })
      if (d) aplicar(d)
      return true
    } catch (e) {
      setErro(e.message)
      setCampos(e.campos || {})
      return false
    } finally {
      setSalvando(false)
    }
  }

  function alterar(campo) {
    return (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))
  }

  function definir(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }))
  }

  function descartar() {
    setForm(original)
    setErro('')
    setCampos({})
  }

  return { dados, form, carregando, salvando, erro, campos, sujo, salvar, alterar, definir, descartar, setErro }
}
