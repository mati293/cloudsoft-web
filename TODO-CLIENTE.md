# Pendientes del cliente — estado al armar el sitio

Los datos marcados `{{CONFIRMAR}}` se ven con badge amarillo en `npm run dev` / `build:preview` y **no se publican** en `npm run build`.

## Datos a confirmar (visibles con badge en la vista previa)
- [ ] Años de trayectoria (home y Nosotros: hoy "+10", dato inventado como placeholder).
- [ ] Horario de atención (footer y contacto: "Lunes a viernes, 9 a 18 h").
- [ ] "4,5–5 kW térmicos por kW eléctrico" y "1–2 días de instalación" (bomba de calor).
- [ ] Financiación Banco Itaú: ¿siguen las 36 cuotas sin interés en USD?
- [ ] Simulador de ahorro: rango 60–70 % frente al gas y COP 4,5. Sin confirmar, en producción se muestra "Pedí tu estudio de ahorro" en lugar del simulador. Tarifas en `src/data/ehs-simulator.json`.
- [ ] Autorización para mostrar nombres de clientes ("Confían en nosotros").
- [ ] Equipo: cargos y fotos de Marcelo Zador y Aldo Aszyn (sección oculta en producción).
- [ ] Guardia 24/7 para clientes con contrato de mantenimiento.

## Fotos
- [ ] Hoy cada obra tiene **una sola foto** (la portada de la web actual). Varias son de muy baja resolución: Lyra (220 px), Plan Ceibal, Saldanha da Gama, Place Lafayette, Hotel Del Río, Almenara, Tienda Inglesa Libertad, Edificio Semprún. Pedir fotos en alta y galerías.
- [ ] Logo en vector (SVG/AI). Se usa el PNG de 400 px recortado a transparente y una versión blanca generada a partir de él.
- [ ] Validar el uso de fotografía oficial de samsung.com/uy según el acuerdo de partner.

## Proyectos
- [ ] Año, ubicación, sistemas, capacidad y relato de cada obra (solo Pasarela Puerto Colonia tiene datos técnicos, tomados de la web actual).
- [ ] Validar las 6 destacadas elegidas: Hotel MGallery, Radisson, Piso 40 WTC, Ava La Caleta, Tienda Inglesa, Sanatorio Mautone (se priorizaron por calidad de foto).

## Técnico
- [ ] Cuenta de Resend + dominio verificado para el envío de formularios.
- [ ] Dominio/DNS, Analytics (los eventos ya se envían a `dataLayer`), Search Console.
- [ ] CMS visual (Keystatic) para cargar obras desde el navegador: siguiente paso.
