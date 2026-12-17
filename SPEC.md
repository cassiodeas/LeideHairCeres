# Spec: App do Salão Leide Hair — V1

> Fonte: `BRIEFING.md` e `docs/DECISOES.md` (entrevista de 06–07/12/2026).
> Status: **aprovado pelo Cássio em 16/12/2026**.

## Premissas (corrigir antes de aprovar)

1. Os horários que a cliente vê começam de **30 em 30 minutos** (9h00, 9h30, 10h00…).
2. O tempo de **15 min entre clientes** vale depois de todo atendimento, inclusive do encaixe.
3. Um horário que termina depois do fechamento não aparece (ex.: progressiva de 5h não aparece às 15h num dia de semana).
4. A **progressiva** bloqueia a agenda pela duração **máxima** (5h). Se terminar antes, a Leide libera o resto na agenda.
5. A **data de nascimento** só é registrada pela Leide, dentro do módulo de fidelidade. A cliente não informa isso no agendamento.
6. O app atual (agenda local, sem internet) fica guardado na pasta `legado/` até o novo app ser lançado.

---

## 1. Objetivo

Um app de agendamento para as clientes do **Leide Hair** (Ceres-GO), aberto pelo celular e instalável na tela inicial, sem loja de aplicativos, e uma **área da Leide**, com senha, para aprovar pedidos e cuidar da agenda, das clientes, dos serviços e do resumo do mês.

**Quem usa**
- **Cliente:** quer pedir horário rápido pelo celular, sem criar conta.
- **Leide (Leidiana):** dona do salão. Usa só o celular (Android), atende uma cliente por vez e conversa com as clientes pelo WhatsApp.
- **Cássio:** administrador, com acesso total.
- **Nicolas:** desenvolvedor, com acesso total.

**Sucesso** é quando a cliente consegue pedir horário sozinha em menos de 1 minuto, e a Leide aprova o pedido e avisa a cliente em 2 toques.

## 2. Mapa de módulos

| Módulo | O que faz | Depende de |
|---|---|---|
| `base` | Banco de dados, login da Leide e do Cássio, configurações, identidade visual, PWA | — |
| `agendamento` | Pedido da cliente, horários livres, aprovação, WhatsApp, link do horário | base |
| `gestao` | Agenda da Leide, bloqueios, clientes, serviços, resumo do mês, LGPD | base, agendamento |
| `vitrine` | Produtos com foto e preço, botão "Tenho interesse" | base |
| `fidelidade` | Aniversariantes, indicações, anotações e mimos. **Começa desligado** | base, gestao |

**Ordem:** `base` → `agendamento` → `gestao` → `vitrine` → `fidelidade` (este numa branch própria, ligado por uma chave).

O app tem que funcionar 100% com a `fidelidade` desligada.

## 3. Regras do negócio

### Funcionamento
- **Seg a sex 9h–19h, sáb 8h–13h**, domingo fechado. A Leide pode mudar esses horários.
- Atendimento **só com horário marcado**.
- **Uma cliente por vez**, com **15 min** de intervalo entre clientes.
- Sem almoço fixo: a Leide **bloqueia horários** (almoço, folga, feriado) na agenda dela.

### Serviços (valores iniciais; a Leide edita)

| Serviço | Duração | Preço | Pausa | Encaixe? |
|---|---|---|---|---|
| Progressiva | 3h a 5h (agenda reserva 5h) | a partir de R$ 200 | não | não |
| Corte | 1h | R$ 80 | não | não |
| Hidratação | 30 min | R$ 30 | não | não |
| Coloração | 1h30 | R$ 60 | **30 min logo no início** | não |
| Escova + lavagem | 1h | R$ 60 | não | não |
| Corte + hidratação + escova | 1h30 | R$ 160 | 15 min logo no início | não |
| Lavagem | 15 min | R$ 20 | não | **sim** |

