# Guia de desenvolvimento — App Salão

Bem-vindo(a)! Este guia explica como o projeto está organizado e como enviar mudanças.

## Fluxo de trabalho

- A branch **`main`** é a versão estável. **Ninguém faz push direto nela.**
- Toda mudança vai em uma branch própria e entra por **pull request (PR)**, que precisa da
  aprovação do Cássio antes do merge.

```bash
git checkout main && git pull
git checkout -b tipo/descricao-curta   # ex.: feat/identidade-visual, fix/conflito-horario
# ... faça as mudanças ...
git add -A && git commit -m "feat: aplica cores e logo do salão"
git push -u origin tipo/descricao-curta
# abra o PR no GitHub e preencha o modelo
```

Prefixos de branch e commit: `feat` (funcionalidade), `fix` (correção), `style` (visual),
`docs` (documentação), `refactor` (reorganização sem mudar comportamento).

PRs pequenos e com um único assunto são revisados mais rápido.

## Rodando localmente

Não há build nem dependências. Basta servir a pasta:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Use o modo de celular do DevTools (largura ~400 px): o app é pensado primeiro para celular.

> **Cache do service worker:** o `sw.js` guarda os arquivos para funcionar offline. Se uma
> mudança não aparecer, use DevTools → Application → Service Workers → "Update on reload",
> ou recarregue com Ctrl+Shift+R.

## Organização do código

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura: topo, área `#view`, barra de abas, modal e toast |
| `styles.css` | Todo o visual. **As cores da marca ficam nas variáveis `:root`** no topo |
| `app.js` | Toda a lógica, dividida em seções comentadas (Armazenamento, Agenda, Clientes, Serviços, Equipe, Caixa, Ajustes) |
| `sw.js` | Service worker (cache offline) |
| `manifest.json` / `icon.svg` | Instalação na tela inicial (nome, cores e ícone do app) |

### Como o `app.js` funciona

- Todos os dados ficam no objeto `db`, salvo no `localStorage` com a chave `salao-dados-v1`.
  Depois de alterar `db`, chame `save()`.
- `render()` redesenha a aba atual. Cada aba tem uma função `renderXxx(v)` que monta o HTML.
- Formulários usam `abrirModal(html, onSubmit, onRender)`. O `onSubmit` recebe o `FormData` e
  o `value` do botão clicado; retornar `false` mantém o modal aberto.
- **Sempre use `esc()`** ao colocar no HTML um texto digitado pelo usuário (evita quebra de
  layout e injeção de código).
- Valores em dinheiro: `brl()`. Datas são strings `AAAA-MM-DD`; horas, `HH:MM`.

## Regras importantes

1. **Não quebre os dados já salvos.** Se mudar o formato de `db`, escreva uma migração em
   `load()` e explique no PR. Se o formato mudar sem migração, os salões perdem os dados.
2. **Ao mudar qualquer arquivo listado em `sw.js`, aumente a versão** de `CACHE`
   (`salao-v1` → `salao-v2`), senão os aparelhos continuam com a versão antiga.
3. Nada de bibliotecas externas ou CDN sem combinar antes: o app precisa funcionar offline.
4. Textos da interface em português do Brasil.
5. Teste no celular (ou no modo celular do navegador) antes de abrir o PR.

## Identidade visual

Para trocar a marca do salão:

- Cores: variáveis em `styles.css` (`--pri`, `--pri-l`, `--bg`, …) **e** `theme_color` /
  `background_color` em `manifest.json` **e** `<meta name="theme-color">` no `index.html`.
- Nome: `DEFAULT.config.nome` em `app.js` e `name`/`short_name` em `manifest.json`.
- Ícone: substitua `icon.svg` (e, se possível, adicione PNGs 192×192 e 512×512 no manifest).
