# AGENTS.md — THE GARAGE

## Fonte de verdade

Este projeto segue a direção visual e funcional descrita em `doc/CONTENT.md` e no prompt aprovado para **THE GARAGE**: tema editorial de garagem em preto, creme e laranja, portão fechado/aberto, coleção com três projetos e páginas de estudo de caso. Estas instruções substituem qualquer briefing anterior sobre neon ciano/magenta, menu NFS ou rota `/projetos`.

As imagens de referência devem ficar em `docs/reference/` quando fornecidas. Até lá, use placeholders locais em gradiente, sem baixar imagens externas. Conteúdo marcado `[CONFIRMAR]` deve permanecer sinalizado; não invente fatos, resultados ou métricas. Não publique dados sensíveis de clientes ou trabalho.

## Regras de código

1. Angular atual com componentes standalone, signals e control flow nativo (`@if`, `@for`, `@switch`). Não use NgModules, `*ngIf` ou `*ngFor`.
2. Proibido `template:` inline. Use `templateUrl` e `styleUrl`; mantenha HTML, TS e SCSS formatados e legíveis.
3. Todo `@for` precisa de `track`; remova imports não usados. TypeScript estrito, sem `any`.
4. Rotas lazy-loaded com `loadComponent`; SSR/prerender habilitado.
5. SCSS com tokens em `src/styles/_tokens.scss`; sem bibliotecas de UI.
6. Respeite `prefers-reduced-motion`, foco visível, navegação por teclado e contraste.
7. Depois de cada etapa execute `npx prettier --write "src/**/*.{ts,html,scss}"` e `ng build`; resolva os erros antes de avançar.
8. Não crie commits sem solicitação explícita.

## Direção visual

- Tokens: `--bg: #111111`, `--surface: #1A1A1A`, `--line: #2B2B2B`, `--accent: #FF6B35`, `--text: #F2E9DA`, `--muted: #9B958B`.
- Títulos condensados em caixa alta; rótulos mono pequenos; texto Inter.
- Linhas finas, cantos retos, parafusos decorativos e faixas diagonais hazard.
- Sem marcas ou logos de fabricantes de automóveis.

## Rotas e conteúdo

- `/`: portão fechado, apresentação do perfil e controle para abrir a garagem.
- `/garagem`: coleção Aliança, BLOOM e RADAR; cartões responsivos e seleção por teclado.
- `/projeto/:slug`: estudo de caso com desafio, solução, entregas, stack, links e navegação anterior/próximo.
- `/contato` e estado 404 temático.
- Dados em `src/app/data/`; textos editoriais em `doc/CONTENT.md`.
- Imagens esperadas em `public/assets/garage/`. Sem imagens remotas.

## SEO e entrega

Cada rota deve definir título e metadados adequados. Incluir Open Graph, `sitemap.xml`, `robots.txt` e README com execução, edição de projetos/imagens e deploy. Evitar dependência de rede durante `ng build`.
