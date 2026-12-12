import { useEffect, useState } from 'react'
import { listarColaboradores, listarFuncoes, listarPresencas, listarPagamentos, registrarPagamento, desfazerPagamento, hoje } from '../lib/dados'
import { resumoSemana, semanaDe, brl, DIAS_SEMANA, deTexto, totaisSemana, textoResumo } from '../lib/diarias'
import { useObra } from '../lib/ObraContext'
import { Kpi, Secao, Pill, Icon, Vazio, Carregando, Erro, toast } from '../components'

const curta = (t) => deTexto(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })

export default function Fechamento({ goto }) {
  const { obra } = useObra()
  const [d, setD] = useState(null)
  const [erro, setErro] = useState(null)
  const semana = semanaDe(hoje())

  const carregar = async () => {
    const r = await Promise.all([listarColaboradores(), listarFuncoes(), listarPresencas(), listarPagamentos()])
    const falhou = r.find((x) => x.erro)
    if (falhou) return setErro(falhou.erro)
    const [colaboradores, funcoes, presencas, pagamentos] = r.map((x) => x.data)
    setD({ colaboradores, funcoes, presencas, pagamentos })
  }
  useEffect(() => { carregar() }, [])

  if (erro) return <Erro mensagem={erro} />
  if (!d) return <Carregando />

  const linhas = resumoSemana({ ...d, semana })
  if (linhas.length === 0) {
    return <Vazio icone="fechamento" titulo="Nenhum diarista nesta obra" texto="Quando a equipe estiver cadastrada, o fechamento da semana aparece aqui pronto." botao="Cadastrar a equipe" onClick={() => goto('colaboradores')} />
  }
  const { total, pago, falta, pessoasPagas } = totaisSemana(linhas)
  const ordenadas = [...linhas].sort((a, b) => a.pago - b.pago || a.colaborador.nome.localeCompare(b.colaborador.nome))

  const pagar = async (l) => {
    const { erro: e } = await registrarPagamento({ colaborador_id: l.colaborador.id, semana_inicio: semana.inicio, valor: l.total })
    if (e) return toast(e)
    toast(`${l.colaborador.nome.split(' ')[0]}: ${brl(l.total)} pago`)
    carregar()
  }
  const desfazer = async (l) => {
    const { erro: e } = await desfazerPagamento({ colaborador_id: l.colaborador.id, semana_inicio: semana.inicio })
    if (e) return toast(e)
    toast('Pagamento desfeito')
    carregar()
  }

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoResumo({ obraNome: obra.nome, semana, linhas }))
      toast('Resumo copiado: é só colar no WhatsApp')
    } catch {
      toast('Não deu para copiar neste navegador')
    }
  }

  return (
    <>
      <p className="subtitulo">Semana de {curta(semana.inicio)} a {curta(semana.fim)}</p>
      <div className="kpis">
        <Kpi destaque rotulo="Total da semana" valor={brl(total)} extra={`${linhas.length} diaristas · ${linhas.reduce((s, l) => s + l.dias, 0)} diárias`} />
        <Kpi rotulo="Já pago" valor={brl(pago)} extra={`${pessoasPagas} de ${linhas.length} pessoas`} />
        <Kpi rotulo="Falta pagar" valor={brl(falta)} extra={falta ? 'pagar hoje' : 'tudo pago ✓'} />
      </div>
      <Secao titulo="Diaristas" acao={<button className="link" onClick={copiar}>Copiar resumo</button>}>
        <div className="lista grade-cartoes">
          {ordenadas.map((l) => {
            const falta = l.porDia.slice(0, 5).includes(null)
            return (
              <div key={l.colaborador.id} className="cartao pag">
                <div className="topo-cartao">
                  <div><div className="nome">{l.colaborador.nome}</div><div className="sub">{l.funcao} · {brl(l.diaria)}/dia</div></div>
                  {l.pago ? <Pill tom="ok">Pago</Pill> : falta ? <Pill tom="atencao">Falta marcar dia</Pill> : <Pill tom="critico">A pagar</Pill>}
                </div>
                <div className="total num">{brl(l.total)}</div>
                <div className="conta">{l.dias} {l.dias === 1 ? 'dia' : 'dias'} × {brl(l.diaria)}</div>
                <div className="dias">
                  {DIAS_SEMANA.map((nome, i) => (
                    <span key={nome} className={l.porDia[i] === 'presente' ? 'v' : l.porDia[i] === 'falta' ? 'f' : ''}>{nome}</span>
                  ))}
                </div>
                <div className="acoes">
                  {l.pago
                    ? <button className="btn sec cheio" onClick={() => desfazer(l)}>Desfazer pagamento</button>
                    : <button className="btn prim cheio" onClick={() => pagar(l)}><Icon nome="check" tam={22} />Marcar como pago</button>}
                </div>
              </div>
            )
          })}
        </div>
      </Secao>
    </>
  )
}
