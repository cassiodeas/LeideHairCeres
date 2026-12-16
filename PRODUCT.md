# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript, PWA (instalável, sem loja). Supabase (Postgres, Auth, RLS, Edge Functions, Web Push, pg_cron) e Vercel com domínio próprio do Registro.br. Escolha aprovada pelo Cássio (ver `SPEC.md`, seção 5). O app antigo (HTML/CSS/JS com localStorage) é legado e será substituído.

## Users

- **Clientes do Leide Hair** (Ceres-GO), de **18 a 60+ anos**, que querem marcar horário pelo celular sem criar conta nem esperar resposta no WhatsApp. Usam o app poucas vezes por mês, geralmente com pressa.
- **Leide (Leidiana)**, dona e única profissional do salão. Usa a área administrativa **só no celular Android**, entre um atendimento e outro, para aprovar pedidos, avisar clientes pelo WhatsApp e cuidar da agenda.
- **Cássio**, administrador e responsável técnico. Não programa; revisa por prints e botões.

## Product Purpose

Tirar o agendamento do vai e volta do WhatsApp sem tirar a Leide do controle. A cliente pede o horário sozinha, vendo só os horários realmente livres; a Leide aprova em 2 toques e o app já abre o WhatsApp dela com a mensagem pronta. Sucesso: a cliente pede em menos de 1 minuto, e a Leide aprova e avisa em 2 toques.

## Positioning

Um salão de **uma profissional só**, que atende **apenas com horário marcado**: a cliente tem a Leide inteira para ela, sem fila. As clientes escolhem o salão pela **própria Leide** (conhece cada cliente pessoalmente) e pela **progressiva e alisamentos**, o carro-chefe. O diferencial da progressiva sem formol é real, mas **a palavra nunca aparece**: como comunicar isso fica para a etapa de textos (tarefa 7.1), com aprovação do Cássio. O app reforça isso: é a Leide quem confirma cada horário, e cada mensagem sai do WhatsApp dela.

## Operating Context

- Contato com clientes acontece pelo **WhatsApp** da Leide (62) 98442-5880; nesta versão sem API paga: o app gera links `wa.me` com a mensagem pronta e ela só aperta enviar.
- Fluxo: cliente pede → horário continua livre → Leide aprova (confirmação) ou recusa (com sugestão de outros horários) → lembretes na véspera e na manhã do dia.
- Funcionamento: seg–sex 9h–19h, sáb 8h–13h. Uma cliente por vez, 15 min entre clientes, encaixe da lavagem na pausa da coloração.
- Endereço: Av. Leopoldina Salgado, 498A, Centro, Ceres-GO, CEP 76300-152. Instagram @leidehairceres (vitrine de trabalhos).

## Capabilities and Constraints

- Regras completas de negócio, telas e critérios em `SPEC.md` (aprovado em 16/12/2026) e decisões em `docs/DECISOES.md`.
- Serviços com foto, duração e preço; a Leide decide por serviço se o preço aparece. Produtos em vitrine com "Tenho interesse" (sem pagamento no app).
- Cancelar e remarcar só pelo WhatsApp. A cliente vê o horário em "Meus horários" e por um link único.
- LGPD: só nome, WhatsApp e histórico; consentimento no pedido; apagar dados de uma cliente; apagamento automático após 2 anos sem visita.
- Fidelidade é módulo separado, desligado no início, decidido caso a caso pela Leidiana.

## Brand Commitments

- Nome: **Leide Hair Salão de Beleza**.
- Logo **"Fio"**: monograma LH em que a travessa do H é um fio de cabelo.
- Personalidade: estilo, autoridade e beleza feminina.
- Paleta escolhida pela Leide: **"Rosé Elegante"** (restrição de marca; os valores exatos são definidos na criação do visual).
- Voz das mensagens: **curta e direta**, como a Leide escreve ("Agendado").
- **Nunca escrever a palavra "formol"** em nenhum texto, nem para dizer que não tem.
- **Visual no padrão dos apps de agenda** (escolhido pelo Cássio em 16/12/2026, no shape da tarefa 1.2): telas que a cliente já sabe usar, sem invenção. A régua de qualidade é **Booksy** (fluxo de agendar) e **Nubank** (clareza, cor única forte, letra grande). O padrão é executado com capricho total, não como versão "simples". A marca entra pela paleta Rosé Elegante e pelo logo Fio, não por layout diferente.

## Evidence on Hand

- Fotos dos trabalhos: no Google Fotos da Leide; o Cássio exporta uma por serviço. Fotos com rosto de cliente só com autorização.
- Google Business com nota 5.0 — **por decisão do Cássio, o app não mostra a nota nem frases de avaliações**; só o botão "Avaliar no Google".
- Sem depoimentos, números de clientes ou prêmios para citar. Não inventar.

## Product Principles

1. **A Leide no controle:** o app propõe, a Leide confirma. Nada chega à cliente sem passar por ela.
2. **Poucos toques:** cada tela resolve uma coisa; a cliente agenda em até 5 toques depois de escolher o serviço; a Leide aprova em 2.
3. **WhatsApp é o canal:** o app prepara a conversa, não a substitui.
4. **Só o necessário sobre a cliente:** dados mínimos, consentimento claro, fácil de apagar.
5. **Funciona sem o extra:** o app principal funciona 100% com a fidelidade desligada.

## Accessibility & Inclusion

- Público de 18 a 60+: letra confortável (sem texto pequeno demais), alvos de toque grandes, linguagem simples, contraste alto, nada que dependa só de cor.
- Celular primeiro, inclusive Android de entrada e internet móvel lenta.
- Meta: WCAG 2.2 AA.
