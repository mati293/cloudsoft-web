# Manual de marca — Cloudsoft

> Construido a partir del logo vigente: CLOUDSOFT con arco y lockup "SAMSUNG Official Partner". Los colores se muestrearon del archivo del logo. Cuando el cliente entregue el vector original, hay que validar los HEX contra ese archivo.
> Tokens listos para código en `design/tokens.json` y `design/tokens.css`.

---

## 1. Esencia

**Propósito:** que cada espacio funcione a la temperatura justa, de forma eficiente y sin que nadie tenga que pensar en eso.

**Posicionamiento:** ingeniería en climatización con tecnología Samsung. Diseñamos, instalamos y acompañamos sistemas térmicos completos.

**Promesa:** un solo responsable para todo el proyecto, desde el cálculo hasta el último mantenimiento.

**Pilares** (vienen de su web actual y se refuerzan):
1. **Ingeniería:** análisis de obra, cálculo y diseño del sistema adecuado.
2. **Tecnología oficial:** línea completa Samsung (DVM S2, WindFree™, EHS, Chiller, ERV, controles).
3. **Ejecución:** un equipo de operaciones propio que sigue la obra.
4. **Post venta oficial:** técnicos entrenados por Samsung y repuestos originales.

**Personalidad:** precisa, serena, confiable y actual. Una ingeniera senior que explica claro, no un vendedor de electrodomésticos.

---

## 2. Logo

### 2.1 Anatomía
- **CLOUD:** sans geométrica en peso bold, en Cloud Navy `#0024A8`.
- **SOFT:** la misma familia en peso light, en Soft Blue `#007EEB`. El contraste bold/light es el gesto principal de la marca.
- **Arco:** una curva que abraza el logotipo, con degradado de navy a cian `#00A4E7` y desvanecimiento hacia la derecha. Representa el **flujo de aire** y el **clima envolvente**.
- **Lockup de partner:** "SAMSUNG / OFFICIAL PARTNER" en negro, centrado debajo del arco.

### 2.2 Versiones
| Versión | Uso |
|---|---|
| **Principal con lockup Samsung** | Header del sitio, footer, documentos comerciales |
| **Logotipo + arco, sin lockup** | Favicon ampliado, redes, piezas donde el sello Samsung aparece aparte |
| **Monocromo navy** | Fondos claros con mucha imagen |
| **Negativo (blanco)** | Fondos navy-900 o fotografías oscuras. El arco puede ir en degradado `arc-dark` o blanco al 100 % |
| **Isotipo / favicon** | No existe. Se propone usar una "C" bold con el arco debajo, a validar con el cliente |

### 2.3 Área de resguardo y tamaño mínimo
- **Resguardo:** el alto de la letra "C" de CLOUD en los cuatro lados.
- **Mínimo digital:** 120 px de ancho para la versión con lockup (el texto "OFFICIAL PARTNER" no puede quedar ilegible). Sin lockup, 88 px.
- En el header del sitio: 132–160 px de ancho en desktop y 112 px en mobile. Si el lockup queda menor a 120 px, usar la versión sin lockup y mostrar el sello Samsung en otra parte (sección "Partner oficial").

### 2.4 Usos incorrectos
- No cambiar el contraste bold/light entre CLOUD y SOFT.
- No recolorear el arco con colores ajenos a la paleta ni volverlo plano en la versión a color.
- No deformar, rotar ni agregar sombras o efectos.
- No separar el lockup Samsung y reubicarlo arbitrariamente: el sello Samsung sigue las reglas de Samsung.
- No poner el logo a color sobre fotos con poco contraste: usar la versión negativa con un velo navy.

### 2.5 Co-branding con Samsung
- Usar siempre el lockup oficial que provee Samsung, sin redibujarlo. El logotipo SAMSUNG es marca registrada de Samsung Electronics.
- En el sitio, Samsung aparece como **respaldo, no como protagonista**: Cloudsoft es la marca y Samsung la tecnología.
- Al nombrar productos, respetar las marcas: WindFree™, DVM S2, EHS y SmartThings.
- *Pendiente:* pedir al cliente el manual de uso de marca para partners de Samsung.

---

## 3. Color

