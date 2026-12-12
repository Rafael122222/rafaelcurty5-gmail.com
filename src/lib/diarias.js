// Regras puras da diária. A conta do pagamento de sexta mora aqui, e só aqui.

export const DIAS_SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

// Data 'AAAA-MM-DD' sem passar por UTC (toISOString pula um dia no fuso do Brasil).
export function paraTexto(d) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${dia}`
}

export function deTexto(t) {
  const [a, m, d] = t.split('-').map(Number)
  return new Date(a, m - 1, d)
}

// Semana de pagamento: de segunda a sábado da semana da data informada.
// Domingo pertence à semana que acabou de fechar.
export function semanaDe(dataTexto) {
  const d = deTexto(dataTexto)
  const dow = d.getDay() // 0 = domingo
  const voltar = dow === 0 ? 6 : dow - 1
  const seg = new Date(d.getFullYear(), d.getMonth(), d.getDate() - voltar)
  const dias = DIAS_SEMANA.map((_, i) => paraTexto(new Date(seg.getFullYear(), seg.getMonth(), seg.getDate() + i)))
  return { inicio: dias[0], fim: dias[5], dias }
}

// Dias trabalhados = presenças marcadas como 'presente' dentro da semana.
export function diasTrabalhados(presencas, colaboradorId, semana) {
  return presencas.filter(
    (p) => p.colaborador_id === colaboradorId && p.status === 'presente' && semana.dias.includes(p.data),
  ).length
}

// Valor a pagar = diária da função × dias trabalhados. Sem meia diária na v1.
export function totalAPagar(diaria, dias) {
  return Math.round(diaria * dias * 100) / 100
}

// Fechamento da semana: uma linha por diarista ativo, com dias, diária, total e se já foi pago.
// Quem é de carteira assinada (CLT) não entra: o sistema só conta essas pessoas.
export function resumoSemana({ colaboradores, funcoes, presencas, pagamentos, semana }) {
  const diariaDe = Object.fromEntries(funcoes.map((f) => [f.id, f]))
  return colaboradores
    .filter((c) => c.ativo && c.vinculo === 'diarista')
    .map((c) => {
      const funcao = diariaDe[c.funcao_id]
      const dias = diasTrabalhados(presencas, c.id, semana)
      const porDia = semana.dias.map((d) => presencas.find((p) => p.colaborador_id === c.id && p.data === d)?.status ?? null)
      const pago = pagamentos.some((p) => p.colaborador_id === c.id && p.semana_inicio === semana.inicio)
      return { colaborador: c, funcao: funcao?.nome ?? '—', diaria: funcao?.diaria ?? 0, dias, porDia, total: totalAPagar(funcao?.diaria ?? 0, dias), pago }
    })
}

export function brl(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 2 })
}

// "sexta-feira, 11 de dezembro"
export function dataPorExtenso(texto) {
  return deTexto(texto).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
}

// Totais do fechamento. "Falta pagar" é o número que importa na sexta.
export function totaisSemana(linhas) {
  const total = linhas.reduce((s, l) => s + l.total, 0)
  const pago = linhas.filter((l) => l.pago).reduce((s, l) => s + l.total, 0)
  return { total, pago, falta: total - pago, pessoasPagas: linhas.filter((l) => l.pago).length }
}

// Texto pronto para colar no WhatsApp. Só diaristas com valor a receber entram.
export function textoResumo({ obraNome, semana, linhas }) {
  const curta = (t) => t.slice(8, 10) + '/' + t.slice(5, 7)
  const comValor = linhas.filter((l) => l.total > 0)
  const t = totaisSemana(comValor)
  const corpo = comValor.map((l) =>
    `• ${l.colaborador.nome} (${l.funcao}): ${l.dias} ${l.dias === 1 ? 'dia' : 'dias'} × ${brl(l.diaria)} = ${brl(l.total)}${l.pago ? ' ✓ pago' : ''}`)
  return [
    `*${obraNome}* — semana ${curta(semana.inicio)} a ${curta(semana.fim)}`,
    '',
    ...corpo,
    '',
    `Total: ${brl(t.total)}`,
    `Falta pagar: ${brl(t.falta)}`,
  ].join('\n')
}
