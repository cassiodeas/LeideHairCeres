# App Salão

Aplicativo web para gestão de salão de beleza: agenda, clientes, serviços, equipe e caixa.
Funciona no celular e no computador, pode ser instalado na tela inicial (PWA) e funciona offline.

## Funcionalidades

- **Agenda** por dia, com filtro por profissional, aviso de conflito de horário e status
  (agendado, concluído, cancelado, faltou)
- **Confirmação por WhatsApp** com mensagem pronta
- **Clientes**: cadastro, telefone, aniversário, observações (alergias, fórmula de cor),
  histórico de visitas e total gasto; aniversariantes do mês em destaque
- **Serviços** com preço e duração (preenchem o agendamento automaticamente)
- **Equipe** com percentual de comissão
- **Caixa**: faturamento, ticket médio, comissões por profissional, despesas, lucro líquido,
  formas de pagamento, faltas e serviços mais feitos, por período
- **Backup**: exportar/importar os dados em arquivo JSON

## Desenvolvimento

Veja o [guia de desenvolvimento](CONTRIBUTING.md).

## Como usar

Os dados ficam salvos no navegador do aparelho (localStorage). Faça backup em **Ajustes**.

Para rodar localmente:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Para usar no celular, publique a pasta em qualquer hospedagem estática com HTTPS
(GitHub Pages, Netlify, Vercel) e use "Adicionar à tela inicial".
