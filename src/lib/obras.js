// Regras puras sobre OBRA. Sem React, sem banco, sem window: roda no Node e tem teste.

export const SITUACOES_OBRA = {
  em_andamento: { rotulo: 'Em andamento', tom: 'ok' },
  parada: { rotulo: 'Parada', tom: 'atencao' },
  concluida: { rotulo: 'Concluída', tom: 'neutro' },
}

export const rotuloSituacao = (s) => SITUACOES_OBRA[s]?.rotulo ?? s

// Chave onde a obra escolhida fica guardada no aparelho.
export const CHAVE_OBRA_ATUAL = 'minhaobra:obra_atual'

// Decide em qual obra o app abre: a última escolhida, se ela ainda existir;
// senão a primeira em andamento; senão a primeira da lista.
export function escolherObraInicial(obras, idGuardado) {
  if (!obras || obras.length === 0) return null
  if (idGuardado && obras.some((o) => o.id === idGuardado)) return idGuardado
  const andamento = obras.find((o) => o.situacao === 'em_andamento')
  return (andamento ?? obras[0]).id
}

// Filtro único por obra. Toda lista do app passa por aqui na camada de dados.
export function daObra(lista, obraId) {
  if (!obraId) throw new Error('Nenhuma obra escolhida: a busca foi bloqueada para não misturar obras.')
  return lista.filter((item) => item.obra_id === obraId)
}
