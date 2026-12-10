# Guia de responsividade — The Garage

Este guia aponta onde ficam os ajustes responsivos do sistema e o que cada grupo de regras controla. As regras base de cada arquivo definem o layout desktop; os blocos `@media` abaixo substituem somente o necessário para telas menores.

## Tamanhos de referência

| Dispositivo | Viewport | Regra específica |
| --- | ---: | --- |
| Tablet em pé | 768 × 842 px | `projects.scss`: duas colunas de projetos, com o terceiro bloco centralizado. |
| Mobile S em pé | 320 × 842 px | `projects.scss`: uma coluna de pares imagem/botão; cada foto tem 150 × 150 px. |

Essas regras usam faixas que abrangem os tamanhos informados e aparelhos próximos. O tablet usa o breakpoint de até 850 px, e o Mobile S usa o breakpoint de até 599 px.

## Onde editar

| Arquivo | Área responsiva |
| --- | --- |
| `src/styles.scss` | Regras globais de tela pequena, rolagem horizontal e movimento reduzido. |
| `src/app/app.scss` | Borda e recuos do `app-root`; recuo menor em celulares. |
| `src/app/features/projects/projects.scss` | Coleção da garagem: cartões imagem/botão, tamanho das fotos, tablet, Mobile S e paisagem. |
| `src/app/features/projects/project-detail.scss` | Estudo de caso: imagem, texto em colunas no tablet e conteúdo empilhado no celular. |
| `src/app/shared/shutter/shutter.scss` | Portão da página inicial: texto e cartão de perfil em desktop, tablet e celular. |
| `src/app/shared/profile-card/profile-card.scss` | Espaçamento do cartão de perfil no celular. |
| `src/app/shared/project-card/project-card.scss` | Miniaturas, número, título e status dos cartões de projeto. |
| `src/app/shared/figure-frame/figure-frame.scss` | Proporção e legenda das imagens de projeto. |
| `src/app/shared/project-nav/project-nav.scss` | Tamanho dos links de projeto em telas muito estreitas. |
| `src/app/core/layout/site-header/site-header.scss` | Cabeçalho e marca em celulares. |
| `src/app/core/layout/garage-status/garage-status.scss` | Linha do status do portão. |
| `src/app/core/layout/site-footer/site-footer.scss` | Rodapé e índice em celulares. |
| `src/app/features/experience/experience.ts` | CSS responsivo da página de experiência, dentro do componente. |
| `src/app/features/skills/skills.ts` | CSS responsivo da página de habilidades, dentro do componente. |
| `src/app/features/contact/contact.ts` e `src/app/features/about/about.ts` | Estilos embutidos; os títulos usam `clamp()` para escalar com a tela. |

## Breakpoints usados

- `max-width: 1023px`: tablet. A página de estudo de caso reorganiza a imagem e o conteúdo; o portão também reduz espaços.
- `max-width: 850px`: coleção da garagem usa duas colunas; o terceiro projeto fica centralizado.
- `max-width: 599px`: celular. A coleção passa a uma coluna; há regras gerais para a página inicial e o estudo de caso.
- `max-width: 599px` e `479px`: ajustes para celulares e telefones estreitos.
- `max-width: 380px`: reduz os rótulos de navegação em telas muito estreitas.
- `orientation: landscape`: rearranja alguns elementos quando o telefone está deitado.
- `prefers-reduced-motion`: respeita a preferência de acessibilidade do sistema.

O serviço `src/app/core/services/responsive.service.ts` apenas identifica `mobile`, `tablet` e `coarsePointer` para o TypeScript. O posicionamento e o tamanho visual são controlados pelos arquivos SCSS.

## Imagens dos projetos

A coleção usa o panorama no desktop. Em tablet e celular, o breakpoint remove o panorama e mostra as fotos individuais. Cada bloco usa o campo `image` do projeto em `src/app/data/projects.ts`, portanto a imagem do estudo de caso também aparece na coleção. As imagens estão em `public/assets/garage/`.

Em `src/app/features/projects/projects.scss`, `.car-image` fica oculto no estilo base e aparece nos breakpoints responsivos em 150 × 150 px, limitado por `max-width: 100%`. `object-fit: cover` preenche o quadro sem deformar a imagem. Ajuste as dimensões dentro do `@media` para mudar somente o responsivo. O HTML de cada par imagem/botão está comentado em `src/app/features/projects/projects.html`.

## Como alterar com segurança

1. Abra o SCSS do componente que quer ajustar. Por exemplo, para os cartões da garagem, use `projects.scss`.
2. As declarações fora de `@media` controlam o desktop. Para preservar o layout atual, evite alterá-las; acrescente ou ajuste a regra dentro do breakpoint apropriado.
3. Em `projects.scss`, o breakpoint de 850 px cobre o tablet 768 × 842, e o breakpoint de 599 px cobre Mobile S 320 × 842. No desktop, a grade tem três colunas; no tablet, duas; no celular, uma.
4. `max-width` se aplica ao limite informado e abaixo; `min-width` define o início de uma faixa. Por isso, uma regra de celular normalmente aparece depois de uma regra de tablet.
5. `clamp(mínimo, valor fluido, máximo)` deixa fontes e espaços crescerem com a tela sem ultrapassar os limites.

Os comentários adicionados junto às media queries explicam o objetivo de cada bloco. Ajuste os valores dentro dele e mantenha os comentários para facilitar futuras alterações.
