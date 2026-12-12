import { ObraProvider, useObra } from './lib/ObraContext'
import AppEngenheiro from './pages/AppEngenheiro'

// Por enquanto o app abre direto, sem login: só há dados de exemplo.
// O login entra na etapa do banco (Supabase).
function Conteudo() {
  const { obraId, erro } = useObra()
  if (erro) return <div className="app carregando">Não foi possível carregar as obras: {erro}</div>
  if (!obraId) return <div className="app carregando">Carregando…</div>
  // Trocar de obra remonta a tela aberta (key={obraId} dentro da shell): nada da obra anterior sobra.
  return <AppEngenheiro />
}

export default function App() {
  return (
    <ObraProvider>
      <Conteudo />
    </ObraProvider>
  )
}
