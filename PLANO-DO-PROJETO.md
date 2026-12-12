# Plano do Projeto — Minha Obra

> Fonte da verdade deste projeto. Quando mudar de ideia, mude aqui primeiro.
> Última atualização: 11/12/2026 (rascunho vivo, Etapa 1 em andamento)

## Em uma frase

Um sistema de gestão de obra que acaba com as horas de sexta-feira gastas para descobrir quem pagar e com a conferência manual das notas de concreto, para o engenheiro que toca duas obras ao mesmo tempo, fazendo presença marcada todo dia, fechamento da semana pronto, checklist das frentes de serviço e leitura automática da foto da nota de concreto.

---

# 1. Visão Estratégica

## Os problemas

### Problema 1 — Fechamento da diária na sexta
- **Como acontece hoje:** durante a semana, o engenheiro tenta lembrar ou anotar quem veio e quem faltou. Na sexta faz um "check-up geral" para saber quem recebe e quanto.
- **Frequência:** toda semana (pagamento dos diaristas toda sexta).
- **Custo:** de 2 a 4 horas por semana (ele citou "3 a 4" e "2 a 3").
- **Regra do pagamento:** valor fixo da diária por função × dias trabalhados. Ex.: ajudante R$ 100/dia, oficial R$ 170/dia. Oficial com 5 dias = R$ 850; com 2 dias = R$ 340.

### Problema 2 — Conferência das notas de concreto
- **Como acontece hoje:** há concretagem quase toda semana, nas duas obras. Quando a concreteira cobra, ele procura nas notas antigas para ver se o volume cobrado bate com o recebido.
- **Frequência:** toda semana.
- **Custo:** [PENDENTE: horas por cobrança, e se já pagou volume a mais]
- **O que importa na nota:** data da concretagem, volume (m³) e resistência (fck, MPa), nessa ordem de importância.

### Problema 3 — Não saber em que pé está a obra
- **Como acontece hoje:** falta visão das etapas cumpridas (ex.: quais pilares do galpão já estão concretados) e do material no canteiro (ex.: muito ou pouco cimento).
- **Custo:** perder-se nos próximos passos; comprar material na hora errada.

## A solução

Presença marcada todo dia, por obra, por quem está no canteiro. O sistema multiplica a diária da função pelos dias e entrega o fechamento pronto na sexta. As notas de concreto entram por foto, e a IA preenche data, volume e fck. Cada obra tem frentes de serviço com checklist de itens e um controle simples de materiais.

**O que ele NÃO faz (v1):**
- Folha de pagamento da carteira assinada (encargos, eSocial). O sistema só conta quantos são CLT.
- Fazer o pagamento (PIX automático). Ele diz quanto pagar; o pagamento continua como hoje.
- Cronograma em barras (Gantt) e orçamento da obra.

## Funcionalidades

### Hoje (tela do dia a dia)
- **Abre em:** painel, com a obra escolhida no topo.
- **Mostra:** presença do dia (veio / faltou / não marcado), quanto cada diarista acumulou na semana em R$, e as frentes de serviço com progresso (ex.: "Pilares Galpão 2: 18 de 32 concretados").
- **Ações:** marcar presença com um toque por pessoa, a qualquer hora do dia (numa obra ele chega de manhã, na outra às vezes só à tarde). Quem ainda não foi marcado hoje aparece em destaque no topo.
- **Vazio:** "Nenhum colaborador nesta obra ainda. Cadastre o primeiro."

### Colaboradores
- **Abre em:** lista, em ordem alfabética, com filtro por vínculo.
- **Mostra:** nome, função, vínculo (diarista / carteira assinada), obra, ativo.
- **Topo:** total de pessoas, quantas CLT e quantas diaristas.

### Funções e diárias
- Cadastro de função com valor da diária (ex.: Ajudante R$ 100, Oficial R$ 170).

### Fechamento da semana
- **Mostra, por diarista:** dias trabalhados, diária da função, total a pagar, status (A pagar / Pago).
- **Ações:** marcar como pago; copiar resumo para WhatsApp.

### Frentes de serviço (checklist)
- Obra → Frente (ex.: "Estrutura – Galpão 2") → Itens (P1…P32), com status e data.

### Concretagens
- Foto da nota → IA lê data, volume, fck, número da nota, concreteira → conferência e salvamento. Totais por concreteira e mês.

### Materiais
- Por obra: material, quantidade atual e mínima, entradas e saídas, aviso de "está acabando".

### Obras
- Nome, tipo, município, situação.

## Unidade principal

**obra** — vai existir mais de uma? **sim** (hoje duas: Gold Properties, em Viana, lojas comerciais e galpões logísticos; Blend Residence, em Cariacica, edifício vertical). Alguém trabalha em mais de uma ao mesmo tempo? **não** — cada obra tem sua equipe; quando falta gente, contrata para aquela obra. Exceção: o engenheiro (admin) vê as duas.

## Perfis de usuário

- **Engenheiro (Admin):** dono, vê e faz tudo nas duas obras.
**Na v1, só o engenheiro usa o sistema.** O encarregado do Blend tem autoridade na obra (contrata, sobe alguém de função, sabe as diárias), mas não mexe no aplicativo: ele avisa, e o engenheiro registra.

