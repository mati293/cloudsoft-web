import catalogo from './catalogo.json';
import sectoresCfg from './sectores.json';

export const site = {
  name: 'Cloudsoft',
  legalName: 'Cloudsoft SAS',
  tagline: 'Climatización Samsung en Uruguay',
  url: 'https://cloudsoft.com.uy',
  phone: '2709 3737',
  phoneHref: 'tel:+59827093737',
  whatsapp: '+598 97 501 140',
  whatsappNumber: '59897501140',
  email: 'info@cloudsoft.com.uy',
  address: 'Libertad 2529',
  city: 'Montevideo',
  country: 'Uruguay',
  mapsUrl: 'https://maps.google.com/?q=Libertad+2529,+Montevideo,+Uruguay',
  social: {
    instagram: 'https://www.instagram.com/cloudsoft_uy/',
    linkedin: 'https://uy.linkedin.com/company/cloudsoft%C2%B7uy',
    facebook: 'https://www.facebook.com/people/cloudsoft_uy/100091969058393/',
  },
};

export const waLink = (msg = 'Hola, quiero hacer una consulta.') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;

/** Muestra los textos {{CONFIRMAR}} con badge en desarrollo y en el build de vista previa. */
export const showUnconfirmed = import.meta.env.DEV || import.meta.env.PUBLIC_PREVIEW === '1';

export type Linea = (typeof catalogo.lineas)[number];
export const lineas = catalogo.lineas;
export const tecnologias = catalogo.tecnologias;

export const sistemaLabel: Record<string, string> = {
  vrf: 'VRF DVM',
  comercial: 'Comercial',
  residencial: 'Residencial',
  ehs: 'Bomba de calor EHS',
  chiller: 'Chiller',
  ventilacion: 'Ventilación ERV',
  control: 'Control',
};

export const sectorLabel: Record<string, string> = Object.fromEntries(
  sectoresCfg.map((s) => [s.id, s.label]),
);
export const sectorShort: Record<string, string> = {
  hotel: 'Hotel',
  edificio: 'Edificio',
  oficinas: 'Oficinas',
  'grandes-superficies': 'Grandes superficies',
  shopping: 'Shopping y retail',
  salud: 'Salud',
  educacion: 'Educación',
};

/** Páginas de sector (6). Retail agrupa grandes superficies + shopping. */
export const sectorPages = [
  {
    slug: 'hoteleria',
    ids: ['hotel'],
    nombre: 'Hotelería',
    titulo: ['Huéspedes', 'en calma.'],
    bajada:
      'Confort silencioso en cada habitación, control centralizado para el equipo de operaciones y consumo bajo control durante todo el año.',
    necesidades: [
      ['Silencio en habitaciones', 'Unidades interiores de bajo nivel sonoro y modo WindFree™ para dormir sin corrientes de aire.'],
      ['Control por habitación', 'Cada huésped regula su ambiente; recepción ve y limita todo desde un control central o el PMS.'],
      ['Agua caliente eficiente', 'Integración con bomba de calor para agua caliente sanitaria y piscinas climatizadas.'],
    ],
    sistemas: ['vrf', 'control', 'ventilacion', 'ehs'],
    imagen: 'hotel',
  },
  {
    slug: 'edificios-residenciales',
    ids: ['edificio'],
    nombre: 'Edificios residenciales',
    titulo: ['Edificios', 'que suman valor.'],
    bajada:
      'Sistemas centrales VRF que liberan fachadas y azoteas, con medición individual por unidad y una propuesta que acompaña a la desarrolladora desde el anteproyecto.',
    necesidades: [
      ['Fachadas limpias', 'Unidades exteriores agrupadas en azotea o sala técnica, sin equipos colgados en cada balcón.'],
      ['Gasto individual', 'Cada propietario controla y paga su consumo, con control desde el celular.'],
      ['Acompañamiento de obra', 'Ingeniería, cálculo y seguimiento en obra coordinado con los demás gremios.'],
    ],
    sistemas: ['vrf', 'residencial', 'ehs', 'control'],
    imagen: 'edificio',
  },
  {
    slug: 'oficinas',
    ids: ['oficinas'],
    nombre: 'Oficinas',
    titulo: ['Oficinas', 'productivas.'],
    bajada:
      'Temperatura pareja en plantas abiertas, aire renovado y gestión inteligente para que el clima acompañe el trabajo y no lo interrumpa.',
    necesidades: [
      ['Confort sin corrientes', 'Cassette 360 y WindFree™ distribuyen el aire de forma uniforme en plantas abiertas.'],
      ['Aire renovado', 'Recuperadores ERV que ventilan sin desperdiciar la energía ya climatizada.'],
      ['Gestión centralizada', 'Horarios, límites y monitoreo desde una sola plataforma.'],
    ],
    sistemas: ['vrf', 'comercial', 'ventilacion', 'control'],
    imagen: 'oficinas',
  },
  {
    slug: 'retail-y-grandes-superficies',
    ids: ['grandes-superficies', 'shopping'],
    nombre: 'Retail y grandes superficies',
    titulo: ['Espacios', 'que reciben.'],
    bajada:
      'Supermercados, shoppings, centros logísticos y locales: climatización de gran capacidad con continuidad operativa y mantenimiento planificado.',
    necesidades: [
      ['Gran capacidad', 'Sistemas modulares que cubren grandes superficies y crecen con el negocio.'],
      ['Continuidad operativa', 'Mantenimiento preventivo y repuestos originales para que el local no se detenga.'],
      ['Diseño integrado', 'Unidades interiores que se integran a cielorrasos y a la identidad del local.'],
    ],
    sistemas: ['vrf', 'comercial', 'chiller', 'control'],
    imagen: 'retail',
  },
  {
    slug: 'salud',
    ids: ['salud'],
    nombre: 'Salud',
    titulo: ['Ambientes', 'que cuidan.'],
    bajada:
      'Climatización confiable para sanatorios, clínicas y consultorios: confort para pacientes, aire renovado y sistemas pensados para funcionar todo el día.',
    necesidades: [
      ['Funcionamiento continuo', 'Diseño con redundancia y mantenimiento preventivo programado.'],
      ['Calidad de aire', 'Ventilación con recuperación de energía y filtrado.'],
      ['Confort del paciente', 'Aire en calma y bajo nivel sonoro en habitaciones y salas de espera.'],
    ],
    sistemas: ['vrf', 'ventilacion', 'chiller', 'control'],
    imagen: 'salud',
  },
  {
    slug: 'educacion',
    ids: ['educacion'],
    nombre: 'Educación',
    titulo: ['Aulas', 'para concentrarse.'],
    bajada:
      'Universidades, colegios y centros de estudio con temperatura estable, aire renovado y control por horario para cuidar el consumo.',
    necesidades: [
      ['Aire renovado', 'Ventilación mecánica con recuperación de energía para aulas con alta ocupación.'],
      ['Control por horario', 'Programación por aula y por turno desde un control central.'],
      ['Bajo ruido', 'Equipos silenciosos que no interfieren con la clase.'],
    ],
    sistemas: ['vrf', 'comercial', 'ventilacion', 'control'],
    imagen: 'educacion',
  },
];

export const nav = {
  soluciones: lineas.map((l) => ({ label: l.nombre, href: `/soluciones/${l.slug}`, id: l.id })),
  sectores: sectorPages.map((s) => ({ label: s.nombre, href: `/sectores/${s.slug}` })),
};
