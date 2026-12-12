// A conta do pagamento de sexta. Build e lint não pegam conta errada: este teste pega.
import { semanaDe, diasTrabalhados, totalAPagar, resumoSemana, totaisSemana, textoResumo } from '../src/lib/diarias.js'

let ok = 0
let tot = 0
function conferir(descricao, real, esperado) {
  tot++
  if (JSON.stringify(real) === JSON.stringify(esperado)) ok++
  else console.log(`  ✗ ${descricao}\n     esperado: ${JSON.stringify(esperado)}\n     veio:     ${JSON.stringify(real)}`)
}

const sem = semanaDe('2026-12-11') // sexta
conferir('semana vai de segunda a sábado', [sem.inicio, sem.fim], ['2026-12-07', '2026-12-12'])
conferir('domingo pertence à semana que fechou', semanaDe('2026-12-13').inicio, '2026-12-07')
conferir('segunda abre semana nova', semanaDe('2026-12-14').inicio, '2026-12-14')
conferir('virada de mês não pula dia', semanaDe('2026-12-01').inicio, '2026-11-30')

// Exemplos do próprio engenheiro: oficial R$ 170 × 5 = 850; × 2 = 340.
conferir('oficial 5 dias = R$ 850', totalAPagar(170, 5), 850)
conferir('oficial 2 dias = R$ 340', totalAPagar(170, 2), 340)
conferir('ajudante sem dia = 0', totalAPagar(100, 0), 0)

const presencas = [
  { colaborador_id: 'a', data: '2026-12-07', status: 'presente' },
  { colaborador_id: 'a', data: '2026-12-08', status: 'falta' },
  { colaborador_id: 'a', data: '2026-12-09', status: 'presente' },
  { colaborador_id: 'a', data: '2026-12-04', status: 'presente' }, // semana anterior: não conta
  { colaborador_id: 'b', data: '2026-12-07', status: 'presente' },
]
conferir('falta e semana anterior não contam', diasTrabalhados(presencas, 'a', sem), 2)

const linhas = resumoSemana({
  colaboradores: [
    { id: 'a', nome: 'A', funcao_id: 'of', vinculo: 'diarista', ativo: true },
    { id: 'b', nome: 'B', funcao_id: 'aj', vinculo: 'diarista', ativo: true },
    { id: 'c', nome: 'C', funcao_id: 'of', vinculo: 'clt', ativo: true },
  ],
  funcoes: [{ id: 'of', nome: 'Oficial', diaria: 170 }, { id: 'aj', nome: 'Ajudante', diaria: 100 }],
  presencas,
  pagamentos: [{ colaborador_id: 'b', semana_inicio: '2026-12-07' }],
  semana: sem,
})
conferir('CLT não entra no fechamento', linhas.map((l) => l.colaborador.id), ['a', 'b'])
conferir('total usa a diária da função', linhas.map((l) => l.total), [340, 100])
conferir('pagamento da semana marca como pago', linhas.map((l) => l.pago), [false, true])

// Bug da varredura de 11/12: "A pagar" somava quem já tinha sido pago.
conferir('falta pagar desconta quem já foi pago', totaisSemana(linhas), { total: 440, pago: 100, falta: 340, pessoasPagas: 1 })
conferir('sem ninguém, tudo zero', totaisSemana([]), { total: 0, pago: 0, falta: 0, pessoasPagas: 0 })

// brl() usa espaço fixo (\u00a0) depois do R$; o teste compara com espaço comum.
const texto = textoResumo({ obraNome: 'Obra Teste', semana: sem, linhas }).replaceAll('\u00a0', ' ')
conferir('resumo traz obra e semana no topo', texto.split('\n')[0], '*Obra Teste* — semana 07/12 a 12/12')
conferir('resumo mostra a conta de cada um', texto.includes('A (Oficial): 2 dias × R$ 170 = R$ 340'), true)
conferir('resumo marca quem já foi pago', texto.includes('B (Ajudante): 1 dia × R$ 100 = R$ 100 ✓ pago'), true)
conferir('resumo fecha com o que falta pagar', texto.split('\n').at(-1), 'Falta pagar: R$ 340')

console.log(`${ok}/${tot} — diarias`)
process.exit(ok === tot ? 0 : 1)
