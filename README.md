# Lost Ground 2.0

Juego de supervivencia en HTML + JavaScript + Three.js. Funciona sin conexión y se instala como app.

## Instalar en el teléfono
1. En GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
2. Espera 1–2 minutos y abre `https://jdavid280513-bit.github.io/Lost-Ground2.0/` en Chrome.
3. Menú ⋮ → **Instalar app** (o **Agregar a pantalla de inicio**).

## Archivos principales
- `index-hd3.html`: juego actual. `index.html` solo redirige a él.
- `mejoras.js`, `supervivencia.js`: mejoras y supervivencia.
- `refugio-colision.js`: colisión del cobertizo (refugio nivel 1).
- `hud/`: controles táctiles. `sw.js`: modo sin conexión (sube `VERSION` al cambiar archivos).

## Cambios en 2.0
- Las paredes y postes del cobertizo ya no se pueden traspasar.
