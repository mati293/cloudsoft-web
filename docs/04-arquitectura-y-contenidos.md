# Arquitectura del sitio y contenidos

## 1. Mapa del sitio

```
/                                  Home
/nosotros                          Empresa, equipo, cómo trabajamos, partner Samsung
/soluciones                        Hub de soluciones
  /soluciones/vrf-dvm              Sistemas VRF DVM S / S2
  /soluciones/bomba-de-calor       Bomba de calor aire-agua EHS (landing + simulador)  ★
  /soluciones/comercial            Split comercial: cassette 360, WindFree, ducto, piso-techo
  /soluciones/residencial          Split y multi split residencial, WindFree
  /soluciones/chiller              DVM Chiller / agua fría industrial
  /soluciones/ventilacion          ERV, recuperadores de energía, integración AHU
  /soluciones/control              DMS, SmartThings Pro, BACnet/LonWorks
/sectores                          Hub por sector (vertical)
  /sectores/hoteleria
  /sectores/edificios-residenciales
  /sectores/oficinas
  /sectores/retail-y-grandes-superficies
  /sectores/salud
  /sectores/educacion
/proyectos                         Listado con filtros                                 ★
  /proyectos/[slug]                Ficha de obra
/servicio-tecnico                  Post venta, mantenimiento, repuestos, formulario de servicio
/profesionales                     Para arquitectos, ingenieros e instaladores: recursos y soporte de ingeniería
/contacto                          Formulario segmentado, mapa, WhatsApp
/novedades (opcional v1.1)         Noticias, lanzamientos, prensa
/legal/privacidad
```

**Navegación principal:** Soluciones ▾ · Sectores ▾ · Proyectos · Servicio técnico · Nosotros · [Cotizar proyecto] (botón primario)
**Utilitaria (top bar o footer):** Profesionales · Teléfono 2709 3737 · WhatsApp
**Mega menú de Soluciones:** dos columnas: "Por sistema" (las 7 líneas) y "Por sector" (los 6), más una tarjeta destacada "Bomba de calor EHS · Calculá tu ahorro".

---

## 2. Home: secciones en orden

1. **Hero (navy-900 con halo `air`):**
   - Label mono: `REPRESENTANTE OFICIAL SAMSUNG · URUGUAY`
   - H1 display: **"Ingeniería en** <light>climatización.</light>**"** (800/300)
   - Bajada: "Diseñamos, instalamos y mantenemos sistemas térmicos con tecnología Samsung para edificios, empresas y hogares."
   - Llamados: [Cotizar proyecto] [Ver obras →]
   - Visual: video en loop corto (sin audio) o slideshow lento de 3 obras emblemáticas (Radisson, WTC, un edificio). El **arco** se dibuja bajo el H1 al cargar.
   - En la parte inferior, una tira con 3 cifras: `36+ obras` · `{{CONFIRMAR}} años` · `Técnicos certificados Samsung`.
2. **Selector de perfil:** "¿Qué necesitás climatizar?" con 4 tarjetas: Un edificio · Mi empresa · Mi casa · Soy profesional. Cada una lleva a su recorrido.
3. **Obras destacadas:** grilla editorial asimétrica con 5 o 6 obras (una grande y el resto chicas), chips de sector y el link "Ver las 36 obras →".
4. **Cómo trabajamos:** 4 pasos horizontales conectados por el arco: 01 Análisis de obra → 02 Ingeniería y propuesta → 03 Ejecución → 04 Post venta. Viene de los pilares actuales (Análisis, Innovación, Post venta) más Operaciones.
5. **Soluciones:** 6 o 7 tarjetas por sistema (VRF, Bomba de calor, Comercial, Residencial, Chiller, Ventilación, Control) con un ícono de línea y una frase.
6. **Bomba de calor (bloque destacado, con acento `heat`):** "Calefacción eléctrica hasta 3× más eficiente", mini simulador o llamado "Calculá tu ahorro" y mención de financiación `{{CONFIRMAR}}`.
7. **Partner Samsung:** lockup, el texto "Representante oficial e importador de toda la línea de climatización Samsung en Uruguay" y tecnologías destacadas (WindFree™, DVM S2, EHS, SmartThings Pro).
8. **Sectores:** fila de 6 sectores con foto y conteo de obras (ej. "Hotelería · 8 obras").
9. **Logos de clientes y obras:** marcas como Radisson, Tienda Inglesa, Plan Ceibal, WTC y Abitab, *si el cliente autoriza el uso*.
10. **Llamado final:** "¿Tenés un proyecto en mente?" con formulario corto (nombre, email, teléfono, tipo de proyecto) más WhatsApp.
11. **Footer (navy-900):** logo en negativo, navegación, contacto, redes, dirección, horario y crédito.