**Preparado para crescer:** se der certo, a ideia é levar o sistema para a empresa onde ele trabalha, com outras pessoas usando. Por isso tudo nasce ligado a uma obra, e o acesso de cada pessoa é por obra. Assim, para incluir um encarregado ou outro engenheiro depois, basta criar o perfil, sem refazer o banco.

### Matriz de permissões

| Ação | Engenheiro (Admin) | Futuro: Encarregado (v2) |
|---|---|---|
| Ver as obras | todas | só a dele |
| Marcar e corrigir presença | sim, qualquer dia | [v2] só a semana atual |
| Cadastrar colaborador e mudar função | sim | [v2] a decidir |
| Mudar o valor da diária de uma função | sim | [v2] não |
| Ver o fechamento em R$ | sim | [v2] sim |
| Marcar a semana como Paga | **só ele** | não |
| Corrigir semanas já fechadas | **só ele** | não |
| Registrar nota de concreto, checklist, materiais | sim | [v2] a decidir |
| Apagar | sim | não |
| Gerenciar usuários | sim | não |
| **Quem não fez login** | **não vê nada** | |

## Fluxo de cadastro

Sem cadastro público. Existe uma conta só, a do engenheiro, criada na montagem do sistema. Na v2, o engenheiro convida a pessoa por email e escolhe o perfil e a obra.

## Ferramentas e custo

| Peça | Para que serve | Custo |
|---|---|---|
| Claude | construir o sistema | a assinatura que ele já tem |
| React + Vite | a interface | grátis |
| Supabase | banco, login, fotos das notas | grátis até crescer |
| Vercel | colocar no ar | grátis |
| GitHub | guardar o código | grátis |
| IA para ler a foto da nota | preencher data, volume e fck | [PENDENTE: custo por foto, conferir na construção] |

**O que custaria a alternativa pronta:** ele pagaria até R$ 150 por mês por um sistema pronto que resolvesse isso (régua do retorno).

## Prazo

- **Quer usar de verdade em:** começo de janeiro de 2027 (cerca de 2 semanas a partir de 11/12/2026).
- **Horas por semana disponíveis:** cerca de 6 horas (de 1h30 a 2h por dia, nos dias em que consegue).
- **Corte para caber no prazo:** prioridade 1 é o fechamento da sexta (obras, funções, colaboradores, presença, fechamento). Prioridade 2, também desejada para 1º de janeiro, são as concretagens com foto. Depois: checklist das frentes de serviço e materiais.
- **Risco:** cerca de 12 horas até a virada para as duas primeiras prioridades. Se apertar, o fechamento entra primeiro e as concretagens logo em seguida.

---

# 2. Insights do Mercado

## O que ele já tentou

Google Forms para controle no canteiro. Deu certo até certo ponto, mas não é viável. [AINDA NÃO RESPONDIDO: o motivo exato]

## Benchmark

Pesquisado na web em 11/12/2026.

### Obra Prima
- Site: obraprimaweb.com.br · Preço: a partir de R$ 399,20 por mês no plano de entrada, segundo um ranking de 2026 (hackceleration.com); não conferido no site oficial
- Faz bem: gestão completa de construtora
- Falta: plano de entrada sem medição e com importação limitada a 25 notas fiscais; custa mais que o dobro da régua de R$ 150
- Vale copiar: nada específico para as dores dele

### Sienge Construpoint
- Site: sienge.com.br/construpoint · Preço: não publicado (pede demonstração)
- Faz bem: rastreabilidade do concreto (recebimento, slump, lotes)
- Falta: voltado a construtora média ou grande; não mostra controle de diárias
- Vale copiar: registro do concreto ligado ao recebimento na obra

### Clockify
- Site: clockify.me · Preço: tem versão grátis
- Faz bem: marcação de presença pelo celular no canteiro
- Falta: não conhece função nem diária, não fecha pagamento, nada de concreto ou checklist
- Vale copiar: marcar presença com um toque

## Por que ainda vale construir o meu

Nenhum junta, no tamanho dele, a diária por função fechada na sexta, a nota de concreto lida por foto e o checklist de pilares. O que chega mais perto custa mais que o dobro do que ele pagaria (R$ 150 por mês, cerca de R$ 1.800 por ano).

## Referências de interface

- **Gosta de:** [AINDA NÃO RESPONDIDO]
- **Odeia:** formulário genérico estilo Google Forms
- **Usa mais em:** celular no canteiro (90%); notebook só para consultar
- **Cor principal:** [AINDA NÃO RESPONDIDO: proposta #1F5FA8 azul engenharia]
- **Tema:** claro (sol do canteiro)
- **Logo:** [AINDA NÃO RESPONDIDO]

---

# 3. Arquitetura

[AINDA NÃO RESPONDIDO]

---

# A conta que vai chegar depois

- `[PENDENTE: horas gastas por cobrança da concreteira]` — custo: sem esse número, não dá para medir o ganho do módulo de concretagens.
- `[PENDENTE: custo da IA por foto de nota]` — custo: pequeno, mas precisa estar no orçamento mensal.

# Decidir depois de usar

- `[DESCOBRIR NO USO: meia diária, sábado com valor diferente, vale/adiantamento]` — por enquanto ficou: só diária cheia × dias.
