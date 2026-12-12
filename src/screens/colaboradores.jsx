import { useEffect, useState } from 'react'
import { listarColaboradores, listarFuncoes } from '../lib/dados'
import { brl } from '../lib/diarias'
import { Kpi, Secao, Pill, Vazio, Carregando, Erro, toast, iniciais } from '../components'

export default function Colaboradores() {
  const [d, setD] = useState(null)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    Promise.all([listarColaboradores(), listarFuncoes()]).then(([c, f]) => {
      if (c.erro || f.erro) return setErro(c.erro || f.erro)
      setD({ colaboradores: c.data, funcoes: f.data })
    })
  }, [])

  if (erro) return <Erro mensagem={erro} />
  if (!d) return <Carregando />
  if (d.colaboradores.length === 0) {
    return <Vazio icone="pessoas" titulo="Nenhum colaborador nesta obra" texto="Cadastre quem trabalha aqui, com a função e o vínculo." botao="Cadastrar o primeiro" onClick={() => toast('O cadastro completo chega na Fase 1')} />
  }
  const funcao = Object.fromEntries(d.funcoes.map((f) => [f.id, f]))
  const ativos = d.colaboradores.filter((c) => c.ativo).sort((a, b) => a.nome.localeCompare(b.nome))
  const clt = ativos.filter((c) => c.vinculo === 'clt').length

  return (
    <>
      <div className="kpis">
        <Kpi destaque rotulo="Pessoas nesta obra" valor={ativos.length} extra="ativas" />
        <Kpi rotulo="Diaristas" valor={ativos.length - clt} />
        <Kpi rotulo="Carteira assinada" valor={clt} />
      </div>
      <Secao titulo="Equipe" acao={<button className="link" onClick={() => toast('O cadastro completo chega na Fase 1')}>+ Colaborador</button>}>
        <div className="lista grade-cartoes">
          {ativos.map((c) => (
            <div key={c.id} className="cartao">
              <div className="pessoa">
                <div className="ini">{iniciais(c.nome)}</div>
                <div className="info"><div className="nome">{c.nome}</div>
                  <div className="sub">{funcao[c.funcao_id]?.nome}{c.vinculo === 'diarista' ? ` · ${brl(funcao[c.funcao_id]?.diaria ?? 0)}/dia` : ''}</div></div>
                <Pill tom={c.vinculo === 'clt' ? 'neutro' : 'ok'}>{c.vinculo === 'clt' ? 'CLT' : 'Diarista'}</Pill>
              </div>
            </div>
          ))}
        </div>
      </Secao>
    </>
  )
}
