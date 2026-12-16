# BRIEFING — App do Salão Leide Hair

> Documento de referência do projeto. Consultar sempre antes de decidir ou construir algo.

Vamos criar o APP DO SALÃO LEIDE HAIR. Eu sou o Cássio: não programo, prefiro tudo visual, com botões e prints, e explicação curta em português do Brasil. A dona do salão é a Leidiana (Leide), minha esposa; ela vai usar a área administrativa e deve participar das decisões.

## 1. Dados do salão

- Leide Hair Salão de Beleza — Av. Leopoldina Salgado, 498A, Centro, Ceres-GO, CEP 76300-152
- WhatsApp (62) 98442-5880 — atendimento SÓ com horário marcado
- Horário: seg a sex 9h–19h, sáb 8h–13h
- Especialidades: cortes, progressiva/alisamentos (SEM formol, nunca citar formol), escova, mechas, tranças
- Instagram @leidehairceres; Google Business com nota 5.0; catálogo do WhatsApp Business com 6 serviços (perguntar à Leide nomes, durações e preços)
- Link de agendamento já usado: https://wa.me/5562984425880?text=Oi%20Leide!%20Quero%20agendar%20um%20hor%C3%A1rio
- Marca: logo "Fio" (monograma LH em que a travessa do H é um fio de cabelo); passar estilo, autoridade e beleza feminina. Houve duas propostas de paleta: "Rosé Elegante" e "Preto & Lilás" — perguntar qual seguir.
- Fotos dos trabalhos ficam no Google Fotos da Leide; pedir ao Cássio para exportar as que forem usadas.

## 2. O que o app faz (módulo principal — tudo isto)

**Área da CLIENTE** (celular primeiro, instalável como app/PWA, sem loja):
- serviços com foto, duração e preço (a Leide decide se mostra preço)
- agendar: serviço → dia → horário livre → nome e WhatsApp → confirmar
- ver, cancelar e remarcar o próprio agendamento
- botões: Como chegar (Google Maps), Instagram, Avaliar no Google, WhatsApp

**Área da LEIDE** (com senha):
- agenda do dia/semana em calendário, bloqueio de horários e folgas
- cadastro/edição de serviços (nome, foto, duração, preço)
- clientes com histórico de atendimentos
- botão de lembrete/confirmação pelo WhatsApp via link wa.me com mensagem pronta (sem API paga nesta fase)
- resumo do mês: atendimentos e faturamento

## 3. Sistema de fidelidade (módulo paralelo)

- Planejar junto no SPEC.md, construir SEPARADO (pasta/branch própria), ligado por uma chave liga/desliga que começa DESLIGADA.
- Ideia inicial: pontos por atendimento, recompensas definidas pela Leide, aniversário da cliente, indicação de amiga. Confirmar regras na entrevista.
- O app principal tem que funcionar 100% sem a fidelidade.

## 4. Skills — usar nesta ordem (uma por etapa, sem duplicar)

1. **/grill-me** — entrevista para fechar requisitos antes de qualquer código. Uma pergunta por vez, linguagem simples, com opções para escolher.
2. **agent-skills** (spec e planejamento) — escrever SPEC.md com telas, regras e etapas; mostrar resumo visual das telas para aprovação.
3. **/impeccable init** com a identidade do Leide Hair; depois **/impeccable shape** nas telas principais e mostrar 2 opções antes de construir. Ao fim de cada tela: **/impeccable critique** e **/impeccable polish**.
4. **superpowers** — construir em etapas: planejar, programar, testar e corrigir cada parte antes de seguir. Testar como cliente agendando e como a Leide aprovando.
5. **marketing-psychology + pricing** — só para textos da tela de serviços, combos e chamadas.

As skills ficam em `.claude/skills/` neste repositório (cópias das originais, com a licença de cada uma).

## 5. Regras

- Tecnologia: a opção mais simples e barata de manter (gratuita para começar), online para as clientes acessarem pelo celular. Explicar em 3 linhas e pedir aprovação antes.
- LGPD: guardar só o mínimo (nome, WhatsApp, histórico), pedir consentimento no agendamento, permitir apagar os dados de uma cliente.
- Nada de senhas ou chaves no código: usar .env e explicar onde configurar.
- Ao fim de cada etapa: mostrar o que ficou pronto (prints ou link), o que falta e o que o Cássio precisa fazer.
- Criar um LEIA-ME.txt simples para a Leide usar a área dela.
