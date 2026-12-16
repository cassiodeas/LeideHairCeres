# Instruções para assistentes de IA

Leia o `CONTRIBUTING.md` antes de mudar código e siga as regras dele, principalmente:

- Nunca faça push direto na `main`; trabalhe em branch e abra PR.
- Não quebre o formato dos dados em `localStorage` sem migração em `load()`.
- Aumente a versão de `CACHE` em `sw.js` ao mudar arquivos cacheados.
- Sem dependências externas; textos em português do Brasil; use `esc()` para dados do usuário.

## Projeto Leide Hair

- **Leia o `BRIEFING.md` antes de qualquer decisão.** Ele define o que o app faz, a ordem das skills e as regras (LGPD, `.env`, aprovação do Cássio a cada etapa).
- O Cássio não programa: explique curto, em português, com prints e opções para escolher.
- As skills do projeto ficam em `.claude/skills/` (cópias de terceiros com licença MIT/Apache; atualizar só copiando de novo da fonte original).
