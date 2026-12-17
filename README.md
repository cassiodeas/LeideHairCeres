# Leide Hair Salão de Beleza: app de agendamento

App para as clientes da Leide marcarem horário pelo celular e para a Leide aprovar os pedidos
e cuidar da agenda. Funciona no navegador e pode ser instalado na tela inicial do Android (PWA).

- O que o app faz e as regras do salão: [`SPEC.md`](SPEC.md)
- Decisões tomadas com o Cássio e a Leide: [`docs/DECISOES.md`](docs/DECISOES.md)
- Andamento das tarefas: [`tasks/todo.md`](tasks/todo.md)
- Como desenvolver: [`CONTRIBUTING.md`](CONTRIBUTING.md)

## Rodar no computador

Precisa do Node 22 ou mais novo.

```bash
npm install
cp .env.example .env   # preencha com as chaves do Supabase de teste
npm run dev            # abre em http://localhost:5173
```

O app antigo (agenda só no celular, sem servidor) está guardado em [`legado/`](legado/) até o lançamento.
