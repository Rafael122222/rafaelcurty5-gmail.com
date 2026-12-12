// Regras das notas de concreto: o volume do mês tem que bater com a cobrança da concreteira.
import { resumoDoMes, nomeDoMes } from '../src/lib/concreto.js'

let ok = 0
let tot = 0
function conferir(descricao, real, esperado) {
  tot++
  if (JSON.stringify(real) === JSON.stringify(esperado)) ok++
  else console.log(`  ✗ ${descricao}\n     esperado: ${JSON.stringify(esperado)}\n     veio:     ${JSON.stringify(real)}`)
}

const notas = [
  { data: '2026-12-10', volume_m3: 8.0 },
  { data: '2026-12-02', volume_m3: 10.5 },
  { data: '2026-11-28', volume_m3: 12.0 }, // mês anterior: não entra
  { data: '2026-12-04', volume_m3: 0.1 },
  { data: '2026-12-05', volume_m3: 0.2 },
]
const r = resumoDoMes(notas, '2026-12-10')
conferir('só notas do mesmo mês entram', r.notas.length, 4)
conferir('volume somado sem erro de vírgula (0,1 + 0,2)', r.volume, 18.8)
conferir('mês sem nota dá zero', resumoDoMes(notas, '2027-01-05').volume, 0)
conferir('nome do mês por extenso', nomeDoMes('2026-12-10'), 'dezembro')

console.log(`${ok}/${tot} — concreto`)
process.exit(ok === tot ? 0 : 1)
