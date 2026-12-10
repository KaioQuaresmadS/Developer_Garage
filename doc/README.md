# THE GARAGE — guia do projeto

## Rodar localmente

Na raiz do repositório:

```bash
npm install
npm start
```

Abra `http://localhost:4200/`. Para validar a compilação de produção, execute `ng build`.

## Conteúdo e projetos

O texto editorial e os campos pendentes ficam em [`CONTENT.md`](CONTENT.md). Os dados consumidos pelo Angular ficam em `src/app/data/projects.ts` e devem seguir o modelo definido em `doc/AGENTS.md`. Para adicionar um projeto:

1. Adicione os dados tipados em `src/app/data/projects.ts`, incluindo slug único, índice, conteúdo do estudo, stack, legenda e links.
2. Coloque a imagem em `public/assets/garage/` e referencie-a pelo caminho `/assets/garage/nome-do-arquivo.webp`.
3. Atualize os textos de navegação/índice e metadados conforme necessário.
4. Não preencha itens `[CONFIRMAR]` nem invente métricas sem validação.

As imagens de referência, quando disponíveis, devem ser colocadas em `docs/reference/`. Até lá, use placeholders locais e não busque imagens externas.

## Deploy

O app tem SSR habilitado. Para hospedagem estática, configure prerender e publique os arquivos gerados pelo build no provedor escolhido. Para SSR, use um ambiente Node compatível com o artefato de servidor produzido pelo Angular CLI. Configure domínio e URL canônica antes de publicar sitemap e metadados sociais.

## Pendências de conteúdo

Consulte a lista de confirmações no fim de `CONTENT.md`: nome público, entregas, links de projetos e dados verificáveis.
