# Instruções para assistentes de IA

Leia o `CONTRIBUTING.md` antes de mudar código e siga as regras dele, principalmente:

- Nunca faça push direto na `main`; trabalhe em branch e abra PR.
- Não quebre o formato dos dados em `localStorage` sem migração em `load()`.
- Aumente a versão de `CACHE` em `sw.js` ao mudar arquivos cacheados.
- Sem dependências externas; textos em português do Brasil; use `esc()` para dados do usuário.
