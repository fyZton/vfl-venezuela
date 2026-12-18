# VFL — Liga Freestyle Venezuela (Web Portal)

Portal web *mobile-first* de estilo broadcast deportivo para la **Liga Freestyle Venezuela (VFL)** — Temporada 2 (`#ElPaísMásHipHop`).

**Demo en vivo:** https://fyzton.github.io/vfl-venezuela/

## Características
- **Hero Deportivo + Top Batallas T2:** Destacado de la última jornada en Maracay junto al ranking de las 6 batallas más vistas del canal (`@LigaFreestyleVenezuela`), derivadas automáticamente de los datos de temporada.
- **Jornadas Temporada 2 + Especiales y Archivo:** Selector por jornada (J01–J04) y archivo histórico (Showcases, Exhibiciones, Play-Off T2 y Final T1) con reproductor embebido `youtube-nocookie`, botón de **Siguiente batalla**, **Compartir en WhatsApp** y suscripción directa a YouTube.
- **Clasificación Oficial Computada:** Tabla generada dinámicamente desde los resultados de cada batalla en `src/data/jornadas.ts` (`PJ`, `PTS`, `V`, `VR`, `DR`, `D`, `PTB`, `MVP`, `Racha`), ordenable sin alterar el ranking oficial ni las zonas de campeonato/descenso, con columna `Competidor` fija (`sticky`) en móvil y desglose del **Formato VFL (4 Rondas)**.
- **Roster de MCs e Invitados:** Fichas interactivas de los 10 MCs oficiales y 4 invitados estelares con estilos, estadísticas, racha y catálogo reproducible de sus batallas.
- **Gira Nacional, Entradas y Sponsors:** Ruta de paradas de la Temporada 2, boletería oficial en **Goliiive** y puntos físicos **Jagi Caps**, bloque comercial para marcas con KPIs y separación entre aliados comerciales y producción técnica.

## Stack y Arquitectura
- **React 18 + TypeScript (Strict)**
- **Vite 6 + Tailwind CSS v4**
- **Vitest** para validación automática de integridad referencial y matemática de la tabla
- **Optimización 4G y SEO:** miniaturas YouTube WebP por tamaño (`mqdefault` / `sddefault` / `maxresdefault`), OpenGraph `og:image` (1200×630), JSON-LD `SportsOrganization` y accesibilidad WCAG 2.1 AA (foco en modales, teclado, contrastes y targets táctiles `>= 44px`).
- **Fuente única de verdad:** agregar la Jornada 5 requiere únicamente actualizar `src/data/jornadas.ts`; Hero, Top Batallas, Tabla, MVPs y Gira se derivan automáticamente en `src/domain/standings.ts`.

## Comandos
```bash
npm install
npm run dev        # Servidor de desarrollo
npm test           # Tests de integridad de datos y clasificación
npm run build      # Compilación TypeScript + bundle de producción
```

## Despliegue
Automatizado en GitHub Pages mediante `.github/workflows/deploy.yml` (ejecuta `npm test` y `npm run build` antes de publicar cada push a `main`).
