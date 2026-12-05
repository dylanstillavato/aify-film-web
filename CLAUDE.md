# @Film (web)

Landing de descarga de @Film (app de escritorio para Mac) en film.useaify.app. El editor web viejo (FilmCraft en `/app/`) se quitó el 2026-12-05: `/app` lleva a la landing. Es de la familia Aify (@Social, @Pictures, @Film, @Gen).

- **Landing:** React + Vite, sin servidor (`src/componentes/Landing.jsx`). Mismos colores que Aify (`src/index.css`), con el violeta de @Film (`--accent-violet`).
- **Plan y encargos:** `aify-social/docs/aify-film/plan.md`.
- Comprobar: `npm run build` y `npm run lint` (oxlint).
- Textos en español, sin emojis. Los cambios de marca o de landing se enseñan antes de mergear.
