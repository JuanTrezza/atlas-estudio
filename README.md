# ATLAS — Estudio Creativo Independiente

Sitio web de **ATLAS**, un estudio creativo **ficticio** de Buenos Aires dedicado a identidades visuales, archivos digitales y sistemas de movimiento para instituciones culturales. Estética editorial suiza-brutalista: retícula de 12 columnas visible, tipografía condensada, paleta crema / negro / bermellón.

**Demo:** https://juantrezza.github.io/atlas-estudio/

> **Aclaración:** es un proyecto de portfolio. El estudio no existe; los casos, nombres, clientes, premios y datos son de ejemplo. El formulario de contacto no envía nada a ningún servidor.

## Stack

- React 19 + TypeScript (modo estricto)
- Vite
- Tailwind CSS v3 + PostCSS
- React Router con `HashRouter` (compatible con GitHub Pages sin configurar redirecciones)
- [GSAP](https://gsap.com) + ScrollTrigger y SplitText para las animaciones de scroll, y [Lenis](https://lenis.darkroom.engineering) para el scroll suave. Con `prefers-reduced-motion` no se crea ninguna animación ni se activa Lenis
- Carga diferida de las rutas secundarias (`React.lazy` + `Suspense`)
- Íconos de [Lucide](https://lucide.dev)
- Deploy automático a GitHub Pages con GitHub Actions

## Cómo correrlo

Requiere Node 20.19 o superior.

```bash
npm install
npm run dev       # servidor local en http://localhost:3000/atlas-estudio/
npm run build     # build de producción en dist/
npm run preview   # sirve el build para revisarlo
npm run lint      # chequeo de tipos (tsc --noEmit)
```

## Estructura

```
├── .github/workflows/deploy.yml   # build + deploy a GitHub Pages en cada push a main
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
- Tipografías: Anton, Archivo Narrow, DM Sans y JetBrains Mono (Google Fonts).
