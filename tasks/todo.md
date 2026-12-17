# Tarefas — App Leide Hair V1

Plano: `tasks/plan.md` · Spec: `SPEC.md`
Tamanho: P = 1–2 arquivos · M = 3–5 arquivos. Nenhuma tarefa passa de ~5 arquivos.

---

## Fase 0 — Preparação (Cássio, com o Claude guiando)

- [ ] **0.1 Criar contas grátis: Vercel e Supabase (2 projetos: `leidehair-teste` e `leidehair-producao`)**
  - Aceite: as contas existem; as chaves ficam guardadas só nas configurações (nunca no chat nem no código)
  - Verificar: o Claude confirma pelo acesso concedido que os projetos estão vazios e prontos
  - Depende de: nada

## Fase 1 — Identidade visual (Impeccable)

- [ ] **1.1 `/impeccable init` com a identidade Leide Hair** — M
  - Aceite: paleta Rosé Elegante, fontes, tom (estilo, autoridade, beleza feminina) e logo "Fio" (monograma LH com o fio de cabelo) registrados no contexto de design do projeto
  - Verificar: o Cássio confere o resumo da identidade
  - Depende de: nada
- [ ] **1.2 `/impeccable shape` → 2 opções de visual para a Início e a Escolher horário** — M
  - Aceite: 2 propostas diferentes, mostradas em print de celular
  - Verificar: **o Cássio (e a Leide) escolhem uma**
  - Depende de: 1.1
- [ ] **1.3 Base visual escolhida (cores, fontes, botões, cartões, logo em SVG)** — M
  - Aceite: componentes básicos prontos para as telas usarem
  - Verificar: página de amostra com todos os componentes, em print
  - Depende de: 1.2, 2.1

## Fase 2 — Fundação

- [ ] **2.1 Projeto novo (Vite + React + TS + PWA) e app antigo em `legado/`** — M (código pronto no PR; falta só ligar a prévia da Vercel, depois da 0.1)
  - Aceite: `npm run dev`, `build`, `test` e `lint` funcionam; CI roda nos PRs; `.env.example` sem valores; CONTRIBUTING e CLAUDE atualizados para o novo stack
  - Verificar: CI verde; prévia da Vercel abre a página vazia com o nome do salão
  - Depende de: 0.1
- [ ] **2.2 Banco base com RLS: config, serviços (7 iniciais), clientes, pedidos, bloqueios, auditoria** — M
  - Aceite: migração aplicada no teste; sem login, ninguém lê nenhuma tabela; Leide e Cássio leem e alteram tudo; cada alteração gera auditoria
  - Verificar: testes de acesso (anônimo bloqueado, admin liberado)
  - Depende de: 0.1, 2.1
- [ ] **2.3 Regras de horário (`src/regras/horarios.ts`) + função `horarios_livres` no banco** — M
  - Aceite: expediente (seg–sex 9–19, sáb 8–13), grade de 30 min, 15 min de intervalo, de 2 a 7 dias à frente, bloqueios, pausas (coloração 30 min, combo 15 min) e encaixe só da lavagem na pausa da coloração; progressiva reserva 5h; pedidos pendentes **não** ocupam horário
  - Verificar: Vitest com ≥ 90% de cobertura em `src/regras/`; a mesma bateria de casos confere a função SQL
  - Depende de: 2.2

### ⏸ Parada A
- [ ] Testes verdes, prévia no ar, relatório para o Cássio com o que foi feito

## Fase 3 — Agendamento (fatia principal)

- [ ] **3.1 Telas 1–4: Início, Escolher serviço, Escolher dia, Escolher horário** — M
  - Aceite: botões Como chegar, Instagram, Avaliar no Google e WhatsApp funcionam; o preço só aparece se ligado; os dias sem vaga ficam apagados; só aparecem horários livres
  - Verificar: Playwright (celular) percorre o fluxo; prints; critique + polish
  - Depende de: 1.3, 2.3
- [ ] **3.2 Tela 5–6: Seus dados, consentimento, `criar_pedido` e Pedido enviado** — M
  - Aceite: sem consentimento não envia; WhatsApp validado; limite contra pedidos em massa; pedido salvo como "aguardando" e guardado em "Meus horários" no celular
  - Verificar: Playwright: cliente agenda e vê "Pedido enviado"; teste do limite
  - Depende de: 3.1
- [ ] **3.3 Tela 9–10: Entrar (Leide e Cássio) e Hoje com os pedidos aguardando** — M
  - Aceite: login por e-mail e senha, celular fica conectado; os pedidos aguardando aparecem em destaque; agenda do dia
  - Verificar: Playwright: login, e o pedido de 3.2 aparece
  - Depende de: 3.2
- [ ] **3.4 Tela 11: Aprovar e Recusar com WhatsApp pronto e sugestão de horários** — M
  - Aceite: aprovar gera o link único e abre o wa.me com "Agendado ✅ …"; com outros pedidos no mesmo horário, oferece a recusa com até 3 horários livres; recusar avulso funciona
  - Verificar: Playwright com 2 pedidos no mesmo horário; testes das mensagens
  - Depende de: 3.3
- [ ] **3.5 Tela 7: página do link (`ver_horario`) e Meus horários** — P
  - Aceite: o link abre em qualquer celular sem login, mostra status, endereço, Como chegar e "Remarcar ou cancelar" (WhatsApp); um token inválido não mostra nada
  - Verificar: Playwright: abrir o link aprovado; token falso → "Horário não encontrado"
  - Depende de: 3.4

