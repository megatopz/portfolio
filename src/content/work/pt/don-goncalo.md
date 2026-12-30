---
title: Don Gonçalo
year: 2026
role: Design e desenvolvimento
disciplines: [Produto, Web]
summary: 'Plataforma do restaurante onde fui pizzaiolo: carta digital, pratos do dia, reservas e backoffice. O site público está, por agora, em versão estática.'
url: https://dongoncalo.com
order: 1
status: published
accent: '#6B1F3A'
cover: ../../../assets/work/don-goncalo/site-inicio.webp
coverAlt: 'Início do site do Don Gonçalo: uma pizza a sair do forno, com o nome do restaurante por cima.'
featuredTitle: 'Don Gonçalo — da cozinha ao código.'
featuredText: 'Fui pizzaiolo no restaurante; depois desenhei e construí a plataforma dele: carta digital, pratos do dia, reservas e backoffice.'
facts:
  - label: Cliente
    value: Restaurante Don Gonçalo, Sever do Vouga
  - label: Quando
    value: Julho a setembro de 2026, novo design em dezembro
  - label: Stack
    value: React, Vite, TypeScript, Tailwind, Node.js, Express, Prisma, PostgreSQL, Zod
---

## Da cozinha ao código

Trabalhei no Don Gonçalo como empregado de mesa, ajudante de cozinha e, sobretudo, pizzaiolo. Conhecia a carta, os horários e as perguntas que chegavam por telefone antes de desenhar um único ecrã.

Saber a carta, os pratos do dia ou se havia mesa obrigava sempre a ligar para o restaurante. A plataforma responde a essas três perguntas sem ocupar quem está ao forno.

## O que construí

- **Site público** em português e inglês, instalável no telemóvel (PWA).
- **Carta digital** com 87 artigos em 8 categorias.
- **Pratos do dia**, publicados pelo restaurante nos dias em que há almoço.
- **Reservas** com confirmação manual pelo restaurante.
- **Backoffice** para gerir a carta, os pratos do dia e as reservas.

![O site no telemóvel: início, carta, pratos do dia e reservas.](../../../assets/work/don-goncalo/site-telemovel.webp)

## Uma carta com as regras da cozinha

A base de dados segue a forma como a cozinha trabalha, e não um modelo genérico de loja. As pizzas têm dois tamanhos com preços diferentes, mas a Mário, a pizza júnior, existe só em pequeno. As bebidas dividem-se em subcategorias. O estado da cozinha, aberta ou fechada, calcula-se a partir do horário, na hora de Lisboa.

## Reservas que o restaurante controla

Cada pedido chega como pendente, e é o restaurante que o aceita, recusa ou marca como spam. O cliente recebe a resposta por email. Antes de um pedido chegar à lista, passa por várias camadas contra spam: um campo escondido para robôs, a verificação Cloudflare Turnstile e um limite de pedidos por endereço. As reservas antigas apagam-se sozinhas.

![Página de reserva, com nome, contacto, data, hora e número de pessoas.](../../../assets/work/don-goncalo/reservar.webp)

![Backoffice: lista de reservas com os estados pendente, aceite, recusada e spam.](../../../assets/work/don-goncalo/backoffice-reservas.webp)

_Capturas feitas com dados de teste._

## O backoffice

O restaurante muda preços, esconde artigos esgotados e publica os pratos do dia sem me pedir nada. O acesso tem sessão, proteção contra CSRF e limite de tentativas de login.

![Backoffice: a categoria Pizzas da carta, com preço e disponibilidade de cada artigo.](../../../assets/work/don-goncalo/backoffice-carta.webp)

![Backoffice: os pratos do dia de hoje, por sopa, carne, peixe e pizza.](../../../assets/work/don-goncalo/backoffice-pratos.webp)

## Três problemas técnicos

- **Service worker.** A primeira estratégia de cache guardava versões antigas do site. Reescrevi-a para que uma versão nova chegue a quem já tinha a app instalada.
- **Mudança de domínio.** Ao passar a API para api.dongoncalo.com, a política de segurança (CSP) bloqueava os pedidos até ser atualizada.
- **Datas perto da meia-noite.** Uma data guardada em UTC pode mudar de dia em relação à hora de Lisboa. Reservas e pratos do dia passaram a tratar as datas sem hora, no fuso do restaurante.

## Onde está hoje

A carta pública está online em versão estática, por opção do restaurante. As reservas, os pratos do dia e o backoffice estão implementados e a funcionar, e ligam-se quando o restaurante os quiser usar.