---

## 3. Ficha de obra (/proyectos/[slug])

1. **Header:** chip de sector, nombre de la obra (h1), ubicación y año en mono, y foto hero a pantalla completa.
2. **Ficha técnica** (sidebar sticky en desktop):
   - Sector · Ubicación · Año · Tipo de obra (nueva o reacondicionamiento)
   - Sistema(s): ej. `VRF DVM S2`, `Cassette 360`, `ERV`
   - Capacidad total (HP / TR / kW) · Unidades interiores · Unidades exteriores
   - Control: ej. `DMS 2.5`
   - Arquitecto / constructora / desarrolladora (si se autoriza)
3. **Relato** (4 partes, siguiendo el framework de case studies: antes → decisión → transformación → ahora):
   - **El desafío:** qué necesitaba el espacio.
   - **La solución:** qué sistema se diseñó y por qué.
   - **La ejecución:** plazos, coordinación con otros gremios, particularidades.
   - **El resultado:** confort, eficiencia y lo que dice el cliente (testimonio opcional).
4. **Galería:** grilla con lightbox, de 6 a 20 fotos.
5. **Productos usados:** tarjetas que enlazan a /soluciones/*.
6. **Obras relacionadas:** 3 del mismo sector.
7. **Llamado:** "¿Un proyecto similar? Hablemos." → formulario con el campo "Referencia: [nombre de la obra]" ya completado.

Si una obra todavía no tiene relato (la mayoría al lanzar), la ficha muestra solo el header, la ficha técnica disponible y la galería, sin secciones vacías.

---

## 4. Listado de proyectos (/proyectos)

- H1: **"Obras** <light>que respiran mejor.</light>**"** (o "Obras destacadas") más un contador dinámico ("36 obras en Uruguay").
- **Filtros:** Sector (Hotel, Edificio, Oficinas, Grandes superficies, Shopping/Retail, Salud, Educación) · Sistema (VRF, Comercial, EHS, Chiller…) · Departamento (Montevideo, Maldonado, Colonia…). Son chips con multiselección, sincronizados con la URL (`?sector=hotel&sistema=vrf`).
- **Vista:** grilla de 3 columnas en desktop, 2 en tablet y 1 en mobile. Primero las destacadas (campo `featured`) y después por año descendente.
- **Tarjeta:** imagen 4:3, chip de sector, nombre y metadatos en mono.
- Toggle opcional "Ver en mapa": mapa de Uruguay con pines, para v1.1.

---

## 5. Landing de bomba de calor (/soluciones/bomba-de-calor)

1. **Hero cálido** (fotografía de hogar y acento `heat`): "Calefacción eléctrica, hasta 3 veces más eficiente." Llamados: [Calcular mi ahorro] [Hablar con un asesor].
2. **Cómo funciona:** diagrama simple en 3 pasos (toma calor del aire exterior → lo transfiere al agua → la distribuye por losa radiante o radiadores). Ilustración SVG animada.
3. **Simulador de ahorro:** entradas: m² de la vivienda, sistema actual (gas por cañería / supergás / gasoil / eléctrico resistivo) y gasto mensual aproximado en invierno. Salida: ahorro estimado anual y repago. **Las fórmulas y tarifas tienen que estar en un archivo de configuración editable** (`content/config/ehs-simulator.json`) y llevar la aclaración "estimación orientativa". Los valores por defecto los valida el cliente: `{{CONFIRMAR}}`.
4. **Requisitos:** losa radiante o radiadores existentes. Instalación de 1 a 2 días `{{CONFIRMAR}}`.
5. **Equipos:** EHS Mono, EHS Split y EHS TDM Plus (cuándo conviene cada uno).
6. **Financiación:** `{{CONFIRMAR}}` vigencia del acuerdo con Itaú.
7. **Preguntas frecuentes:** ruido, mantenimiento, si sirve para agua caliente, si sirve en invierno uruguayo, garantía.
8. **Llamado final** más WhatsApp con un mensaje precargado ("Hola, quiero información sobre bombas de calor").

---

## 6. Páginas de solución (/soluciones/[línea])

Plantilla común:
1. Hero con foto aplicada (no producto aislado) y un título que responde "para qué sirve".
2. "Ideal para": chips de sectores.
3. 3 o 4 beneficios con datos (ej. DVM S2: hasta 220 m de tubería y 110 m de desnivel; control de hasta 256 unidades interiores con DMS).
4. Line-up: tarjetas de modelos/familias (texto propio y foto oficial con permiso).
5. Obras con esta solución (filtradas automáticamente por el campo `sistemas` de cada proyecto).
6. Descargas para profesionales: link al Samsung Partner Portal o a PDFs que entregue el cliente.
7. Llamado "Hablar con ingeniería".

Datos de producto en `content/productos/catalogo.json`.

---

## 7. Formularios y conversión

- **Formulario principal "Cotizar proyecto"** con campos condicionales: perfil (desarrolladora / empresa / profesional / hogar), tipo de espacio, m² aproximados, etapa (anteproyecto / en obra / existente), ubicación, mensaje y archivo opcional (planos, PDF ≤10 MB).
- **Servicio técnico:** datos de contacto, equipo/modelo, tipo de servicio (mantenimiento / falla / repuesto), dirección y urgencia.
- **WhatsApp:** botón flotante con mensajes precargados según la página.
- Envío por email a `info@cloudsoft.com.uy` (configurable por variable de entorno) y opcionalmente webhook a un CRM.
- **Tracking:** eventos `lead_submit` (con perfil), `whatsapp_click`, `simulator_complete` y `download_datasheet`. GA4 o Plausible, con consentimiento de cookies.

---

## 8. SEO

- Un title y una meta description por página. Plantilla: `{Página} | Cloudsoft — Climatización Samsung en Uruguay`.
- Schema.org: `Organization` + `LocalBusiness` (HVACBusiness) en todo el sitio; `Product` en soluciones; `CreativeWork`/`Article` en proyectos; `FAQPage` en la landing de bomba de calor.
- URLs limpias en español. Redirecciones 301 desde las URLs actuales (`/obras/{categoria}/{slug}/` → `/proyectos/{slug}`, `/bombas-de-calor-ehs/` → `/soluciones/bomba-de-calor`, `/nosotros/` se mantiene, `/contacto/` se mantiene). Archivo listo en `content/redirects.json`.
- Sitemap XML, robots.txt, Open Graph con imagen por obra.
- Palabras clave base: bomba de calor Uruguay, calefacción por bomba de calor Montevideo, VRF Samsung Uruguay, aire acondicionado para hoteles, climatización de edificios Montevideo, Samsung WindFree Uruguay, distribuidor oficial Samsung aire acondicionado.

---

## 9. Textos base (borrador, revisar con el cliente)

**Nosotros, intro:** "En Cloudsoft somos el representante oficial e importador de la línea de climatización Samsung en Uruguay. Diseñamos, ejecutamos y mantenemos proyectos térmicos para edificios, empresas y hogares, con un mismo equipo de principio a fin."

**Ventas / Ingeniería:** "Nuestro equipo comercial desarrolla la ingeniería de cada proyecto: diseño, cálculo y presupuesto a medida, con las últimas tecnologías de la marca y acompañando los cambios propios de cada obra."

**Operaciones:** "Un equipo de profesionales sigue la ejecución de cada obra e instalación. Conoce el producto, los procesos y a cada cliente, para que el sistema rinda como fue diseñado."

**Post venta:** "Técnicos entrenados por Samsung para la puesta en marcha y el mantenimiento preventivo y correctivo. Repuestos y accesorios originales para asegurar el rendimiento de los equipos a largo plazo."

(Estos textos reescriben los de la web actual del cliente, así que se pueden usar.)
