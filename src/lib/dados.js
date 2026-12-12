// CAMADA DE DADOS — a única porta de entrada dos dados do app.
// Nenhuma tela busca dado direto: todas chamam as funções daqui.
//
// MULTI-OBRA: a obra atual é guardada aqui dentro (definirObraAtual) e toda função
// de lançamento filtra por ela. As telas não passam obra_id, então nenhuma consegue
// esquecer o filtro. Sem obra escolhida, a busca é recusada em vez de trazer tudo.
//
// Por enquanto lê os dados de exemplo (USAR_MOCK = true). Na etapa do banco, só o
// miolo destas funções muda para o Supabase; nenhuma tela precisa mudar.
import {
  DATA_HOJE, mockObras, mockFuncoes, mockColaboradores, mockPresencas,
  mockPagamentos, mockFrentes, mockConcretagens, mockMateriais,
} from './mockData.js'
import { daObra } from './obras.js'

export const USAR_MOCK = true

// Cópias em memória: a prévia deixa marcar presença e pagamento, mas nada é gravado.
const db = {
  obras: structuredClone(mockObras),
  funcoes: structuredClone(mockFuncoes),
  colaboradores: structuredClone(mockColaboradores),
  presencas: structuredClone(mockPresencas),
  pagamentos: structuredClone(mockPagamentos),
  frentes: structuredClone(mockFrentes),
  concretagens: structuredClone(mockConcretagens),
  materiais: structuredClone(mockMateriais),
}

let obraAtualId = null
export const definirObraAtual = (id) => { obraAtualId = id }
export const obraAtual = () => obraAtualId

const ok = (data) => Promise.resolve({ data, erro: null })
const falha = (erro) => Promise.resolve({ data: null, erro })

// Toda leitura de lançamento passa por aqui: filtra pela obra atual.
function daObraAtual(tabela) {
  try {
    return ok(structuredClone(daObra(db[tabela], obraAtualId)))
  } catch (e) {
    return falha(e.message)
  }
}

// Data de hoje. Com os dados de exemplo, é fixa na semana deles.
export const hoje = () => DATA_HOJE

// ---------- obras (cadastro geral, não é lançamento) ----------
export const listarObras = () => ok(structuredClone(db.obras))

// ---------- catálogos ----------
export const listarFuncoes = () => ok(structuredClone(db.funcoes))

// ---------- lançamentos: sempre da obra atual ----------
export const listarColaboradores = () => daObraAtual('colaboradores')
export const listarPresencas = () => daObraAtual('presencas')
export const listarPagamentos = () => daObraAtual('pagamentos')
export const listarFrentes = () => daObraAtual('frentes')
export const listarConcretagens = () => daObraAtual('concretagens')
export const listarMateriais = () => daObraAtual('materiais')

export function salvarPresenca({ colaborador_id, data, status }) {
  if (!obraAtualId) return falha('Nenhuma obra escolhida.')
  const colab = db.colaboradores.find((x) => x.id === colaborador_id)
  if (!colab || colab.obra_id !== obraAtualId) return falha('Este colaborador não é desta obra.')
  const existente = db.presencas.find((p) => p.colaborador_id === colaborador_id && p.data === data)
  if (existente) existente.status = status
  else db.presencas.push({ id: `p-${Date.now()}`, obra_id: obraAtualId, colaborador_id, data, status })
  return ok(true)
}

export function registrarPagamento({ colaborador_id, semana_inicio, valor }) {
  if (!obraAtualId) return falha('Nenhuma obra escolhida.')
  const colab = db.colaboradores.find((x) => x.id === colaborador_id)
  if (!colab || colab.obra_id !== obraAtualId) return falha('Este colaborador não é desta obra.')
  // Clique duplo não pode virar dois pagamentos da mesma semana.
  const jaPago = db.pagamentos.some((p) => p.colaborador_id === colaborador_id && p.semana_inicio === semana_inicio)
  if (jaPago) return falha('O pagamento desta semana já estava registrado.')
  db.pagamentos.push({ id: `pg-${Date.now()}`, obra_id: obraAtualId, colaborador_id, semana_inicio, valor, pago_em: DATA_HOJE })
  return ok(true)
}

export function desfazerPagamento({ colaborador_id, semana_inicio }) {
  if (!obraAtualId) return falha('Nenhuma obra escolhida.')
  db.pagamentos = db.pagamentos.filter(
    (p) => !(p.obra_id === obraAtualId && p.colaborador_id === colaborador_id && p.semana_inicio === semana_inicio),
  )
  return ok(true)
}
