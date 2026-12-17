# Instruções para assistentes de IA

Leia o `CONTRIBUTING.md` antes de mudar código e siga as regras dele, principalmente:

- Nunca faça push direto na `main`; trabalhe em branch e abra PR.
- Antes do PR rode `npm run lint`, `npm test` e `npm run build`. Todos precisam passar.
- Stack: Vite + React + TypeScript estrito (PWA), Supabase e Vercel (veja `SPEC.md`, seção 5).
- Textos da interface em português do Brasil, todos em `src/textos.ts`. Nunca use `dangerouslySetInnerHTML` com dado da cliente.
- Senhas e chaves só no `.env` (nunca no código). Novas variáveis entram também no `.env.example`, sem valor.
- Regras de horário são funções puras em `src/regras/`, com testes e cobertura mínima de 90%.
- `legado/` é o app antigo, congelado: não mude nada lá. Ele será apagado depois do lançamento.

## Projeto Leide Hair

- **Leia o `BRIEFING.md` antes de qualquer decisão.** Ele define o que o app faz, a ordem das skills e as regras (LGPD, `.env`, aprovação do Cássio a cada etapa).
- O Cássio não programa: explique curto, em português, com prints e opções para escolher.
- As skills do projeto ficam em `.claude/skills/` (cópias de terceiros com licença MIT/Apache; atualizar só copiando de novo da fonte original).
