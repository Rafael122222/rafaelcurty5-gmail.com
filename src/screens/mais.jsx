import { Icon } from '../components'

const ITENS = [
  { tela: 'materiais', icone: 'materiais', titulo: 'Materiais', texto: 'Estoque do canteiro e o que está acabando' },
  { tela: 'colaboradores', icone: 'pessoas', titulo: 'Colaboradores', texto: 'Equipe, funções e vínculo' },
  { tela: 'obras', icone: 'obras', titulo: 'Obras', texto: 'Cadastro das obras e troca de obra' },
]

export default function Mais({ goto }) {
  return (
    <div className="lista">
      {ITENS.map((i) => (
        <button key={i.tela} className="cartao item-mais" onClick={() => goto(i.tela)}>
          <span className="ico-mais"><Icon nome={i.icone} /></span>
          <span className="info"><b>{i.titulo}</b><small>{i.texto}</small></span>
          <Icon nome="seta" />
        </button>
      ))}
    </div>
  )
}
