# ATLAS — Estudio Creativo Independiente

Sitio web de **ATLAS**, un estudio creativo **ficticio** de Buenos Aires dedicado a identidades visuales, archivos digitales y sistemas de movimiento para instituciones culturales. Estética editorial suiza-brutalista: retícula de 12 columnas visible, tipografía condensada, paleta crema / negro / bermellón.

**Demo:** https://juantrezza.github.io/atlas-estudio/

> **Aclaración: todo el contenido es ficticio.** Es un proyecto de portfolio. El estudio no existe; los casos, nombres, clientes, premios, direcciones y datos son de ejemplo. Los correos usan el dominio reservado `.example` (`hola@atlas-estudio.example`) y las redes figuran como `@atlas_estudio (ejemplo)`: no corresponden a ninguna cuenta real. El formulario de contacto no envía nada a ningún servidor.

## Stack

- React 19 + TypeScript (modo estricto)
- Vite
- Tailwind CSS v3 + PostCSS
- React Router con `HashRouter` (compatible con GitHub Pages sin configurar redirecciones)
- [GSAP](https://gsap.com) + ScrollTrigger y SplitText para las animaciones de scroll, y [Lenis](https://lenis.darkroom.engineering) para el scroll suave. Con `prefers-reduced-motion` no se crea ninguna animación ni se activa Lenis
- Carga diferida de las rutas secundarias (`React.lazy` + `Suspense`)
- Íconos de [Lucide](https://lucide.dev)
- Tipografías alojadas en el propio repo con [Fontsource](https://fontsource.org): ninguna request a Google Fonts ni a otros dominios
- Tests end to end con [Playwright](https://playwright.dev) y accesibilidad con [axe-core](https://github.com/dequelabs/axe-core)
- Deploy automático a GitHub Pages con GitHub Actions

## Cómo correrlo

Requiere Node 20.19 o superior.

```bash
npm install
npm run dev       # servidor local en http://localhost:3000/atlas-estudio/
npm run build     # build de producción en dist/
npm run preview   # sirve el build para revisarlo
npm run lint      # chequeo de tipos (tsc --noEmit)
npm run test:e2e  # tests end to end (ver más abajo)
```

## Estructura

```
├── .github/workflows/deploy.yml   # tests en cada push/PR; build + deploy a Pages solo en main, si pasan
├── tests/e2e/                     # tests de Playwright (rutas, menú, filtros, formulario, desborde, movimiento, axe)
├── playwright.config.ts           # webServer sobre npm run preview, base /atlas-estudio/
├── design/                        # export original de Stitch (referencia, no se publica)
├── public/                        # favicon, imagen Open Graph, robots.txt
├── src/
│   ├── components/                # header, footer, secciones de la home, transición de página
│   ├── data/studioData.ts         # contenido: proyectos, servicios, equipo, artículos
│   ├── hooks/                     # useGsapContext, useScrollAnimations, usePrefersReducedMotion
│   ├── lib/                       # gsap.ts, animations.ts, scroll.ts (Lenis), routes.ts (lazy), useDocumentTitle.ts
│   ├── pages/                     # una página por ruta (inicio, trabajos, estudio, servicios, journal, contacto, 404)
│   ├── App.tsx                    # rutas
│   ├── main.tsx                   # punto de entrada
│   └── index.css                  # Tailwind + estilos base
├── index.html                     # metadatos, SEO y Open Graph
├── tailwind.config.js             # tokens de diseño (colores, tipografías, espaciados)
└── vite.config.ts                 # base: '/atlas-estudio/'
```

## Tests

La suite vive en `tests/e2e` y corre contra el build servido por `npm run preview` (`base: /atlas-estudio/`). Playwright levanta el servidor solo.

```bash
npm run build                      # los tests usan dist/, hay que buildear antes
npx playwright install chromium    # una sola vez: descarga el navegador
npm run test:e2e                   # toda la suite
npx playwright test a11y           # solo accesibilidad (axe)
npx playwright test --ui           # modo interactivo
```

Si ya tenés Chrome instalado se puede usar en vez del Chromium de Playwright: `PW_CHANNEL=chrome npm run test:e2e`. Si falla un test quedan trazas en `test-results/` (`npx playwright show-trace <trace.zip>`).

Qué cubre (56 tests, sin esperas de tiempo fijo; todo espera por condición):

- Las 9 rutas: cargan, título de pestaña correcto y cero errores de consola.
- Menú desktop y mobile (abre, foco en Cerrar, Esc cierra, el foco vuelve al botón).
- Filtros de Trabajos y Journal: cambian la cantidad de ítems y el contador, y vuelven a Todos.
- Detalle de proyecto y de artículo, y los enlaces de siguiente.
- Formulario de contacto: vacío da 3 errores, mail inválido marca solo el mail, datos válidos muestran *CONSULTA REGISTRADA* con código, y durante el flujo no sale ninguna request de red.
- 404 de una ruta inexistente.
- Sin desborde horizontal a 320, 360, 390 y 414 px en todas las rutas (y en el formulario con errores y enviado).
- `prefers-reduced-motion`: todo el contenido visible sin scrollear y sin Lenis.
- Sin acumulación de ScrollTriggers al navegar y filtrar varias veces (con `?debug-motion`).
- Accesibilidad con axe en cada ruta, a desktop y mobile: 0 violaciones serias o críticas.

En GitHub Actions, el job `test` corre `tsc`, `build` y estos tests en cada push y pull request; el deploy a Pages solo corre en `main` y depende de que ese job pase (`needs`).

## Accesibilidad

- axe-core (reglas WCAG 2.0/2.1/2.2 A y AA + buenas prácticas): **0 violaciones serias o críticas** y 0 moderadas en las 9 rutas a 1440 px y a 390 px, y en el menú mobile abierto.
- Lighthouse: Accesibilidad **100** en Inicio, Trabajos y Contacto.
- El texto chico en bermellón sobre crema (`#FF3B1F` sobre `#EDE8DC`, contraste 2,91:1) usa la variante `accent-ink` `#CC1900` (≥ 4,5:1). El bermellón original se mantiene en fondos, bordes, hovers y titulares grandes.
- Enlace de salto al contenido, menú mobile como `role=dialog` (el foco va a Cerrar al abrir y vuelve al botón al cerrar) y `prefers-reduced-motion` respetado.

## Rendimiento

Lighthouse 13.8 en modo mobile (throttling simulado por defecto) contra el build servido con `vite preview`:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Inicio | 81 | 100 | 100 | 100 | 1,9 s | 1,9 s | 670 ms | 0 |
| Trabajos | 91 | 100 | 100 | 100 | 1,8 s | 2,9 s | 180 ms | 0 |
| Contacto | 93 | 100 | 100 | 100 | 1,8 s | 3,0 s | 140 ms | 0 |

El Inicio queda por debajo de 90 por el tiempo de bloqueo del hilo principal (TBT): una tarea larga de ~680 ms en el bundle inicial (React, GSAP con ScrollTrigger y SplitText, Lenis y todas las secciones de la home), con ~200 ms de reflows forzados al medir los titulares para las animaciones.

Fuentes: se sirven desde el propio dominio (WOFF2, `font-display: swap`) y las críticas del hero se precargan. Requests externas al cargar la home: **0** (antes eran 5, a `fonts.googleapis.com` y `fonts.gstatic.com`). CLS 0.

## Rutas

| Ruta | Página |
| --- | --- |
| `#/` | Inicio |
| `#/trabajos` | Trabajos |
| `#/trabajos/:slug` | Detalle de proyecto |
| `#/estudio` | Estudio |
| `#/servicios` | Servicios |
| `#/journal` | Journal |
| `#/journal/:slug` | Artículo |
| `#/contacto` | Contacto |
| cualquier otra | 404 |

## Créditos

- **Diseño exploratorio:** Google Stitch.
- **Desarrollo:** con ayuda de IA (Google AI Studio para la primera versión; Claude Code para la auditoría, limpieza y deploy), revisado y ajustado a mano.
- Tipografías: Anton, Archivo Narrow, DM Sans y JetBrains Mono, distribuidas con [Fontsource](https://fontsource.org) bajo licencia SIL OFL.