### ⏸ Parada B
- [ ] Os 5 testes de ponta a ponta do SPEC passando
- [ ] **Teste real no ambiente de teste: o Cássio agenda pelo celular, a Leide aprova no Android dela**
- [ ] Prints de todas as telas para o Cássio

## Fase 4 — Avisos

- [ ] **4.1 Notificação de pedido novo no Android da Leide (Web Push)** — M
  - Aceite: com o app instalado, a notificação chega em até 1 min; tocar abre o pedido; Leide e Cássio podem ativar ou desativar
  - Verificar: teste da Edge Function; teste real no celular da Leide
  - Depende de: 3.3
- [ ] **4.2 Lembretes (véspera e manhã) na tela Hoje + aviso às 8h** — M
  - Aceite: as listas "Lembrar amanhã" e "Lembrar hoje" com o botão de WhatsApp e a mensagem pronta; o item fica marcado depois de enviado; a notificação das 8h mostra quantos são
  - Verificar: testes das listas e das mensagens; o cron roda no teste
  - Depende de: 4.1

## Fase 5 — Gestão

- [ ] **5.1 Tela 12: Agenda dia/semana e Bloquear horário** — M
  - Aceite: a semana mostra os ocupados e os bloqueados; bloquear e desbloquear (almoço, folga, feriado) some/volta nos horários livres
  - Verificar: Playwright + teste de que o bloqueio remove o horário
  - Depende de: 3.4
- [ ] **5.2 Tela 13: Clientes, ficha, anotações e Apagar dados (LGPD) + apagamento automático com 2 anos** — M
  - Aceite: busca por nome e WhatsApp; histórico; apagar remove nome e WhatsApp e mantém o faturamento; aviso 30 dias antes do apagamento automático, com opção de manter
  - Verificar: teste do SPEC nº 5 (faturamento igual após apagar); teste do cron
  - Depende de: 3.4
- [ ] **5.3 Tela 14: Serviços (foto, duração, preço, mostrar preço, pausa, encaixe)** — M
  - Aceite: editar reflete na hora no app da cliente; foto reduzida automaticamente
  - Verificar: Playwright edita o preço e confere na tela 2
  - Depende de: 3.1
- [ ] **5.4 Tela 15: Resumo do mês + Faltou / Mudar valor** — M
  - Aceite: atendimentos, faturamento, faltas, ticket médio e mais feitos; Faltou e Mudar valor alteram o resumo
  - Verificar: testes com dados de exemplo e valores conferidos à mão
  - Depende de: 3.4
- [ ] **5.5 Tela 16: Ajustes (horários, antecedência, intervalo, modelos de mensagem)** — M
  - Aceite: mudanças valem na hora para os horários livres e as mensagens
  - Verificar: teste: mudar a antecedência para 1–14 dias altera a tela 3
  - Depende de: 5.1

### ⏸ Parada C
- [ ] A Leide usa a área dela por uma semana no ambiente de teste e lista o que estranhou
- [ ] Ajustes da lista da Leide feitos

## Fase 6 — Vitrine

- [ ] **6.1 Tela 8: Produtos + cadastro na área da Leide** — M
  - Aceite: foto, nome, preço; "Tenho interesse" abre o WhatsApp com o nome do produto; a Leide cadastra, edita e oculta
  - Verificar: Playwright; prints
  - Depende de: 5.3

## Fase 7 — Textos (marketing-psychology + pricing)

- [ ] **7.1 Textos da tela de serviços, combos e chamadas** — P
  - Aceite: textos curtos, no tom do salão, sem citar formol; até 3 sugestões de combo para a Leide aprovar
  - Verificar: aprovação do Cássio e da Leide
  - Depende de: 3.1

## Fase 8 — Lançamento

- [ ] **8.1 Produção: Supabase produção, Vercel no domínio próprio, HTTPS** — M
  - Aceite: o domínio abre o app; o app instala na tela inicial do Android; dados de teste não vão para a produção
  - Verificar: checklist de lançamento; Lighthouse PWA
  - Depende de: Parada C, domínio comprado
- [ ] **8.2 Backup semanal para o computador do Cássio** — P
  - Aceite: um script exporta os dados toda semana para uma pasta do PC; teste de restauração no ambiente de teste
  - Verificar: o Cássio roda o script uma vez com o Claude guiando
  - Depende de: 8.1
- [ ] **8.3 `LEIA-ME.txt` para a Leide** — P
  - Aceite: passo a passo simples: instalar, entrar, aprovar, bloquear, apagar dados, resumo
  - Verificar: a Leide lê e consegue fazer tudo sozinha
  - Depende de: 5.5

### ⏸ Parada D
- [ ] O Cássio e a Leide aprovam o lançamento; o link é divulgado (Instagram, WhatsApp Business, Google)

## Fase 9 — Fidelidade (branch `feat/fidelidade`, chave DESLIGADA)

- [ ] **9.1 Módulo de fidelidade: aniversariantes, indicações, mimos + chave nos Ajustes** — M
  - Aceite: com a chave desligada, nada aparece e nada é carregado; ligada, mostra a tela 17; indicação só vale depois que a amiga for atendida
  - Verificar: teste "desligada = invisível"; Playwright com a chave ligada
  - Depende de: 5.5
