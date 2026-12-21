# Hub Médico

Site de página única que reúne links para meus outros sites médicos.

## Como adicionar um site

Abra `index.html`, localize a lista `SITES` no final do arquivo e adicione um bloco:

```js
{ nome: "Nome do site", descricao: "Descrição curta.",
  url: "https://...", icone: "💊", categoria: "Categoria" },
```

## Publicação

Ative o GitHub Pages em **Settings → Pages → Deploy from a branch → `main` / root**.
