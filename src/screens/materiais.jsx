import { listarMateriais } from '../lib/dados'
import { useObra } from '../lib/ObraContext'
import { Pill, Vazio, Carregando, Erro, Secao, useCarregar, toast } from '../components'

export default function Materiais() {
  const { obra } = useObra()
  const { data, erro, carregando } = useCarregar(listarMateriais)
  if (erro) return <Erro mensagem={erro} />
  if (carregando) return <Carregando />
  if (data.length === 0) {
    return <Vazio icone="materiais" titulo="Nenhum material cadastrado ainda"
      texto={`Cadastre o cimento, a areia e o que mais estiver no canteiro da ${obra.nome}. O app avisa quando algo estiver acabando.`}
      botao="Cadastrar o primeiro material" onClick={() => toast('O controle de materiais chega na Fase 4')} />
  }
  const acabando = data.filter((m) => m.quantidade < m.minimo).length
  return (
    <>
      {acabando > 0 && <div className="alerta"><strong className="num">{acabando}</strong> {acabando > 1 ? 'materiais estão acabando' : 'material está acabando'}</div>}
      <Secao titulo={`${data.length} materiais nesta obra`}>
        <div className="lista grade-cartoes">
          {data.map((m) => {
            const baixo = m.quantidade < m.minimo
            return (
              <div key={m.id} className="cartao frente">
                <div className="topo-cartao">
                  <div><div className="nome">{m.nome}</div><div className="sub">mínimo: {m.minimo} {m.unidade}</div></div>
                  {baixo ? <Pill tom="critico">Acabando</Pill> : <Pill tom="ok">Ok</Pill>}
                </div>
                <div className="grande num">{m.quantidade}<small> {m.unidade}</small></div>
              </div>
            )
          })}
        </div>
      </Secao>
    </>
  )
}
