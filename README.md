# Cloudsoft — sitio web

Sitio de Cloudsoft (representante oficial de climatización Samsung en Uruguay), con estética inspirada en samsung.com: hero carrusel a pantalla completa, botones píldora, mosaicos de imagen redondeados, fila de categorías con producto y mega menú con miniaturas. Respeta los tokens del manual de marca (`design/tokens.css`).

## Stack
- Astro 5 (estático) + TypeScript, Content Collections para `src/content/proyectos`.
- CSS propio sobre los tokens de marca (`src/styles/`). Íconos Lucide de 1,5 px.
- Formularios → `api/contact.js` (función de Vercel) → Resend.
- Redirecciones 301 del sitio viejo en `vercel.json`. Sitemap y robots automáticos.

## Comandos
```bash
npm install
npm run dev            # desarrollo: muestra los datos {{CONFIRMAR}} con badge amarillo
npm run build          # producción: oculta los datos sin confirmar
npm run build:preview  # producción pero mostrando los badges (para revisar con el cliente)
npm run preview
```

## Variables de entorno (Vercel)
`RESEND_API_KEY`, `CONTACT_TO` (por defecto info@cloudsoft.com.uy), `CONTACT_FROM`, `CRM_WEBHOOK_URL` (opcional).

## Cargar una obra nueva
1. Copiar un archivo de `src/content/proyectos/` con el nuevo slug.
2. Poner la foto en `src/assets/obras/` y apuntar `portada` a ella.
3. Completar los datos que haya (todos opcionales; lo vacío no se muestra) y `status: "publicado"`.
Los filtros de Sistema y Departamento aparecen solos cuando al menos 3 obras tienen ese dato.

## Estructura
- `src/pages/` — Home, Proyectos (+36 fichas), Soluciones (hub, 6 líneas, landing bomba de calor con simulador), Sectores (hub + 6), Nosotros, Servicio técnico, Profesionales, Contacto, Privacidad, 404.
- `src/data/` — contacto, navegación, sectores, textos de soluciones, catálogo y configuración del simulador (`ehs-simulator.json`).
- `src/assets/` — fotos de obras (de cloudsoft.com.uy), fotografía oficial Samsung y banners propios.
- `docs/`, `design/`, `brief/` — paquete de investigación y manual de marca original.
