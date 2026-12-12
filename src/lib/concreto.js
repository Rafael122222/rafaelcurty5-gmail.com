// Regras puras das notas de concreto.

// Notas do mesmo mês (AAAA-MM) da data informada, e o volume somado.
export function resumoDoMes(notas, dataTexto) {
  const mes = dataTexto.slice(0, 7)
  const doMes = notas.filter((n) => n.data.slice(0, 7) === mes)
  const volume = Math.round(doMes.reduce((s, n) => s + n.volume_m3, 0) * 10) / 10
  return { mes, notas: doMes, volume }
}

export function nomeDoMes(dataTexto) {
  const [a, m] = dataTexto.split('-').map(Number)
  return new Date(a, m - 1, 1).toLocaleDateString('pt-BR', { month: 'long' })
}
