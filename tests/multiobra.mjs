// MULTI-OBRA: nenhuma busca pode misturar obras. Este teste troca de obra e confere
// que não sobra nenhuma linha da obra anterior, em toda função de lançamento.
import { escolherObraInicial, daObra } from '../src/lib/obras.js'
import * as dados from '../src/lib/dados.js'

let ok = 0
let tot = 0
function conferir(descricao, real, esperado) {
  tot++
  if (JSON.stringify(real) === JSON.stringify(esperado)) ok++
  else console.log(`  ✗ ${descricao}\n     esperado: ${JSON.stringify(esperado)}\n     veio:     ${JSON.stringify(real)}`)
}

const obras = [
  { id: 'x', situacao: 'concluida' },
  { id: 'y', situacao: 'em_andamento' },
]
conferir('abre na obra guardada, se ela existe', escolherObraInicial(obras, 'x'), 'x')
conferir('obra guardada que sumiu cai na primeira em andamento', escolherObraInicial(obras, 'apagada'), 'y')
conferir('sem nada guardado, primeira em andamento', escolherObraInicial(obras, null), 'y')
conferir('sem obras, nenhuma', escolherObraInicial([], 'x'), null)

let bloqueou = false
try { daObra([{ obra_id: 'x' }], null) } catch { bloqueou = true }
conferir('sem obra escolhida, o filtro recusa em vez de trazer tudo', bloqueou, true)

const LANCAMENTOS = ['listarColaboradores', 'listarPresencas', 'listarPagamentos', 'listarFrentes', 'listarConcretagens', 'listarMateriais']

dados.definirObraAtual(null)
const semObra = await dados.listarColaboradores()
conferir('camada de dados sem obra devolve erro, não dado', [semObra.data, typeof semObra.erro], [null, 'string'])

const { data: todas } = await dados.listarObras()
conferir('existem duas obras de exemplo', todas.length, 2)

for (const obra of todas) {
  dados.definirObraAtual(obra.id)
  for (const fn of LANCAMENTOS) {
    const { data, erro } = await dados[fn]()
    const intrusos = (data ?? []).filter((linha) => linha.obra_id !== obra.id).length
    conferir(`${fn} na obra ${obra.codigo}: só linhas dela`, [erro, intrusos], [null, 0])
  }
}

// As duas obras precisam ser diferentes, senão o teste acima não prova nada.
dados.definirObraAtual(todas[0].id)
const a = (await dados.listarColaboradores()).data.map((c) => c.id)
dados.definirObraAtual(todas[1].id)
const b = (await dados.listarColaboradores()).data.map((c) => c.id)
conferir('equipes das duas obras não se repetem', a.some((id) => b.includes(id)), false)

// Gravar numa obra com colaborador da outra é recusado.
dados.definirObraAtual(todas[1].id)
const cruzado = await dados.salvarPresenca({ colaborador_id: a[0], data: '2026-12-11', status: 'presente' })
conferir('presença com colaborador de outra obra é recusada', typeof cruzado.erro, 'string')

// Revisão de 12/12: pagamento sem trava de obra e sem trava de clique duplo.
const pagCruzado = await dados.registrarPagamento({ colaborador_id: a[0], semana_inicio: '2026-12-07', valor: 100 })
conferir('pagamento com colaborador de outra obra é recusado', typeof pagCruzado.erro, 'string')

const quem = b[0]
const contar = async () => (await dados.listarPagamentos()).data.filter((p) => p.colaborador_id === quem && p.semana_inicio === '2026-12-07').length
await dados.desfazerPagamento({ colaborador_id: quem, semana_inicio: '2026-12-07' })
const primeiro = await dados.registrarPagamento({ colaborador_id: quem, semana_inicio: '2026-12-07', valor: 100 })
const segundo = await dados.registrarPagamento({ colaborador_id: quem, semana_inicio: '2026-12-07', valor: 100 })
conferir('clique duplo em Marcar como pago grava um pagamento só', [primeiro.erro, typeof segundo.erro, await contar()], [null, 'string', 1])
await dados.desfazerPagamento({ colaborador_id: quem, semana_inicio: '2026-12-07' })

console.log(`${ok}/${tot} — multiobra`)
process.exit(ok === tot ? 0 : 1)