### 3.1 Paleta principal
| Token | HEX | Rol | Contraste |
|---|---|---|---|
| `navy` (Cloud Navy) | `#0024A8` | Primario: títulos, botones, links fuertes | 11.55:1 sobre blanco |
| `navy-900` (Deep) | `#001466` | Fondos oscuros: hero, footer, bloques de impacto | Blanco encima 16.25:1 |
| `soft` (Soft Blue) | `#007EEB` | Secundario: íconos, chips, bordes activos, texto ≥24 px | 4.05:1 (solo texto grande) |
| `soft-600` | `#006BCB` | Links y texto chico en azul | 5.3:1 |
| `cyan` (Arc Cyan) | `#00A4E7` | Acento: degradados, indicadores, hover sobre oscuro | No usar como texto sobre blanco |
| `cyan-200` | `#7FD3F5` | Texto de acento sobre navy-900 | 9.71:1 |

### 3.2 Neutros
| Token | HEX | Rol |
|---|---|---|
| `ink` | `#0B0F1A` | Texto principal |
| `steel` | `#5B6577` | Texto secundario y metadatos (5.88:1) |
| `line` | `#D5DCE6` | Bordes y divisores |
| `mist` | `#E6ECF4` | Tarjetas y hover |
| `frost` | `#F4F7FB` | Fondo de secciones alternas |
| `white` | `#FFFFFF` | Fondo base |

### 3.3 Funcionales
| Token | HEX | Regla |
|---|---|---|
| `heat` | `#E5572B` | **Solo para comunicar calor** (bomba de calor, calefacción, modo calor). Nunca como color de marca general |
| `heat-text` | `#C94A21` | Texto chico de calor (4.68:1) |
| `whatsapp` | `#25D366` | Solo el botón de WhatsApp |

### 3.4 Proporción
**60 %** blanco/frost · **25 %** navy/navy-900 · **10 %** neutros · **5 %** soft, cyan y arco. El cian es un acento: si se usa en exceso, la marca pierde seriedad.

### 3.5 Degradado "Arco"
`linear-gradient(90deg, #0024A8 0%, #0024A8 45%, #0061C0 62%, #009CDD 78%, #00A4E7 85%, #0A6AE5 100%)`
Va **solo en líneas y trazos finos** (2–4 px): divisores curvos, subrayados de hover, la barra de progreso del scroll y el contorno del hero. **Nunca en fondos completos ni en texto.**

---

## 4. Tipografía

| Rol | Familia | Pesos | Por qué |
|---|---|---|---|
| **Display** | **Sora** (Google Fonts) | 300 · 600 · 700 · 800 | Geométrica y amplia como el logotipo. Permite repetir el gesto CLOUD (800) / SOFT (300) en los títulos |
| **Texto** | **Inter** | 400 · 500 · 600 | Muy legible en párrafos y formularios |
| **Datos técnicos** | **JetBrains Mono** | 400 · 500 | Capacidades, modelos, años y m²: transmite ingeniería |

**Firma tipográfica:** en los títulos destacados se combina 800 y 300 en la misma línea, igual que en el logo. Ejemplo: **"Clima** <span style="font-weight:300">preciso."</span>, **"Obras** <span style="font-weight:300">destacadas"</span>. Usarlo con medida: un título por sección como máximo.

**Escala** (ver tokens): display-xl de 48 a 96 px · h1 de 36 a 56 px · h2 de 28 a 40 px · h3 24 px · body 16 px (body-l 19 px) · label en mono de 12 px, mayúsculas y tracking 0.12em.

**Reglas:** títulos en tracking negativo (-0.02em); nada de títulos en mayúsculas sostenidas (solo los labels mono); líneas de 60–75 caracteres; alineación a la izquierda.

---

## 5. Recursos gráficos

1. **El arco:** firma visual. Es una curva fina (2–3 px) en degradado que aparece en el hero subrayando el titular, como separador entre secciones y como trazo que se dibuja (stroke-dashoffset) al entrar en pantalla.
2. **Líneas de flujo:** curvas paralelas muy finas en `cyan` al 15–25 % de opacidad sobre navy-900, que evocan el aire WindFree. Solo en fondo y con movimiento lento.
3. **Etiquetas técnicas:** chips con borde `line`, texto mono en mayúsculas (ej. `VRF · DVM S2`, `HOTEL`, `2024`, `120 HP`). Son la forma de mostrar datos duros.
4. **Numeración:** cifras grandes en Sora 300 con unidad en mono (ej. "36 obras", "4,5 kW", "256 unidades").
5. **Íconos:** de línea, con trazo de 1,5 px, esquinas redondeadas y set consistente (recomendado: Lucide o Phosphor Light). Navy sobre claro y blanco o cyan-200 sobre oscuro. Nada de íconos rellenos ni multicolor.

