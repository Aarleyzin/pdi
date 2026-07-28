# PDI — Arlindo Orsini

Plano de Desenvolvimento Individual pessoal, construído em **React + TypeScript + Vite**.
Interface dark com fundo estrelado, cards com borda em gradiente, brilho e animações de entrada,
contadores animados e barras de progresso.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

## Deploy — GitHub Pages

Publicado em **https://aarleyzin.github.io/pdi/** a partir da branch `gh-pages`.

Configuração:
- `vite.config.ts` usa `base: '/pdi/'` no build (nome do repositório).
- O `BrowserRouter` usa `basename={import.meta.env.BASE_URL}` para casar com o `base`.
- O build copia `dist/index.html` para `dist/404.html`, servindo o SPA em qualquer rota
  (ex.: dar refresh em `/pdi/metas` continua funcionando).

Para republicar após mudanças:

```bash
npm run build
cp dist/index.html dist/404.html
# publica o conteúdo de dist/ na branch gh-pages
git subtree push --prefix dist origin gh-pages   # ou use o fluxo abaixo
```

> Dica: para automatizar via **GitHub Actions**, adicione um workflow em
> `.github/workflows/` (requer um token com o scope `workflow`) e selecione
> **Settings → Pages → Source: GitHub Actions**.

## Estrutura

- `src/pages/Sobre.tsx` — página inicial com perfil e contadores de tempo animados
- `src/pages/Objetivo.tsx` — trajetória de carreira e metas em andamento
- `src/pages/Metas.tsx` — metas com prazos, progresso e prioridade
- `src/pages/Roadmap.tsx` — stack técnica por categoria
- `src/pages/SoftSkills.tsx` — habilidades comportamentais
- `src/components/Stars.tsx` — fundo estrelado animado
- `src/components/CountUp.tsx` — contador numérico animado
- `src/styles.css` — estilos globais (tema dark/azul)
