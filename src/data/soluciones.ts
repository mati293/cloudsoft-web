// Contenido propio para las páginas de solución. Textos redactados por Cloudsoft (no copiados de samsung.com).
// Las imágenes de producto son oficiales de Samsung (uso como partner oficial).

export type Modelo = { nombre: string; texto: string; img: string };
export type Beneficio = { valor: string; label: string; texto: string };

export const soluciones: Record<
  string,
  { titulo: [string, string]; para: string; beneficios: Beneficio[]; modelos: Modelo[]; icon: string }
> = {
  vrf: {
    icon: 'building-2',
    titulo: ['Un sistema,', 'todo el edificio.'],
    para: 'Para edificios residenciales, hoteles, oficinas y centros de salud que necesitan climatizar muchos ambientes con control individual y una sola planta exterior.',
    beneficios: [
      { valor: '220 m', label: 'de tubería', texto: 'Longitud máxima de cañería que permite ubicar las unidades exteriores lejos de los espacios de uso.' },
      { valor: '110 m', label: 'de desnivel', texto: 'Entre unidad exterior e interiores: azotea, subsuelo o sala técnica, según convenga al proyecto.' },
      { valor: '256', label: 'unidades por red', texto: 'Control centralizado de hasta 256 unidades interiores con DMS.' },
      { valor: 'Flash Injection', label: 'calefacción', texto: 'Rendimiento estable en calefacción incluso con temperaturas exteriores bajas.' },
    ],
    modelos: [
      { nombre: 'DVM S2', texto: 'La plataforma VRF de mayor capacidad y eficiencia, para obras de gran escala.', img: 'pDvmS' },
      { nombre: 'DVM S Eco', texto: 'Formato compacto para edificios medianos, locales y viviendas grandes.', img: 'pDvmEco' },
      { nombre: 'DVM S Water', texto: 'Condensación por agua para edificios en altura o sin espacio en azotea.', img: 'pDvmWater' },
      { nombre: 'Cassette 360', texto: 'Difusión circular, sin zonas muertas, con diseño que se integra al cielorraso.', img: 'p360' },
      { nombre: 'Cassette WindFree™', texto: 'Aire en calma a través de micro perforaciones, sin corrientes directas.', img: 'pWfCassette' },
      { nombre: 'Ducto', texto: 'Oculto en el cielorraso, para distribuir el aire por rejillas.', img: 'pDuct' },
      { nombre: 'Pared WindFree™', texto: 'Para habitaciones y ambientes chicos, con modo de aire en calma.', img: 'pWfWall' },
      { nombre: 'Consola y techo', texto: 'Alternativas para ambientes sin cielorraso o con grandes alturas.', img: 'pConsole' },
    ],
  },
  ehs: {
    icon: 'flame',
    titulo: ['Calefacción', 'eléctrica eficiente.'],
    para: 'Para hogares y edificios con losa radiante o radiadores que quieren dejar el gas o el gasoil.',
    beneficios: [],
    modelos: [
      { nombre: 'EHS Mono', texto: 'Todo en una unidad exterior: la instalación más simple, ideal para reemplazar una caldera.', img: 'pEhsMono' },
      { nombre: 'EHS Split', texto: 'Unidad exterior más módulo hidráulico interior; buen rendimiento en invierno.', img: 'pEhsSplit' },
      { nombre: 'EHS TDM Plus', texto: 'Calefacción, agua caliente y aire acondicionado con un mismo sistema.', img: 'pEhsTdm' },
    ],
  },
  comercial: {
    icon: 'store',
    titulo: ['Locales', 'con clima propio.'],
    para: 'Para locales, oficinas, restaurantes y aulas que necesitan equipos de gran capacidad sin la escala de un sistema central.',
    beneficios: [
      { valor: 'WindFree™', label: 'aire en calma', texto: 'Enfría sin corrientes directas sobre las personas.' },
      { valor: '360°', label: 'distribución', texto: 'El Cassette 360 reparte el aire de manera uniforme en todo el ambiente.' },
      { valor: 'Hasta 4', label: 'unidades interiores', texto: 'Combinación de varias interiores con una exterior para cubrir superficies amplias.' },
    ],
    modelos: [
      { nombre: 'Cassette 360', texto: 'Circular, para cielorrasos de diseño y plantas abiertas.', img: 'p360' },
      { nombre: 'Cassette 4 vías WindFree™', texto: 'Gran capacidad con modo de aire en calma.', img: 'pWfCassette' },
      { nombre: 'Ducto', texto: 'Instalación oculta, distribución por rejillas.', img: 'pDuct' },
      { nombre: 'Piso-techo', texto: 'Para locales sin cielorraso o con techos altos.', img: 'pCeiling' },
    ],
  },
  residencial: {
    icon: 'home',
    titulo: ['Confort', 'en casa.'],
    para: 'Para casas y apartamentos: equipos silenciosos, eficientes y controlables desde el celular.',
    beneficios: [
      { valor: 'WindFree™', label: 'sin corrientes', texto: 'Mantiene la temperatura con aire en calma, ideal para dormitorios.' },
      { valor: 'Multi Split', label: 'una exterior', texto: 'Varios ambientes con una sola unidad exterior: menos equipos en la fachada.' },
      { valor: 'SmartThings', label: 'control', texto: 'Encendido, horarios y consumo desde la app.' },
    ],
    modelos: [
      { nombre: 'Split de pared WindFree™', texto: 'El equipo de pared con modo de aire en calma.', img: 'pResWf' },
      { nombre: 'Split de pared', texto: 'Inverter, eficiente y silencioso para cada ambiente.', img: 'pResWall' },
      { nombre: 'Multi Split (FJM)', texto: 'Hasta varios ambientes conectados a una misma unidad exterior.', img: 'pDvmEco' },
    ],
  },
  chiller: {
    icon: 'factory',
    titulo: ['Agua fría', 'a gran escala.'],
    para: 'Para procesos industriales, grandes superficies y edificios que trabajan con agua fría y unidades de tratamiento de aire.',
    beneficios: [
      { valor: 'Modular', label: 'crecimiento', texto: 'Se suman módulos a medida que crece la demanda, sin reemplazar la planta.' },
      { valor: 'Inverter', label: 'eficiencia', texto: 'Compresores de velocidad variable que ajustan la potencia a la carga real.' },
      { valor: 'Compacto', label: 'espacio', texto: 'Mayor capacidad por metro cuadrado de sala técnica o azotea.' },
    ],
    modelos: [
      { nombre: 'DVM Chiller', texto: 'Chiller modular con la tecnología de la plataforma DVM.', img: 'pChiller' },
      { nombre: 'Cassette para agua fría', texto: 'Unidades terminales para sistemas hidrónicos.', img: 'p360' },
    ],
  },
  ventilacion: {
    icon: 'wind',
    titulo: ['Aire nuevo,', 'energía cuidada.'],
    para: 'Para oficinas, aulas, hoteles y centros de salud donde renovar el aire es tan importante como la temperatura.',
    beneficios: [
      { valor: 'ERV', label: 'recuperación', texto: 'Recupera parte de la energía del aire que sale para tratar el aire que entra.' },
      { valor: 'Auto', label: 'modo', texto: 'Cambia entre recuperación y ventilación directa según la temperatura exterior.' },
      { valor: 'AHU', label: 'integración', texto: 'Kit para conectar unidades de tratamiento de aire a la plataforma DVM.' },
    ],
    modelos: [
      { nombre: 'ERV', texto: 'Recuperador de energía para ventilación mecánica.', img: 'pErv' },
      { nombre: 'Kit AHU para DVM', texto: 'Integra manejadoras de aire de terceros al sistema VRF.', img: 'pHydro' },
    ],
  },
  control: {
    icon: 'sliders-horizontal',
    titulo: ['Todo el sistema,', 'a la vista.'],
    para: 'Para administradores de edificios, hoteles y empresas que quieren ver, programar y optimizar el consumo de todo el sistema.',
    beneficios: [
      { valor: '256', label: 'unidades por red', texto: 'Monitoreo y control de hasta 256 unidades interiores con DMS.' },
      { valor: 'BACnet', label: 'integración', texto: 'Gateways BACnet y LonWorks para sumarse al BMS del edificio.' },
      { valor: 'Remoto', label: 'gestión', texto: 'SmartThings Pro para ver datos en tiempo real y anticipar incidencias.' },
    ],
    modelos: [
      { nombre: 'Control individual', texto: 'Controles con cable o inalámbricos para cada ambiente.', img: 'catControl' },
      { nombre: 'Control centralizado', texto: 'Pantallas táctiles para manejar varias unidades desde un punto.', img: 'pControlInt' },
      { nombre: 'DMS 2.5 y SmartThings Pro', texto: 'Gestión web del sistema completo, local o remota.', img: 'pControlInt' },
    ],
  },
};