---

## 6. Fotografía

- **Obras primero:** fotografía de arquitectura real de los proyectos (fachadas, lobbies, habitaciones, salas técnicas). Luz natural, encuadres limpios y verticales corregidas.
- **El equipo integrado:** mostrar el equipo instalado en el espacio (cassette en el cielorraso de un lobby, unidades DVM ordenadas en azotea), no el equipo recortado sobre blanco.
- **Personas en confort:** en residencial (EHS), escenas cálidas y reales, sin sonrisas forzadas de banco de imágenes.
- **Detalle técnico:** primeros planos de instalación prolija (cañerías, tableros, controles) como prueba de calidad de ejecución.
- **Tratamiento:** neutro, levemente frío en lo comercial y levemente cálido en residencial o calefacción. Sin filtros saturados. Sobre fotos con texto, usar un velo `navy-900` de 40–60 %.
- **Evitar:** fotos genéricas de "técnico sonriente con pulgar arriba", renders de baja calidad y fotos de producto de catálogo como protagonistas.
- **Producción pendiente:** hay que pedir al cliente las fotos en alta de cada obra o planificar una sesión fotográfica de 8 a 10 obras emblemáticas.

---

## 7. Voz y tono

**Cómo hablamos:** claro, técnico cuando hace falta, nunca rebuscado. Español rioplatense neutro y profesional, con "usted/ustedes" implícito en lo corporativo y un "vos" moderado en lo residencial (decisión a validar; por defecto, frases impersonales).

| Somos | No somos |
|---|---|
| Precisos ("Sistema VRF DVM S2 de 120 HP para 14 pisos") | Vagos ("las mejores soluciones del mercado") |
| Seguros (lo demostramos con obras) | Grandilocuentes ("líderes absolutos") |
| Didácticos (explicamos la bomba de calor fácil) | Condescendientes |
| Cercanos en el servicio | Informales en lo técnico |

**Mensajes clave:**
- "Ingeniería en climatización, con tecnología Samsung."
- "Del cálculo a la post venta, un solo responsable."
- "Más de 36 obras en Uruguay nos respaldan." (actualizar la cifra)
- "Calefacción eléctrica que rinde hasta 3 veces más." (EHS. Validar el claim con Samsung o el cliente)
- "Técnicos entrenados por Samsung. Repuestos originales."

**Microcopy de los llamados a la acción:** "Cotizar proyecto", "Hablar con ingeniería", "Calcular mi ahorro", "Ver la obra", "Solicitar servicio técnico", "Escribir por WhatsApp". Nada de "Saber más" genérico.

---

## 8. Componentes base (resumen para UI)

- **Botón primario:** fondo `navy`, texto blanco, radio 4 px, alto 48 px, padding 0 24 px, Inter 600. Hover en `navy-700` con flecha que se desplaza 4 px.
- **Botón secundario:** borde de 1,5 px en `navy` y texto `navy`. Sobre oscuro, borde blanco.
- **Link:** `soft-600` con subrayado de 1 px. En hover, el subrayado pasa a degradado arco.
- **Tarjeta de obra:** imagen 4:3 (o 3:4 en destacados), chip de sector, nombre en Sora 600, metadatos en mono (sistema · año · ciudad). Hover: zoom de la imagen al 103 % y aparición del arco bajo el título.
- **Chip/tag:** borde `line`, mono 12 px, mayúsculas, radio pill. Activo: fondo `navy` y texto blanco.
- **Inputs:** alto 48 px, borde `line`, foco con anillo de 2 px `soft` y offset de 2 px.
- **Bloque de cifra:** número en Sora 300 de 56–72 px, unidad y label en mono `steel`.

Todo esto está desarrollado en `docs/04-arquitectura-y-contenidos.md` (secciones) y en los tokens.
