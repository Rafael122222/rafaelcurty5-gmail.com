// DADOS DE EXEMPLO — tudo inventado. Nenhuma obra, cliente ou pessoa real.
// Os nomes de campo são os mesmos que as tabelas do banco vão ter, para a troca ser só de fonte.
// As duas obras são diferentes de propósito (equipes, notas, a segunda sem materiais):
// é isso que faz aparecer cedo qualquer tela que mistura obras ou esquece o filtro.

export const DATA_HOJE = '2026-12-11' // sexta-feira, dia de pagamento

export const mockObras = [
  {
    id: 'obra-vv', nome: 'Galpões Vale Verde', codigo: 'VV',
    endereco: 'Rod. BR-262, km 14, Viana – ES', cliente: 'Vale Verde Empreendimentos (fictício)',
    data_inicio: '2026-03-02', data_meta: '2027-06-30', situacao: 'em_andamento',
  },
  {
    id: 'obra-rm', nome: 'Residencial Mirante', codigo: 'RM',
    endereco: 'Rua das Palmeiras, 410, Campo Grande, Cariacica – ES', cliente: 'Mirante Incorporadora (fictício)',
    data_inicio: '2025-11-10', data_meta: '2028-02-28', situacao: 'em_andamento',
  },
]

export const mockFuncoes = [
  { id: 'f-ajud', nome: 'Ajudante', diaria: 100 },
  { id: 'f-meio', nome: 'Meio-oficial', diaria: 130 },
  { id: 'f-ofic', nome: 'Oficial', diaria: 170 },
  { id: 'f-arma', nome: 'Armador', diaria: 170 },
  { id: 'f-carp', nome: 'Carpinteiro', diaria: 170 },
  { id: 'f-enca', nome: 'Encarregado', diaria: 230 },
]

const c = (id, obra_id, nome, funcao_id, vinculo = 'diarista') => ({ id, obra_id, nome, funcao_id, vinculo, ativo: true })

export const mockColaboradores = [
  c('c01', 'obra-vv', 'Antônio Ferreira', 'f-ofic'),
  c('c02', 'obra-vv', 'Carlos Henrique Souza', 'f-arma'),
  c('c03', 'obra-vv', 'Edvaldo Nascimento', 'f-ajud'),
  c('c04', 'obra-vv', 'Gilberto Rocha', 'f-carp'),
  c('c05', 'obra-vv', 'José Ricardo Lima', 'f-ajud'),
  c('c06', 'obra-vv', 'Luiz Fernando Alves', 'f-meio'),
  c('c07', 'obra-vv', 'Marcos Vinícius Pereira', 'f-ajud'),
  c('c08', 'obra-vv', 'Paulo Sérgio Santos', 'f-ofic'),
  c('c09', 'obra-vv', 'Wellington Costa', 'f-ajud'),
  c('c10', 'obra-vv', 'Sandra Moreira', 'f-enca', 'clt'),
  c('c11', 'obra-vv', 'Rogério Antunes', 'f-ofic', 'clt'),
  c('c21', 'obra-rm', 'Adriano Matos', 'f-enca'),
  c('c22', 'obra-rm', 'Bruno Oliveira', 'f-ofic'),
  c('c23', 'obra-rm', 'Cleiton Barbosa', 'f-ajud'),
  c('c24', 'obra-rm', 'Diego Martins', 'f-arma'),
  c('c25', 'obra-rm', 'Fábio Gomes', 'f-ajud'),
  c('c26', 'obra-rm', 'Renato Silva', 'f-carp'),
  c('c27', 'obra-rm', 'Thiago Lopes', 'f-ofic', 'clt'),
]

// Presença da semana 07 a 12/12. Cada letra é um dia (seg..sex): P presente, F falta, - não marcado.
const SEMANA = ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11']
const PADRAO = {
  c01: 'PPPP-', c02: 'PPPPP', c03: 'PFPP-', c04: 'PPPPP', c05: 'PPFPP',
  c06: 'PPPP-', c07: 'PPPPP', c08: 'FFPPP', c09: 'PPPPP',
  c21: 'PPPPP', c22: 'PPPPP', c23: 'PPPP-', c24: 'PPFPP', c25: 'PPPPP', c26: 'PPPP-',
}
export const mockPresencas = Object.entries(PADRAO).flatMap(([colab, letras]) => {
  const obra_id = mockColaboradores.find((x) => x.id === colab).obra_id
  return [...letras].flatMap((l, i) =>
    l === '-' ? [] : [{ id: `p-${colab}-${i}`, obra_id, colaborador_id: colab, data: SEMANA[i], status: l === 'P' ? 'presente' : 'falta' }],
  )
})

