## The brief

A card website has to answer two questions: why would I carry this card, and what would it take to get started? AXIA connects the Premium card’s rewards story to the practical next steps: comparing memberships, trying an application, and finding answers in the Help Center.

My work covered product storytelling, interface design, the design system, motion, and frontend implementation. AXIA is a working frontend concept. Pricing and transactions are illustrative, and the sample application runs entirely in the browser.

## Product storytelling

The homepage starts with the Premium card, then puts the rewards in contexts visitors can picture: spending abroad, paying for an AI subscription, or picking up coffee and flowers in Toronto. Each section answers one question. Pricing and Get AXIA stay available through the main navigation so visitors can act when they have enough information.

I simplified the navigation by making Personal a direct link and using **Get AXIA** consistently for the application flow. The pricing page puts Standard, Premium, and Platinum side by side. The eight-step application presents one question at a time, with progress and back navigation. Answers stay in browser state and clear when the demo ends. The homepage FAQ and searchable Help Center draw from the same content.

## Motion with a purpose

The wallet sequence connects the physical card to its digital versions. The card lifts from a blue wallet, rotates as two phones move into view, and settles into Apple Wallet and Google Wallet. Reusing the same card artwork throughout makes it easy to follow the object through the transition. On short viewports and with reduced motion enabled, both wallets appear together in a static layout.

The cashback demo uses a rolling total to show how sample purchases add up. Activating the stack pauses the feed and expands the transactions so visitors can read them at their own pace. The support preview uses a short message sequence to set expectations for getting help. With reduced motion, the completed conversation appears immediately.

## From design system to code

Marcellus gives display headings an editorial character, while DM Sans handles navigation, form controls, and body copy. Cream and ink anchor the light and dark surfaces. Forest green identifies support, and pale sage marks focus and progress in the application.

The Figma foundations map to CSS variables and reusable component styles. The handoff records button, field, progress, and choice-card states alongside the motion storyboards. React, TypeScript, and Vite power the frontend. Motion for React drives the scroll-linked sequences, while a reusable Three.js card renderer carries the same material, pinstripe, and lighting treatment across the homepage, wallet scene, pricing, and application.

## Figma walkthrough

The annotated overview documents ten homepage sections, from the Premium hero to the FAQ and footer. It includes the wallet storyboard, support animation timing, and alternate Toronto merchant states alongside implementation notes.

[Open the AXIA design file in Figma](https://www.figma.com/design/ADZm1ZUbGWS1tkjrhVwfwb?node-id=2009-2)

## Outcome and next steps

The prototype connects discovery, plan comparison, a sample application, and self-service help into one journey people can try. The wallet sequence is a useful example of how the work came together: a Figma storyboard, a shared card renderer, scroll-driven motion, and a static fallback.

Before a production launch, I’d test whether visitors can explain cashback eligibility, distinguish two tiers, and recognize where the sample application ends. I’d also profile the card renderer on representative mobile devices to see whether a lighter initial render would help.
