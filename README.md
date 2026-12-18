# VFL — Liga Freestyle Venezuela (Web Portal)

[![Deploy VFL Web to GitHub Pages](https://github.com/fyZton/vfl-venezuela/actions/workflows/deploy.yml/badge.svg)](https://github.com/fyZton/vfl-venezuela/actions/workflows/deploy.yml)

Portal web *mobile-first* de estilo broadcast deportivo para la **Liga Freestyle Venezuela (VFL)** — Temporada 2 (`#ElPaísMásHipHop`).

![VFL — Liga Freestyle Venezuela](./public/og-image.jpg)

**Demo en vivo:** https://fyzton.github.io/vfl-venezuela/

## Características
- **Hero Deportivo + Top Batallas T2:** Destacado dinámico de la última jornada completada junto al ranking de las 6 batallas más vistas del canal (`@LigaFreestyleVenezuela`), derivadas automáticamente de los datos de temporada.
- **Jornadas Temporada 2 + Especiales y Archivo:** Selector accesible WAI-ARIA (`tablist` / `tabpanel` con navegación por flechas) por jornada (J01–J04) y archivo histórico (Showcases, Exhibiciones, Play-Off T2 y Final T1) con reproductor embebido `youtube-nocookie`, **Siguiente batalla**, **Compartir en WhatsApp** y suscripción directa a YouTube.
- **Clasificación Oficial Computada:** Tabla generada dinámicamente desde los resultados de cada batalla en `src/data/jornadas.ts` (`PJ`, `PTS`, `V`, `VR`, `DR`, `D`, `PTB`, `MVP`, `Racha`), ordenable sin alterar el ranking oficial ni las zonas de campeonato/descenso, con columna `Competidor` fija (`sticky`) en móvil y desglose del **Formato VFL (4 Rondas)**. *(Nota: los PTB son referenciales hasta sincronizar actas oficiales del jurado VFL).*
- **Roster de MCs e Invitados:** Fichas interactivas ordenadas por posición (`#1`–`#10`) y 4 invitados estelares con estilos, estadísticas, racha, resultados por batalla y catálogo reproducible.
- **Gira Nacional, Entradas y Sponsors:** Ruta dinámica de paradas de la Temporada 2, boletería en **Goliiive** y puntos físicos **Jagi Caps**, modal B2B de solicitud de Media Kit con brief copiable y KPIs derivados automáticamente.

## Stack y Arquitectura
- **React 18 + TypeScript (Strict)**
- **Vite 6 + Tailwind CSS v4**
- **Vitest** para validación automática de integridad referencial, matemática, desempates y permutaciones desordenadas
- **Optimización 4G y WCAG 2.1 AA:** miniaturas YouTube WebP responsivas (`srcSet`/`sizes`), carga no bloqueante de fuentes, `og:image` (1200×630), JSON-LD `SportsOrganization`, gestión de foco en modales/drawer con `inert` en el fondo, navegación por teclado y targets táctiles `>= 44px`.
- **Fuente única de verdad:** agregar o completar la Jornada 5 requiere actualizar `src/data/jornadas.ts` (y el `preload` LCP en `index.html` si cambia la imagen protagonista); Hero, Top Batallas, Tabla, MVPs, KPIs y Gira se derivan automáticamente en `src/domain/standings.ts`.

## Comandos
```bash
npm install
npm run dev        # Servidor de desarrollo
npm run typecheck  # Verificación TypeScript estricta (tsc -b)
npm test           # Tests de integridad, desempates y simulación J05
npm run build      # Compilación TypeScript + bundle de producción
```

## Despliegue
Automatizado en GitHub Pages mediante `.github/workflows/deploy.yml` (ejecuta `npm run typecheck`, `npm test` y `npm run build` antes de publicar cada push a `main`).