- **Preço:** cada serviço tem a opção **"mostrar preço no app"**, que a Leide liga ou desliga. **Vem desligada**: a cliente não vê preço de serviço até a Leide ligar (decisão do Cássio em 17/12/2026). Ela também escolhe se o preço aparece como valor fixo ou como "a partir de".
- **Encaixe:** um serviço marcado como encaixe pode ocupar a **pausa** de outro, se couber junto com o intervalo de 15 min. Hoje, só a **lavagem** cabe na **pausa da coloração**.
- **Nunca** citar "formol" em nenhum texto.

### Pedido de horário
1. A cliente escolhe o **serviço**, o **dia** e um **horário livre**, informa **nome e WhatsApp**, marca o **consentimento** e confirma.
2. Ela pode pedir de **2 a 7 dias** à frente. A Leide pode mudar esses números.
3. O pedido fica **"aguardando"**. **O horário continua livre** para outras clientes até a Leide aprovar.
4. A Leide recebe uma **notificação** no celular.
5. A Leide **aprova** e o app abre o WhatsApp dela com a mensagem pronta. Ela só aperta enviar.
6. Se houver **outros pedidos no mesmo horário**, o app oferece em seguida a mensagem de **recusa**, sugerindo até 3 horários livres.
7. A Leide também pode **recusar** um pedido sozinho, com mensagem pronta.
8. **Cancelar e remarcar: só pelo WhatsApp.** A cliente tem um botão com a mensagem pronta, e a Leide ajusta na área dela.

### Mensagens (curtas, no estilo da Leide)
- **Confirmação:** *"Agendado ✅ Escova + lavagem — sex 12/12, 14h. Leide Hair, Av. Leopoldina Salgado, 498A. Detalhes: leidehair.com.br/h/x7k2p"*
- **Recusa:** *"Oi, Maria! Sex 12/12 às 14h já foi preenchido. Tenho livre: sex 15h, sáb 9h ou seg 10h. Quer algum?"*
- **Lembrete:** *"Lembrete: seu horário no Leide Hair é amanhã (sex 12/12) às 14h."* (na véspera) e *"…é hoje às 14h."* (de manhã)
- A Leide pode editar os modelos das mensagens nos Ajustes.

### Lembretes
- A tela **Hoje** mostra duas listas: **"Lembrar amanhã"** (horários do dia seguinte) e **"Lembrar hoje"** (horários do dia). Cada item tem um botão de WhatsApp com a mensagem pronta e fica marcado depois de enviado.
- Às **8h**, a Leide recebe uma notificação: *"3 lembretes para enviar"*.

### Link do horário
- Cada horário aprovado tem um **link único e difícil de adivinhar**, enviado na confirmação.
- A página do link mostra o serviço, o dia, a hora, o status, o endereço e os botões **Como chegar** e **Falar com a Leide** (para remarcar ou cancelar).
- O celular da cliente também guarda os horários dela em **"Meus horários"**.

### Depois do atendimento
- Todo horário aprovado conta como **atendido**, pelo preço do serviço.
- A Leide só mexe quando a cliente **faltou** ou o **valor foi diferente**.

### LGPD
- Guardamos **só** nome, WhatsApp e o histórico de atendimentos.
- No pedido, a cliente marca a caixinha *"Concordo que o Leide Hair guarde meu nome, WhatsApp e histórico de atendimentos para agendamentos."* Sem marcar, não envia.
- Na ficha de cada cliente há o botão **"Apagar dados desta cliente"**. O faturamento continua contando, sem o nome.
- **Apagamento automático** depois de 2 anos sem visita, com aviso para a Leide 30 dias antes e opção de manter.
- Fotos com rosto de cliente, só com autorização dela.

### Acesso
- **Leide e Cássio**, cada um com o próprio e-mail e senha. O celular fica conectado.
- O app registra **quem alterou o quê**.
- **Nicolas** tem acesso total. Mesmo assim, o desenvolvimento acontece num **ambiente de teste** separado.

## 4. Telas

Resumo visual em `docs/telas-v1.png`.

