# Higor Padilha - Obsidian Portfolio

Portfólio técnico em tema obsidian (`#080A0F`) com arquitetura isométrica 3D, cards metálicos inclináveis, terminal interativo e alternância PT-BR/EN.

## Stack

- HTML, CSS e JavaScript moderno (ES Modules)
- Canvas 2D com projeção isométrica
- Vitest e jsdom
- GitHub Actions e Vercel

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Testes e verificacao

```bash
npm run typecheck
npm test
npm run build
```

O `typecheck` valida a sintaxe dos módulos JavaScript (o projeto não contém TypeScript). O build valida os arquivos, JSONs e tags principais, depois copia os arquivos estáticos para `dist/`, que é o diretório publicado pela Vercel.

## Deploy

O projeto inclui `vercel.json` com clean URLs, sem trailing slash e headers de seguranca. A workflow do GitHub Actions executa install, testes e verificacao em pushes e pull requests para `main`. No push direto para `main`, o deploy para a Vercel ocorre apenas quando `VERCEL_TOKEN` estiver configurado nos secrets do repositório.