// Pagamentos já feitos nesta semana.
export const mockPagamentos = [
  { id: 'pg1', obra_id: 'obra-vv', colaborador_id: 'c04', semana_inicio: '2026-12-07', valor: 850, pago_em: '2026-12-11' },
  { id: 'pg2', obra_id: 'obra-vv', colaborador_id: 'c07', semana_inicio: '2026-12-07', valor: 500, pago_em: '2026-12-11' },
]

export const mockFrentes = [
  { id: 'fr1', obra_id: 'obra-vv', nome: 'Pilares – Galpão 2', etapa: 'Estrutura', feitos: 18, total: 32, unidade: 'pilares', situacao: 'atencao', nota: '2 dias atrasado' },
  { id: 'fr2', obra_id: 'obra-vv', nome: 'Vigas baldrame – Galpão 3', etapa: 'Fundação', feitos: 24, total: 24, unidade: 'vigas', situacao: 'ok', nota: 'Concluída' },
  { id: 'fr3', obra_id: 'obra-vv', nome: 'Alvenaria – Lojas bloco A', etapa: 'Vedação', feitos: 6, total: 14, unidade: 'lojas', situacao: 'ok', nota: 'No prazo' },
  { id: 'fr4', obra_id: 'obra-vv', nome: 'Piso industrial – Galpão 1', etapa: 'Pavimentação', feitos: 2, total: 9, unidade: 'faixas', situacao: 'critico', nota: 'Parado: falta concreto' },
  { id: 'fr5', obra_id: 'obra-rm', nome: 'Laje – 7º pavimento', etapa: 'Estrutura', feitos: 62, total: 100, unidade: '%', situacao: 'ok', nota: 'No prazo' },
  { id: 'fr6', obra_id: 'obra-rm', nome: 'Pilares – 8º pavimento', etapa: 'Estrutura', feitos: 4, total: 22, unidade: 'pilares', situacao: 'ok', nota: 'Começou ontem' },
  { id: 'fr7', obra_id: 'obra-rm', nome: 'Alvenaria – 3º ao 5º', etapa: 'Vedação', feitos: 1, total: 3, unidade: 'pavimentos', situacao: 'atencao', nota: 'Falta bloco' },
]

export const mockConcretagens = [
  { id: 'n1', obra_id: 'obra-vv', data: '2026-12-10', volume_m3: 8.0, fck_mpa: 30, numero_nota: '004518', concreteira: 'Concreteira Serra Azul (fictícia)', local: 'Pilares P11 a P18 · Galpão 2' },
  { id: 'n2', obra_id: 'obra-vv', data: '2026-12-08', volume_m3: 10.5, fck_mpa: 30, numero_nota: '004471', concreteira: 'Concreteira Serra Azul (fictícia)', local: 'Pilares P1 a P10 · Galpão 2' },
  { id: 'n3', obra_id: 'obra-vv', data: '2026-12-04', volume_m3: 12.0, fck_mpa: 25, numero_nota: '004390', concreteira: 'Concreteira Serra Azul (fictícia)', local: 'Baldrame Galpão 3' },
  { id: 'n4', obra_id: 'obra-vv', data: '2026-12-02', volume_m3: 7.5, fck_mpa: 25, numero_nota: '004352', concreteira: 'Concreteira Serra Azul (fictícia)', local: 'Baldrame Galpão 3' },
  { id: 'n5', obra_id: 'obra-rm', data: '2026-12-09', volume_m3: 18.0, fck_mpa: 35, numero_nota: '118204', concreteira: 'Concretos Litoral (fictícia)', local: 'Laje 7º pavimento – 1ª etapa' },
  { id: 'n6', obra_id: 'obra-rm', data: '2026-12-03', volume_m3: 6.5, fck_mpa: 35, numero_nota: '118090', concreteira: 'Concretos Litoral (fictícia)', local: 'Pilares 7º pavimento' },
]

// Materiais: só a Vale Verde tem. A Mirante fica vazia de propósito (mostra o estado vazio).
export const mockMateriais = [
  { id: 'm1', obra_id: 'obra-vv', nome: 'Cimento CP-II 50 kg', unidade: 'sacos', quantidade: 14, minimo: 20 },
  { id: 'm2', obra_id: 'obra-vv', nome: 'Areia média', unidade: 'm³', quantidade: 9, minimo: 4 },
  { id: 'm3', obra_id: 'obra-vv', nome: 'Brita 1', unidade: 'm³', quantidade: 6, minimo: 4 },
  { id: 'm4', obra_id: 'obra-vv', nome: 'Aço CA-50 10 mm', unidade: 'barras', quantidade: 35, minimo: 50 },
]
