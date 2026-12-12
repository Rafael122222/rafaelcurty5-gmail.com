import { createContext, useContext, useEffect, useState } from 'react'
import { listarObras, definirObraAtual } from './dados'
import { CHAVE_OBRA_ATUAL, escolherObraInicial } from './obras'

const ObraCtx = createContext(null)

// Guarda a lista de obras e a obra escolhida. A escolha fica salva no aparelho
// (localStorage) para o app voltar na mesma obra quando for aberto de novo.
export function ObraProvider({ children }) {
  const [obras, setObras] = useState(null)
  const [obraId, setObraId] = useState(null)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    listarObras().then(({ data, erro: e }) => {
      if (e) return setErro(e)
      const inicial = escolherObraInicial(data, localStorage.getItem(CHAVE_OBRA_ATUAL))
      definirObraAtual(inicial)
      setObras(data)
      setObraId(inicial)
    })
  }, [])

  const trocarObra = (id) => {
    definirObraAtual(id)
    localStorage.setItem(CHAVE_OBRA_ATUAL, id)
    setObraId(id)
  }

  const obra = obras?.find((o) => o.id === obraId) ?? null
  return <ObraCtx.Provider value={{ obras, obra, obraId, trocarObra, erro }}>{children}</ObraCtx.Provider>
}

export const useObra = () => useContext(ObraCtx)