**Cliente**
1. **Início:** logo, botão **Agendar horário**, Serviços, Produtos, Meus horários, e os botões Como chegar, Instagram, Avaliar no Google e WhatsApp.
2. **Escolher serviço:** lista com foto e duração (preço só se a Leide ligar).
3. **Escolher dia:** os dias de 2 a 7 à frente, com os dias sem vaga apagados.
4. **Escolher horário:** só os horários livres.
5. **Seus dados:** nome, WhatsApp, consentimento e o botão **Pedir horário**.
6. **Pedido enviado:** *"A Leide vai confirmar pelo WhatsApp."*
7. **Meus horários / página do link:** detalhes do horário e os botões Como chegar e Falar com a Leide.
8. **Produtos:** vitrine com foto, nome, preço e o botão **Tenho interesse**.

**Leide**
9. **Entrar:** e-mail e senha.
10. **Hoje:** pedidos aguardando em destaque, agenda do dia e lembretes para enviar.
11. **Pedido:** detalhes e os botões **Aprovar** e **Recusar**, que abrem o WhatsApp.
12. **Agenda:** dia e semana, com o botão **Bloquear horário**.
13. **Clientes:** busca e ficha com histórico, anotações e o botão **Apagar dados**.
14. **Serviços e produtos:** cadastro com foto, duração, preço, "mostrar preço", pausa e encaixe.
15. **Resumo do mês:** atendimentos, faturamento, faltas e serviços mais feitos.
16. **Ajustes:** horários, antecedência, modelos de mensagem e a chave da fidelidade.

**Fidelidade** (aparece só quando ligada)
17. **Fidelidade:** aniversariantes do mês (com botão de WhatsApp), indicações (quem indicou quem, que só valem depois que a amiga é atendida) e o registro de mimos dados.

## 5. Tecnologia

| Parte | Escolha | Por quê |
|---|---|---|
| App | **Vite + React + TypeScript**, PWA (`vite-plugin-pwa`) | Popular, fácil de achar ajuda e de o Nicolas manter |
| Dados e login | **Supabase** (Postgres + Auth + Row Level Security) | Grátis, seguro e com login pronto |
| Lógica no servidor | Funções do Postgres (RPC) e **Supabase Edge Functions** | A cliente sem login só acessa o que a função permite |
| Notificações | **Web Push** (chaves VAPID) enviado por Edge Function | Grátis, funciona no Android |
| Agendamentos automáticos | `pg_cron` (aviso das 8h e apagamento LGPD) | Já vem no Supabase |
| Hospedagem | **Vercel** + domínio do Registro.br | Grátis, publica sozinho a cada merge na `main` |
| Ambientes | Supabase **teste** e **produção** (2 projetos grátis) | Desenvolver sem mexer nos dados reais |
| Backup | Exportação semanal para o computador do Cássio | Decisão 12 |

**Segredos** (chaves do Supabase, VAPID) ficam em `.env`, que nunca é enviado ao GitHub, e nas configurações da Vercel. O repositório tem um `.env.example` sem valores.

## 6. Comandos

```
npm install          # instalar dependências
npm run dev          # rodar no computador (http://localhost:5173)
npm run build        # gerar a versão de produção
npm test             # testes de regras (Vitest)
npm run test:e2e     # testes de ponta a ponta (Playwright)
npm run lint         # conferir o padrão do código
npx supabase db push # aplicar mudanças no banco (teste ou produção)
```

## 7. Estrutura do projeto

```
src/
  cliente/        → telas da cliente
  leide/          → telas da área da Leide
  fidelidade/     → módulo de fidelidade (carregado só se ligado)
  componentes/    → botões, cartões, calendário
  regras/         → lógica pura (horários livres, encaixe, mensagens) + testes
  lib/            → conexão Supabase, WhatsApp, notificações
supabase/
  migrations/     → estrutura do banco (tabelas, RLS, funções)
  functions/      → Edge Functions (push, cron)
e2e/              → testes Playwright
docs/             → decisões, telas, questionário
legado/           → app antigo (removido após o lançamento)
LEIA-ME.txt       → guia simples para a Leide
```

