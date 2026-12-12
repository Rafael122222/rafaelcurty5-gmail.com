import { useObra } from '../lib/ObraContext'
import { rotuloSituacao, SITUACOES_OBRA } from '../lib/obras'
import { deTexto } from '../lib/diarias'
import { Pill, Secao, toast } from '../components'

const dataBR = (t) => deTexto(t).toLocaleDateString('pt-BR')

// Cadastro geral das obras. É a única tela que lista mais de uma obra, porque é
// justamente onde se escolhe em qual trabalhar; ela não mostra lançamento de nenhuma.
export default function Obras({ goto }) {
  const { obras, obraId, trocarObra } = useObra()
  return (
    <Secao titulo={`${obras.length} obras cadastradas`} acao={<button className="link" onClick={() => toast('Criar obra chega junto com o banco de dados')}>+ Nova obra</button>}>
      <div className="lista grade-cartoes">
        {obras.map((o) => (
          <div key={o.id} className={`cartao obra-cartao ${o.id === obraId ? 'atual' : ''}`}>
            <div className="topo-cartao">
              <div className="obra-tit"><span className="codigo">{o.codigo}</span><div><div className="nome">{o.nome}</div><div className="sub">{o.cliente}</div></div></div>
              <Pill tom={SITUACOES_OBRA[o.situacao]?.tom}>{rotuloSituacao(o.situacao)}</Pill>
            </div>
            <dl className="ficha">
              <div><dt>Endereço</dt><dd>{o.endereco}</dd></div>
              <div><dt>Início</dt><dd className="num">{dataBR(o.data_inicio)}</dd></div>
              <div><dt>Meta de entrega</dt><dd className="num">{dataBR(o.data_meta)}</dd></div>
            </dl>
            {o.id === obraId
              ? <div className="voce-esta">Você está nesta obra</div>
              : <button className="btn sec cheio" onClick={() => { trocarObra(o.id); goto('hoje') }}>Trabalhar nesta obra</button>}
          </div>
        ))}
      </div>
    </Secao>
  )
}
