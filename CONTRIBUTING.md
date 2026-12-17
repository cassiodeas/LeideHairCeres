# Guia de desenvolvimento: Leide Hair

Bem-vindo(a)! Este guia explica como o projeto está organizado e como enviar mudanças.
Antes de começar, leia o [`SPEC.md`](SPEC.md), que diz o que o app faz e por quê.

## Fluxo de trabalho

- A branch **`main`** é a versão estável e vai para o ar sozinha pela Vercel. **Ninguém faz push direto nela.**
- Toda mudança vai em uma branch própria e entra por **pull request (PR)**, que precisa da
  aprovação do Cássio antes do merge. Cada PR ganha uma prévia da Vercel para conferir no celular.

```bash
git checkout main && git pull
git checkout -b tipo/descricao-curta   # ex.: feat/escolher-horario, fix/intervalo-sabado
# ... faça as mudanças ...
npm run lint && npm test && npm run build
git add -A && git commit -m "feat: tela de escolher horário"
git push -u origin tipo/descricao-curta
# abra o PR no GitHub e preencha o modelo
```

Prefixos de branch e commit: `feat` (funcionalidade), `fix` (correção), `style` (visual),
`docs` (documentação), `refactor` (reorganização sem mudar comportamento), `chore` (manutenção).

PRs pequenos e com um único assunto são revisados mais rápido.

## Rodando localmente

Precisa do **Node 22** ou mais novo.

```bash
npm install
cp .env.example .env     # preencha com as chaves do Supabase de TESTE
npm run dev              # http://localhost:5173
```

| Comando | Para que serve |
|---|---|
| `npm run dev` | Roda o app no computador, recarregando a cada mudança |
| `npm run build` | Confere os tipos e gera a versão de produção em `dist/` |
| `npm test` | Testes das regras (Vitest) |
| `npm run test:cobertura` | Testes com cobertura (mínimo de 90% em `src/regras/`) |
| `npm run test:e2e` | Testes de ponta a ponta no celular simulado (Playwright) |
| `npm run lint` | Confere o padrão do código (ESLint) |

Use o modo de celular do DevTools (largura ~400 px): o app é pensado primeiro para celular Android.

## Organização do código

```
src/
  cliente/      telas da cliente
  leide/        telas da área da Leide
  fidelidade/   módulo de fidelidade (carregado só se ligado)
  componentes/  botões, cartões, calendário, logo
  regras/       lógica pura (horários livres, encaixe, mensagens) + testes
  lib/          conexão Supabase, WhatsApp, notificações
  textos.ts     TODOS os textos da interface
supabase/       migrações do banco e Edge Functions
e2e/            testes Playwright
public/         ícones do app
legado/         app antigo, congelado (será apagado após o lançamento)
```

## Regras importantes

1. **Senhas e chaves nunca entram no código.** Ficam no `.env` (que não vai para o GitHub) e
   nas configurações da Vercel. Toda variável nova entra no `.env.example`, sem o valor.
2. **A cliente nunca lê as tabelas direto.** Ela só usa as funções do banco
   (`horarios_livres`, `criar_pedido`, `ver_horario`). As tabelas têm RLS ligado.
3. **Regras de horário em `src/regras/`**, como funções puras e testadas. Mudou uma regra? Mude o teste junto.
4. **Textos em português do Brasil, todos em `src/textos.ts`**, curtos e no jeito da Leide.
   Há um teste que barra uma palavra proibida pela marca (veja o `PRODUCT.md`).
5. **Dados da cliente:** só nome, WhatsApp e histórico (LGPD). Nunca use `dangerouslySetInnerHTML`.
6. **Mudança no banco** é sempre uma migração nova em `supabase/migrations/`. Teste primeiro no
   projeto de teste do Supabase; na produção, só com o ok do Cássio.
7. Não mexa em `legado/`.

## Identidade visual

O visual segue o padrão dos apps de agenda (veja `PRODUCT.md` e `docs/design/`).
As cores ficam nas variáveis do topo de `src/estilo.css`; a cor da barra do celular fica no
`index.html` (`theme-color`) e no manifesto em `vite.config.ts`. O logo é o componente
`src/componentes/LogoFio.tsx` (o ícone do app é `public/icone.svg`).
