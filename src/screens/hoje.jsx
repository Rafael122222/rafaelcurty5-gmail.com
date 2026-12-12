import { useEffect, useState } from 'react'
import { listarColaboradores, listarFuncoes, listarPresencas, listarPagamentos, listarFrentes, salvarPresenca, hoje } from '../lib/dados'
import { resumoSemana, semanaDe, brl, dataPorExtenso, totaisSemana } from '../lib/diarias'
import { Kpi, Secao, Pill, Vazio, Carregando, Erro, toast, iniciais } from '../components'
import { CartaoFrente } from './frentes'

export default function Hoje({ goto }) {
  const [d, setD] = useState(null)
  const [erro, setErro] = useState(null)
  const dia = hoje()
  const semana = semanaDe(dia)

  const carregar = async () => {
    const r = await Promise.all([listarColaboradores(), listarFuncoes(), listarPresencas(), listarPagamentos(), listarFrentes()])
    const falhou = r.find((x) => x.erro)
    if (falhou) return setErro(falhou.erro)
    const [colaboradores, funcoes, presencas, pagamentos, frentes] = r.map((x) => x.data)
    setD({ colaboradores, funcoes, presencas, pagamentos, frentes })
  }
  useEffect(() => { carregar() }, [])

  if (erro) return <Erro mensagem={erro} />
  if (!d) return <Carregando />

  const linhas = resumoSemana({ ...d, semana })
  const idxHoje = semana.dias.indexOf(dia)
  const marcadoHoje = (l) => l.porDia[idxHoje]
  const pendentes = linhas.filter((l) => !marcadoHoje(l))
  const vieram = linhas.filter((l) => marcadoHoje(l) === 'presente').length
  const totais = totaisSemana(linhas)
  const clt = d.colaboradores.filter((c) => c.ativo && c.vinculo === 'clt').length
  const ordenadas = [...linhas].sort((a, b) => (!marcadoHoje(b)) - (!marcadoHoje(a)) || a.colaborador.nome.localeCompare(b.colaborador.nome))

  const marcar = async (l, status) => {
    const { erro: e } = await salvarPresenca({ colaborador_id: l.colaborador.id, data: dia, status })
    if (e) return toast(e)
    toast(`${l.colaborador.nome.split(' ')[0]}: ${status === 'presente' ? 'presença marcada' : 'falta registrada'}`)
    carregar()
  }

  return (
    <>
      <p className="subtitulo">{dataPorExtenso(dia)}{idxHoje === 4 ? ' · dia de pagamento' : ''}</p>
      <div className="kpis">
        <Kpi destaque rotulo="Falta pagar nesta semana" valor={brl(totais.falta)} extra={`de ${brl(totais.total)} da semana · ${totais.pessoasPagas} de ${linhas.length} já pagos`} />
        <Kpi rotulo="Vieram hoje" valor={vieram} sufixo={`de ${linhas.length}`} extra={pendentes.length ? `${pendentes.length} sem marcar` : 'todos marcados'} />
        <Kpi rotulo="Equipe" valor={linhas.length + clt} extra={`${linhas.length} diaristas · ${clt} CLT`} />
      </div>

      {pendentes.length > 0 && (
        <div className="alerta"><strong className="num">{pendentes.length}</strong> {pendentes.length > 1 ? 'pessoas ainda sem presença' : 'pessoa ainda sem presença'} marcada hoje</div>
      )}

      <div className="grade-2">
        <Secao titulo="Presença de hoje" acao={<button className="link" onClick={() => goto('colaboradores')}>Equipe</button>}>
          {linhas.length === 0 ? (
            <Vazio icone="pessoas" titulo="Nenhum colaborador nesta obra" texto="Cadastre a equipe desta obra para começar a marcar presença." botao="Cadastrar o primeiro" onClick={() => goto('colaboradores')} />
          ) : (
            <div className="lista">
              {ordenadas.map((l) => {
                const m = marcadoHoje(l)
                return (
                  <div key={l.colaborador.id} className={`cartao ${!m ? 'pendente' : ''}`}>
                    <div className="pessoa">
                      <div className="ini">{iniciais(l.colaborador.nome)}</div>
                      <div className="info"><div className="nome">{l.colaborador.nome}</div>
                        <div className="sub">{l.funcao} · {brl(l.diaria)}/dia · {l.dias} {l.dias === 1 ? 'dia' : 'dias'}</div></div>
                      <div className="acum num">{brl(l.total)}<small>na semana</small></div>
                    </div>
                    <div className="marcar">
                      <button className={`veio ${m === 'presente' ? 'sel' : ''}`} onClick={() => marcar(l, 'presente')} aria-pressed={m === 'presente'}>✓ Veio</button>
                      <button className={`faltou ${m === 'falta' ? 'sel' : ''}`} onClick={() => marcar(l, 'falta')} aria-pressed={m === 'falta'}>✕ Faltou</button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Secao>

        <Secao titulo="Frentes de serviço" acao={<button className="link" onClick={() => goto('frentes')}>Ver todas</button>}>
          {d.frentes.length === 0
            ? <Vazio icone="frentes" titulo="Nenhuma frente cadastrada" texto="Crie as frentes desta obra para acompanhar o que já foi feito." />
            : <div className="lista">{d.frentes.slice(0, 4).map((f) => <CartaoFrente key={f.id} f={f} />)}</div>}
        </Secao>
      </div>
      {pendentes.length === 0 && linhas.length > 0 && <div className="alerta ok-alerta"><Pill tom="ok">Tudo marcado</Pill> A presença de hoje está completa.</div>}
    </>
  )
}
