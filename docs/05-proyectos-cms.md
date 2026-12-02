# Sección Proyectos: modelo de contenido y carga autogestionable

El cliente quiere **ir subiendo proyectos de a poco**. Requisitos:
- Que alguien sin conocimientos técnicos cargue una obra nueva en menos de 10 minutos desde el navegador.
- Que una obra con datos mínimos (nombre, sector y fotos) ya se vea bien publicada.
- Que los filtros, las obras relacionadas y "Obras con esta solución" se generen solos.

## Stack recomendado para esta sección
- **Astro Content Collections** (un archivo Markdown por obra en `content/proyectos/`).
- **Keystatic** como CMS visual basado en Git (panel en `/keystatic`, sin base de datos, gratis). Alternativas válidas: Decap CMS o TinaCMS.
- Imágenes en `public/proyectos/{slug}/`, optimizadas con `astro:assets` (AVIF/WebP, `srcset`).
- Si el repo existente del usuario usa otro stack (Next.js, etc.), se mantiene el **mismo modelo de datos** y se adapta el CMS.

## Esquema (frontmatter)

```yaml
title: "Radisson Victoria Plaza"          # obligatorio
slug: "radisson-victoria-plaza"           # obligatorio, único
sector: "hotel"                           # obligatorio: hotel | edificio | oficinas | grandes-superficies | shopping | salud | educacion
featured: false                           # destacada en la home y primero en el listado
order: 0                                  # orden manual dentro de las destacadas
status: "publicado"                       # borrador | publicado
ubicacion:
  ciudad: "Montevideo"
  departamento: "Montevideo"
  barrio: "Centro"                        # opcional
anio: null                                # año de finalización, ej. 2023
tipo_obra: null                           # obra-nueva | reacondicionamiento
sistemas: []                              # lista: vrf | comercial | residencial | ehs | chiller | ventilacion | control
productos: []                             # ej. ["DVM S2", "Cassette 360", "DMS 2.5"]
capacidad: null                           # texto libre con unidad, ej. "180 HP"
unidades_interiores: null
unidades_exteriores: null
superficie_m2: null
cliente: null                             # desarrolladora o propietario, si se autoriza
arquitectura: null
constructora: null
portada: "/proyectos/radisson-victoria-plaza/portada.jpg"   # obligatoria al publicar
galeria: []                               # lista de rutas
testimonio:                               # opcional
  texto: null
  autor: null
  cargo: null
seo:
  description: null                       # si está vacío, se genera desde el sector y la ubicación
legacy_url: "https://cloudsoft.com.uy/obras/hotel/radisson-victoria-plaza/"
```

El **cuerpo** del Markdown es el relato, con 4 encabezados opcionales: `## El desafío`, `## La solución`, `## La ejecución`, `## El resultado`. Si el cuerpo está vacío, la ficha no muestra esas secciones.

## Reglas de renderizado
- Los campos `null` o vacíos **no se muestran** (nada de "N/D").
- Sin `portada`, la obra no se publica (validación de build).
- El chip de sector usa la etiqueta legible definida en `content/config/sectores.json`.
- El listado ordena primero por `featured` y `order`, luego por `anio` descendente y por último alfabéticamente.
- En la home, las destacadas son las primeras 6 con `featured: true`.
- `sistemas` alimenta el filtro y el bloque "Obras con esta solución" en /soluciones/*.

## Flujo de carga para el cliente (en el panel de Keystatic)
1. Entrar a `/keystatic` y elegir **Proyectos → Nuevo**.
2. Completar nombre y sector, y subir la portada y las fotos de la galería (arrastrar y soltar).
3. Completar los datos técnicos que se tengan. Todos son opcionales.
4. Escribir el relato (opcional) usando las 4 secciones sugeridas.
5. Cambiar el estado a **Publicado** y guardar. El sitio se reconstruye solo (deploy automático en Vercel o Netlify).

## Migración inicial
- `content/proyectos/` ya trae **36 archivos** creados a partir del sitio actual, con nombre, slug, sector y `legacy_url`, en estado `borrador` hasta tener la portada.
- Tarea de migración: descargar las fotos actuales de cada obra (las publicó el propio cliente en su web) o pedirlas en alta, colocarlas en `public/proyectos/{slug}/` y pasar a `publicado`.
- Obras sugeridas como `featured` para el lanzamiento: Radisson Victoria Plaza, Piso 40 World Trade Center, Plan Ceibal, Tienda Inglesa, Sanatorio Mautone y Edificio Grand Punta Carretas (validar con el cliente).
