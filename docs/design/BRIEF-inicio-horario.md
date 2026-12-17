# Brief de design: Início e Escolher horário

Resultado do `/impeccable shape` da tarefa 1.2. Status: **aprovado pelo Cássio em 17/12/2026** (sem preço de serviço).
Rascunho visual: `padrao-agenda.png` (nesta pasta). As cores e o tamanho das telas no rascunho são uma referência, não a versão final.

## Para quem e para quê
- **Quem usa:** clientes da Leide, de 18 a 60+ anos, quase todas pelo celular Android, muitas com pouca intimidade com apps.
- **O que a tela precisa fazer:** a cliente abre o app, vê se tem horário marcado e marca um novo em **3 passos** (serviço → dia e hora → nome e WhatsApp).
- **Deu certo quando:** a cliente marca sozinha, sem mandar mensagem perguntando "tem horário?".

## Direção escolhida
**Padrão de apps de agenda**, no capricho de **Booksy** (fluxo) e **Nubank** (clareza).
- Fundo branco, uma cor forte só (rosé escuro) para o que é clicável e para o que está selecionado.
- Letra Figtree, grande: texto mínimo de 16 px, horários com 17 px.
- Logo Fio no topo da Início. Ícones desenhados em traço, sem emoji.
- Botões e horários com no mínimo 48 px de altura.

## Telas
**Início**
- Nome do salão, endereço e "só com horário marcado".
- Aviso "Aberto agora / Fechado, abre amanhã às 9h".
- Botão grande **Agendar horário**.
- Cartão **Seu próximo horário**, com a situação dele: *Aguardando a Leide confirmar* (amarelo) ou *Confirmado* (verde).
- Prévia de serviços **sem preço** (nome e duração), e o link "Ver todos".
- Menu de baixo: Início · Serviços · Meus horários · Salão.

**Escolher horário (passo 2 de 3)**
- Barra de progresso com 3 passos.
- O serviço escolhido aparece no alto, com o link "Trocar".
- Faixa de dias que vai de hoje até 7 dias à frente. Ficam apagados os dias antes da antecedência mínima de 2 dias e o domingo.
- Horários em grade de 3 colunas, separados em Manhã e Tarde.
- Rodapé fixo com o resumo (dia, hora de início e de fim) e o botão **Continuar**. Sem preço.

## Situações que precisam de tela
- Cliente sem horário marcado: o cartão some e o botão continua.
- Dia sem vaga: aparece "Sem horários neste dia" e o atalho **Ver o próximo dia com vaga**.
- Salão fechado ou dia bloqueado pela Leide: o dia fica apagado e não dá para tocar.
- Carregando: blocos cinza no lugar dos horários, sem girar.
- Sem internet: aparece o aviso "Sem conexão. Tente de novo" com um botão.
- Horário que alguém pegou no meio do caminho: no passo 3 aparece "Esse horário acabou de ser marcado, escolha outro".
- Progressiva: aparece "Duração de 3h a 5h; reservamos 5h". O horário só aparece se as 5h couberem antes do fechamento.

## Limites
- Preço de serviço não aparece para a cliente, a não ser que a Leide ligue "mostrar preço" naquele serviço.
- Nunca escrever "formol". Não mostrar nota nem avaliações do Google.
- Contraste WCAG 2.2 AA. Funciona com a letra do celular aumentada.
- O visual nasce aqui e é montado de verdade na tarefa 1.3 (visual base).
