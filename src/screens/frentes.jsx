import { listarFrentes } from '../lib/dados'
import { Pill, Vazio, Carregando, Erro, Secao, useCarregar, toast } from '../components'

export function CartaoFrente({ f }) {
  const pct = Math.round((f.feitos / f.total) * 100)
  const cor = f.situacao === 'critico' ? 'var(--critico)' : f.situacao === 'atencao' ? 'var(--atencao-forte)' : 'var(--primaria)'
  return (
    <div className="cartao frente">
      <div className="topo-cartao">
        <div><div className="nome">{f.nome}</div><div className="sub">{f.etapa}</div></div>
        <Pill tom={f.situacao}>{f.nota}</Pill>
      </div>
      <div className="grande num">
        {f.unidade === '%' ? <>{f.feitos}<small>%</small></> : <>{f.feitos}<small> de {f.total} {f.unidade}</small></>}
      </div>
      <div className="trilho" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${pct}%`, background: cor }} /></div>
    </div>
  )
}

export default function Frentes() {
  const { data, erro, carregando } = useCarregar(listarFrentes)
  if (erro) return <Erro mensagem={erro} />
  if (carregando) return <Carregando />
  if (data.length === 0) {
    return <Vazio icone="frentes" titulo="Nenhuma frente de serviço ainda" texto="Crie a primeira frente desta obra, como “Pilares – Galpão 2”, e acompanhe item por item."
      botao="Criar a primeira frente" onClick={() => toast('O checklist completo das frentes chega na Fase 3')} />
  }
  return (
    <Secao titulo={`${data.length} frentes nesta obra`} acao={<button className="link" onClick={() => toast('O checklist completo das frentes chega na Fase 3')}>+ Nova frente</button>}>
      <div className="lista grade-cartoes">{data.map((f) => <CartaoFrente key={f.id} f={f} />)}</div>
    </Secao>
  )
}
