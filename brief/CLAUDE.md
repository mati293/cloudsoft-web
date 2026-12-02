# CLAUDE.md — Web Cloudsoft

Este directorio es el **paquete de diseño y contenido** para construir la nueva web de **Cloudsoft**, representante oficial e importador de climatización Samsung en Uruguay. Leé todo antes de escribir código.

## Orden de lectura
1. `docs/01-brief.md`: objetivos, públicos y alcance.
2. `docs/02-investigacion-de-mercado.md`: contexto, competencia y dirección estética elegida.
3. `docs/03-manual-de-marca.md`: logo, color, tipografía, recursos, fotografía, voz y componentes.
4. `docs/04-arquitectura-y-contenidos.md`: mapa del sitio, secciones de cada página, formularios, SEO y textos base.
5. `docs/05-proyectos-cms.md`: modelo de datos de Proyectos y carga autogestionable.
6. `design/tokens.json` y `design/tokens.css`: **fuente única** de colores, tipografía, espaciado y movimiento.
7. `content/`: proyectos (36), catálogo de productos, configuración de sectores, simulador EHS y redirecciones.

## Stack por defecto
Si el usuario aporta un repositorio o un kit UX/UI propio, **ese repo manda**: adaptá este paquete a su stack y sus componentes, y mantené tokens, contenidos y modelo de datos.
Si no hay repo:
- **Astro 5** + TypeScript, con Content Collections para `content/proyectos`.
- **Tailwind CSS v4**, con los tokens mapeados desde `design/tokens.css` (`@theme`). No inventes colores fuera de los tokens.
- **Keystatic** como CMS (colección `proyectos` con el esquema de `docs/05`).
- Islas interactivas mínimas (filtros de proyectos, simulador EHS, menú mobile, lightbox) en Preact o vanilla TS.
- Formularios: endpoint serverless (Vercel o Netlify) que envía email vía Resend, con destino en la variable `CONTACT_TO` (por defecto `info@cloudsoft.com.uy`).
- Deploy en Vercel. Las redirecciones salen de `content/redirects.json`.

## Reglas de diseño (no negociables)
- **Dirección:** "Ingeniería serena" como base, "La obra como portada" en Proyectos y el **arco** del logo como firma gráfica (ver `docs/02` §5.3 y `docs/03` §5).
- El degradado `--cs-arc` va **solo en trazos finos** (2–4 px), nunca en fondos ni en texto.
- `--cs-cyan` no se usa como texto sobre blanco. Para links usar `--cs-soft-600`.
- `--cs-heat` va **solo** en contenidos de calefacción o bomba de calor.
- Títulos destacados con la firma CLOUD/SOFT: Sora 800 + Sora 300 en la misma línea (máximo uno por sección).
- Datos técnicos (capacidades, años, sistemas) en `--cs-font-mono`, en labels con mayúsculas.
- Fotografía de obra real como protagonista. Nada de fotos de stock de "técnico sonriente".
- Íconos de línea de 1,5 px (Lucide o Phosphor Light).
- Movimiento suave y respetuoso de `prefers-reduced-motion`.

## Reglas de contenido
- Todo en español (Uruguay). Estructura i18n preparada, sin traducir.
- Los textos marcados `{{CONFIRMAR}}` **no se publican** tal cual: dejá un placeholder visible solo en desarrollo (por ejemplo, un badge amarillo) y listalos en un `TODO-CLIENTE.md` al terminar.
- No copiar textos de samsung.com. Escribir texto propio, con el tono definido en `docs/03` §7.
- El lockup "Samsung Official Partner" se usa tal cual (archivo provisto por el cliente). No redibujarlo.
- Campos vacíos en proyectos: no se renderizan (nada de "N/D").

## Calidad
- Lighthouse ≥ 95 en las 4 categorías, en mobile.
- WCAG 2.1 AA: contrastes ya validados en tokens, foco visible, navegación por teclado, `alt` en todas las imágenes, formularios con labels.
- Imágenes con `astro:assets` (AVIF/WebP, `sizes` correctos y lazy salvo el hero).
- Schema.org según `docs/04` §8. Sitemap y robots.txt.
- Probar en 375 px, 768 px, 1280 px y 1440 px.

## Plan de trabajo sugerido
1. Scaffold, tokens en Tailwind, tipografías y layout base (header con mega menú, footer y botón de WhatsApp).
2. Componentes base: Button, Link, Chip, Card de obra, bloque de cifra, sección con arco y formulario.
3. Colección Proyectos, listado con filtros y ficha. Keystatic.
4. Home.
5. Soluciones (plantilla común) más la landing de bomba de calor con simulador.
6. Sectores, Servicio técnico, Profesionales, Nosotros y Contacto.
7. Formularios y endpoint, tracking, SEO, redirecciones y QA.

## Assets
- `assets/logo/cloudsoft-samsung-partner.png`: logo actual (PNG de 400×194, **baja resolución**). Pedir al cliente el **SVG o AI original** y el lockup Samsung oficial. Mientras tanto, usar el PNG solo como placeholder.
- Las fotos de obras no están incluidas: ver la tarea de migración en `docs/05`.
