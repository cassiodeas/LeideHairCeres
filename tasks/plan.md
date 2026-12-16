# Plano de construção: App do Salão Leide Hair — V1

Spec de origem: `SPEC.md` (aprovado pelo Cássio em 16/12/2026)
Lista de tarefas: `tasks/todo.md`

## Visão geral

Construir o app em **fatias completas**: cada tarefa entrega algo que funciona de ponta a ponta (banco + regra + tela + teste), em vez de fazer "todo o banco" e depois "todas as telas". Antes de programar as telas, a **identidade visual** é definida com o Impeccable, e o Cássio escolhe entre 2 opções.

Ordem do `BRIEFING.md`: ~~grill-me~~ ✅ → ~~spec/plano~~ (este documento) → **Impeccable** → **superpowers** (construção) → **marketing-psychology + pricing** (textos).

## Decisões de arquitetura

- **Regras de horário em funções puras** (`src/regras/`), testadas sem banco. O banco chama a mesma lógica pela função `horarios_livres` (RPC), escrita em SQL e conferida pelos mesmos casos de teste. Motivo: é a parte mais arriscada e a que mais precisa de teste.
- **A cliente nunca lê tabelas diretamente.** Ela só usa 3 funções do banco: `horarios_livres`, `criar_pedido` e `ver_horario(token)`. Todas as tabelas ficam fechadas por RLS para quem não tem login. Motivo: LGPD.
- **A fidelidade é um módulo carregado sob demanda** (`src/fidelidade/`), com tabelas próprias e uma chave em `config`. Ela é construída numa branch separada e com a chave desligada.
- **Dois projetos Supabase** (teste e produção). As migrações ficam em `supabase/migrations/` e são aplicadas primeiro no teste.
- **A Vercel publica** sozinha uma prévia a cada PR e a produção a cada merge na `main`.

## Fases e tarefas

Detalhes, critérios e verificação de cada tarefa em `tasks/todo.md`.

| Fase | Tarefas | Entrega |
|---|---|---|
| **0. Preparação** (Cássio) | 0.1 Contas Vercel e Supabase | Contas criadas, com o Claude guiando |
| **1. Identidade visual** (Impeccable) | 1.1 init · 1.2 duas opções · 1.3 base visual | Cássio escolhe o visual |
| **2. Fundação** | 2.1 Projeto novo · 2.2 Banco base · 2.3 Regras de horário | App vazio publicado + regras testadas |
| ⏸ **Parada A** | | Prévia no ar, testes verdes |
| **3. Agendamento** | 3.1 Início→horário · 3.2 Pedido · 3.3 Login + Hoje · 3.4 Aprovar/Recusar · 3.5 Link e Meus horários | Cliente agenda, Leide aprova |
| ⏸ **Parada B** | | **Teste real: Cássio agenda, Leide aprova** |
| **4. Avisos** | 4.1 Notificação de pedido · 4.2 Lembretes | Leide é avisada no celular |
| **5. Gestão** | 5.1 Agenda e bloqueios · 5.2 Clientes e LGPD · 5.3 Serviços com foto · 5.4 Resumo do mês · 5.5 Ajustes | Área da Leide completa |
| ⏸ **Parada C** | | Leide usa a área dela por uma semana no ambiente de teste |
| **6. Vitrine** | 6.1 Produtos | Vitrine com "Tenho interesse" |
| **7. Textos** (marketing) | 7.1 Textos de serviços e chamadas | Textos revisados pelo Cássio |
| **8. Lançamento** | 8.1 Produção + domínio · 8.2 Backup · 8.3 LEIA-ME da Leide | App no ar para as clientes |
| ⏸ **Parada D** | | **Lançamento aprovado pelo Cássio e pela Leide** |
| **9. Fidelidade** (branch própria) | 9.1 Módulo com a chave desligada | Pronta para a Leidiana ligar quando quiser |

Em cada tela: `/impeccable critique` e `/impeccable polish` antes de abrir o PR, com prints para o Cássio.

## Riscos

| Risco | Impacto | Como evitar |
|---|---|---|
| Erro no cálculo de horários livres (pausa, encaixe, intervalo) | Alto | Feito primeiro (2.3), com muitos casos de teste; a mesma bateria valida a função do banco |
| Pedidos falsos ou em massa no agendamento público | Médio | Limite por WhatsApp e por IP em `criar_pedido`; a Leide aprova tudo |
| Notificação não chegar no Android | Médio | Pedidos pendentes ficam em destaque na tela Hoje; teste no celular real da Leide na Parada B |
| Supabase grátis "dormir" sem uso | Baixo | O lembrete das 8h acessa o banco todo dia |
| Vazamento de dados de clientes | Alto | RLS em todas as tabelas, testes de acesso (2.2) e segredos só em `.env` e na Vercel |
| Leide achar a área difícil | Médio | Parada C: uma semana de uso real no teste antes do lançamento |

## Definição de pronto (vale para toda tarefa)

- Critérios da tarefa atendidos e **conferidos rodando**, não só compilando
- Testes novos e antigos passando, e `npm run lint` limpo
- Sem senhas no código; textos em português; nunca citar formol
- Prints das telas mudadas no PR
- PR revisado e aprovado pelo Cássio antes do merge

## Perguntas em aberto

- Quando o Cássio cria as contas (0.1)? São necessárias antes da tarefa 2.2.
- Domínio: escolher e comprar antes da tarefa 8.1.
