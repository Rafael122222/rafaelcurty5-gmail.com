import { useState } from 'react'
import { listarConcretagens } from '../lib/dados'
import { deTexto } from '../lib/diarias'
import { resumoDoMes, nomeDoMes } from '../lib/concreto'
import { Kpi, Secao, Icon, Vazio, Carregando, Erro, Folha, useCarregar, toast } from '../components'

const m3 = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const mes = (t) => deTexto(t).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')

export default function Concreto() {
  const { data, erro, carregando } = useCarregar(listarConcretagens)
  const [lendo, setLendo] = useState(false)

  if (erro) return <Erro mensagem={erro} />
  if (carregando) return <Carregando />

  const botaoFoto = (
    <button className="foto-btn" onClick={() => setLendo(true)}>
      <span className="ico"><Icon nome="camera" tam={28} /></span>
      <span><b>Fotografar nota de concreto</b><span>O app vai ler data, volume e fck sozinho</span></span>
    </button>
  )

  const folha = (
    <Folha aberta={lendo} onFechar={() => setLendo(false)} titulo="Leitura da nota">
      <p className="sub-folha">Na versão de verdade, a câmera abre aqui e o app preenche os campos lendo a foto. Isso chega na Fase 2.</p>
      <div className="campo"><label>Data da concretagem</label><div className="num">—</div></div>
      <div className="campo"><label>Volume (m³)</label><div className="num">—</div></div>
      <div className="campo"><label>Resistência (fck, MPa)</label><div className="num">—</div></div>
      <div className="acoes"><button className="btn prim cheio" onClick={() => { setLendo(false); toast('Leitura por foto chega na Fase 2') }}>Entendi</button></div>
    </Folha>
  )

  if (data.length === 0) {
    return <>{botaoFoto}<Vazio icone="concreto" titulo="Nenhuma nota de concreto ainda" texto="Fotografe a primeira nota desta obra e ela fica guardada para conferir a cobrança." />{folha}</>
  }

  const ordenadas = [...data].sort((a, b) => b.data.localeCompare(a.data))
  const ultima = ordenadas[0]
  const doMes = resumoDoMes(data, ultima.data)

  return (
    <>
      {botaoFoto}
      <div className="kpis">
        <Kpi destaque rotulo={`Concretado em ${nomeDoMes(ultima.data)}`} valor={m3(doMes.volume)} sufixo="m³" extra={ultima.concreteira} />
        <Kpi rotulo="Notas no mês" valor={doMes.notas.length} extra="registradas" />
        <Kpi rotulo="Última concretagem" valor={deTexto(ultima.data).getDate()} sufixo={`/${String(deTexto(ultima.data).getMonth() + 1).padStart(2, '0')}`} extra={`${m3(ultima.volume_m3)} m³ · fck ${ultima.fck_mpa} MPa`} />
      </div>
      <Secao titulo="Notas registradas">
        <div className="lista grade-cartoes">
          {ordenadas.map((n) => (
            <div key={n.id} className="cartao nota">
              <div className="dia"><b className="num">{String(deTexto(n.data).getDate()).padStart(2, '0')}</b><span>{mes(n.data)}</span></div>
              <div className="vol num">{m3(n.volume_m3)}<small>m³</small><span className="fck">fck {n.fck_mpa} MPa</span></div>
              <div className="meta">NF {n.numero_nota} · {n.local}</div>
            </div>
          ))}
        </div>
      </Secao>
      {folha}
    </>
  )
}