## 8. Estilo de código

- TypeScript estrito. Componentes React em funções. Nomes em **português** para o domínio (`horariosLivres`, `Servico`, `pedido`).
- As regras de horário ficam em funções puras e testadas, sem acesso ao banco:

```ts
// src/regras/horarios.ts
export function horariosLivres(dia: Date, servico: Servico, ocupados: Bloco[], cfg: Config): string[] {
  // devolve ["09:00", "09:30", ...] respeitando expediente, intervalo de 15 min e pausas/encaixe
}
```

- Textos da interface em português do Brasil, num só arquivo (`src/textos.ts`), para facilitar revisão.

## 9. Testes

- **Regras (Vitest):** horários livres, pausa e encaixe, antecedência de 2 a 7 dias, intervalo de 15 min, fechamento, sábado, bloqueios e montagem das mensagens. Cobertura mínima de **90%** em `src/regras/`.
- **Banco:** testes das políticas de acesso. A cliente sem login **não** consegue ler dados de outras clientes.
- **Ponta a ponta (Playwright, celular):**
  1. A cliente agenda uma escova e vê "Pedido enviado".
  2. A Leide entra, vê o pedido em destaque, aprova, e o link do WhatsApp sai com a mensagem certa.
  3. Dois pedidos para o mesmo horário: aprova um e a recusa do outro sugere horários livres.
  4. A página do link mostra o horário.
  5. A Leide apaga os dados de uma cliente, e o faturamento do mês continua igual.
- Print de cada tela ao fim de cada etapa, para o Cássio.

## 10. Limites

- **Sempre:** rodar os testes antes de cada PR; usar a branch e o PR do fluxo do `CONTRIBUTING.md`; mostrar prints; seguir o `BRIEFING.md`.
- **Perguntar antes:** mudar a estrutura do banco já em produção; adicionar serviços pagos; mudar regras de negócio; ligar a fidelidade em produção.
- **Nunca:** colocar senhas ou chaves no código; citar formol; guardar dados além de nome, WhatsApp e histórico (exceto o aniversário, no módulo de fidelidade); apagar dados de produção sem confirmação.

## 11. Critérios de pronto (V1)

- [ ] A cliente pede um horário em até **5 toques depois de escolher o serviço**, pelo celular.
- [ ] Só aparecem horários realmente livres, respeitando todas as regras da seção 3 (testes passando).
- [ ] A Leide recebe a notificação do pedido em até 1 minuto.
- [ ] Aprovar abre o WhatsApp com a mensagem certa, em **2 toques**.
- [ ] O link do horário funciona em qualquer celular, sem login.
- [ ] O resumo do mês bate com os atendimentos (faltas e valores alterados incluídos).
- [ ] "Apagar dados" remove nome e WhatsApp, e o faturamento continua.
- [ ] O app instala na tela inicial do Android e abre sem a barra do navegador.
- [ ] Com a fidelidade desligada, nenhuma tela ou menu dela aparece.
- [ ] O app está publicado no domínio próprio, com HTTPS.
- [ ] O `LEIA-ME.txt` para a Leide está pronto.

## 12. Fora desta versão (V2)

- WhatsApp automático, pela API paga: nesta fase é manual.
- Pagamento pelo app (Pix ou cartão) e sinal para reservar.
- Galeria de trabalhos: o Instagram faz esse papel.
- Mais profissionais com agendas separadas.
- Regras automáticas de fidelidade, como pontos: a Leidiana decide caso a caso.
- Cancelar ou remarcar direto pelo app: hoje é pelo WhatsApp.

## 13. Perguntas em aberto

- Qual domínio comprar (ex.: `leidehair.com.br`)? A disponibilidade é conferida quando chegar a hora.
- Os e-mails de login da Leide e do Cássio, informados na hora da configuração.
- As fotos dos serviços: o Cássio exporta do Google Fotos, uma por serviço.
- A lista de produtos da vitrine (nome, foto, preço): a Leide preenche direto no app.
