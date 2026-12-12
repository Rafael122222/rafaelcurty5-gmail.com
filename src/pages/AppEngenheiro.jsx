import { useState } from 'react'
import { useObra } from '../lib/ObraContext'
import { rotuloSituacao, SITUACOES_OBRA } from '../lib/obras'
import { Icon, Pill, Folha, Toast } from '../components'
import Hoje from '../screens/hoje'
import Fechamento from '../screens/fechamento'
import Concreto from '../screens/concreto'
import Frentes from '../screens/frentes'
import Materiais from '../screens/materiais'
import Colaboradores from '../screens/colaboradores'
import Obras from '../screens/obras'
import Mais from '../screens/mais'

// Menu: no celular a barra inferior tem no máximo 5 itens (o resto fica em "Mais");
// no computador o menu lateral mostra tudo.
const TELAS = {
  hoje: { rotulo: 'Hoje', icone: 'hoje', titulo: 'Hoje', Tela: Hoje },
  fechamento: { rotulo: 'Fechamento', icone: 'fechamento', titulo: 'Fechamento da semana', Tela: Fechamento },
  concreto: { rotulo: 'Concreto', icone: 'concreto', titulo: 'Concretagens', Tela: Concreto },
  frentes: { rotulo: 'Frentes', icone: 'frentes', titulo: 'Frentes de serviço', Tela: Frentes },
  materiais: { rotulo: 'Materiais', icone: 'materiais', titulo: 'Materiais', Tela: Materiais },
  colaboradores: { rotulo: 'Colaboradores', icone: 'pessoas', titulo: 'Colaboradores', Tela: Colaboradores },
  obras: { rotulo: 'Obras', icone: 'obras', titulo: 'Obras', Tela: Obras },
  mais: { rotulo: 'Mais', icone: 'mais', titulo: 'Mais', Tela: Mais },
}
const MENU_CELULAR = ['hoje', 'fechamento', 'concreto', 'frentes', 'mais']
const MENU_LATERAL = ['hoje', 'fechamento', 'concreto', 'frentes', 'materiais', 'colaboradores', 'obras']
const DENTRO_DE_MAIS = ['materiais', 'colaboradores', 'obras', 'mais']

export default function AppEngenheiro() {
  const { obras, obra, obraId, trocarObra } = useObra()
  const [route, setRoute] = useState({ screen: 'hoje', params: {} })
  const [escolhendo, setEscolhendo] = useState(false)
  const goto = (screen, params = {}) => { setRoute({ screen, params }); window.scrollTo(0, 0) }

  const tela = TELAS[route.screen]
  const ativoCelular = DENTRO_DE_MAIS.includes(route.screen) ? 'mais' : route.screen

  const escolher = (id) => { setEscolhendo(false); if (id !== obraId) trocarObra(id) }

  return (
    <div className="app">
      <aside className="lateral">
        <div className="marca"><i>MO</i> Minha Obra</div>
        <nav>
          {MENU_LATERAL.map((k) => (
            <button key={k} className={route.screen === k ? 'ativo' : ''} aria-current={route.screen === k ? 'page' : undefined} onClick={() => goto(k)}>
              <Icon nome={TELAS[k].icone} /><span>{TELAS[k].rotulo}</span>
            </button>
          ))}
        </nav>
        <div className="rodape">Engenheiro responsável<br />Dados de exemplo · nada é gravado</div>
      </aside>

      <div className="coluna">
        {/* SELETOR DE OBRA: sempre visível, diz em qual obra você está */}
        <div className="barra-obra">
          <button className="seletor-obra" onClick={() => setEscolhendo(true)} aria-label={`Obra atual: ${obra.nome}. Trocar de obra`}>
            <span className="codigo">{obra.codigo}</span>
            <span className="nome-obra"><small>Obra</small>{obra.nome}</span>
            <span className="trocar"><Icon nome="trocar" tam={22} /><span className="trocar-txt">Trocar</span></span>
          </button>
        </div>

        <main className="conteudo">
          <h1 className="titulo-tela">{tela.titulo}</h1>
          {/* key={obraId}: trocar de obra remonta a tela e busca tudo de novo, só da obra nova */}
          <div key={obraId}>
            <tela.Tela goto={goto} params={route.params} />
          </div>
          <p className="aviso-prev">Dados de exemplo, inventados · nada aqui é gravado ainda</p>
        </main>
      </div>

      <nav className="barra">
        {MENU_CELULAR.map((k) => (
          <button key={k} className={ativoCelular === k ? 'ativo' : ''} aria-current={ativoCelular === k ? 'page' : undefined} onClick={() => goto(k)}>
            <Icon nome={TELAS[k].icone} tam={26} /><span>{TELAS[k].rotulo}</span>
          </button>
        ))}
      </nav>

      <Folha aberta={escolhendo} onFechar={() => setEscolhendo(false)} titulo="Em qual obra você está?">
        <div className="lista">
          {obras.map((o) => (
            <button key={o.id} className={`opcao-obra ${o.id === obraId ? 'atual' : ''}`} onClick={() => escolher(o.id)}>
              <span className="codigo">{o.codigo}</span>
              <span className="info"><b>{o.nome}</b><small>{o.endereco}</small></span>
              <Pill tom={SITUACOES_OBRA[o.situacao]?.tom}>{rotuloSituacao(o.situacao)}</Pill>
            </button>
          ))}
        </div>
      </Folha>
      <Toast />
    </div>
  )
}
