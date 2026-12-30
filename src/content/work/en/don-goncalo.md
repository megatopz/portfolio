---
title: Don Gonçalo
year: 2026
role: Design and development
disciplines: [Product, Web]
summary: 'Platform for the restaurant where I was the pizzaiolo: digital menu, daily dishes, reservations and back office. The public site runs as a static version for now.'
url: https://dongoncalo.com
order: 1
status: published
accent: '#6B1F3A'
cover: ../../../assets/work/don-goncalo/site-inicio.webp
coverAlt: 'Home page of the Don Gonçalo site: a pizza coming out of the oven, with the restaurant name over it.'
featuredTitle: 'Don Gonçalo — from kitchen to code.'
featuredText: "I was the restaurant's pizzaiolo; then I designed and built its platform: digital menu, daily dishes, reservations and back office."
facts:
  - label: Client
    value: Don Gonçalo restaurant, Sever do Vouga
  - label: When
    value: July to September 2026, redesign in December
  - label: Stack
    value: React, Vite, TypeScript, Tailwind, Node.js, Express, Prisma, PostgreSQL, Zod
---

## From kitchen to code

I worked at Don Gonçalo as a waiter, kitchen assistant and, above all, pizzaiolo. I knew the menu, the hours and the questions that came in by phone before I designed a single screen.

Finding out the menu, the daily dishes or whether there was a table always meant calling the restaurant. The platform answers those three questions without taking anyone away from the oven.

## What I built

- **Public site** in Portuguese and English, installable on the phone (PWA).
- **Digital menu** with 87 items in 8 categories.
- **Daily dishes**, published by the restaurant on the days lunch is served.
- **Reservations**, confirmed by hand by the restaurant.
- **Back office** to manage the menu, the daily dishes and the reservations.

![The site on a phone: home, menu, daily dishes and reservations.](../../../assets/work/don-goncalo/site-telemovel.webp)

## A menu with the kitchen's rules

The database follows how the kitchen works, not a generic shop model. Pizzas come in two sizes with different prices, but the Mário, the junior pizza, only comes in small. Drinks are split into subcategories. Whether the kitchen is open is worked out from the schedule, in Lisbon time.

## Reservations the restaurant controls

Every request arrives as pending, and the restaurant accepts it, declines it or marks it as spam. The customer gets the answer by email. Before a request reaches the list, it goes through several layers against spam: a hidden field for bots, Cloudflare Turnstile and a limit on requests per address. Old reservations are deleted automatically.

![Reservation page, with name, contact, date, time and party size.](../../../assets/work/don-goncalo/reservar.webp)

![Back office: list of reservations marked pending, accepted, declined and spam.](../../../assets/work/don-goncalo/backoffice-reservas.webp)

_Screenshots taken with test data._

## The back office

The restaurant changes prices, hides sold-out items and publishes the daily dishes without asking me. Access uses sessions, CSRF protection and a limit on login attempts.

![Back office: the Pizzas category of the menu, with each item's price and availability.](../../../assets/work/don-goncalo/backoffice-carta.webp)

![Back office: today's daily dishes, by soup, meat, fish and pizza.](../../../assets/work/don-goncalo/backoffice-pratos.webp)

## Three technical problems

- **Service worker.** The first caching strategy kept serving old versions of the site. I rewrote it so a new version reaches people who already had the app installed.
- **Domain move.** When the API moved to api.dongoncalo.com, the security policy (CSP) blocked its requests until it was updated.
- **Dates near midnight.** A date stored in UTC can land on a different day from Lisbon time. Reservations and daily dishes now handle dates without a time, in the restaurant's time zone.

## Where it stands

The public menu is online as a static version, at the restaurant's choice. Reservations, daily dishes and the back office are built and working, and switch on when the restaurant wants to use them.
