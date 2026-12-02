import type { ImageMetadata } from 'astro';

// Fotografía oficial Samsung (uso como partner oficial) y banners propios de Cloudsoft.
import kvVrf from '../assets/samsung/kv-vrf.png';
import kvVrfMo from '../assets/samsung/kv-vrf-mo.png';
import kvEhs from '../assets/samsung/kv-ehs.png';
import kvEhsMo from '../assets/samsung/kv-ehs-mo.png';
import kvComercial from '../assets/samsung/kv-comercial.png';
import kvResidencial from '../assets/samsung/kv-residencial.png';
import kvChiller from '../assets/samsung/kv-chiller.png';
import kvVentilacion from '../assets/samsung/kv-ventilacion.png';
import kvControl from '../assets/samsung/kv-control.png';
import office360 from '../assets/samsung/office-360.png';
import office360Mo from '../assets/samsung/office-360-mo.png';
import industryOffice from '../assets/samsung/industry-office.png';
import windfreePure from '../assets/samsung/windfree-pure.png';
import windfreeKv from '../assets/samsung/windfree-kv.jpg';
import windfreeLiving from '../assets/samsung/windfree-living.png';
import sectorSalud from '../assets/samsung/sector-salud.png';
import sectorRetail from '../assets/samsung/sector-retail.png';
import sectorEducacion from '../assets/samsung/sector-educacion.png';
import installer from '../assets/samsung/installer.png';
import catMultisplit from '../assets/samsung/cat-multisplit.png';
import ahu from '../assets/samsung/ahu.png';
import fVrfCapacity from '../assets/samsung/f-vrf-capacity.png';
import fEhsOne from '../assets/samsung/f-ehs-one.png';
import fControl from '../assets/samsung/f-control.png';

import pDvmS from '../assets/samsung/p-dvm-s.png';
import pDvmEco from '../assets/samsung/p-dvm-eco.png';
import pDvmWater from '../assets/samsung/p-dvm-water.png';
import p360 from '../assets/samsung/p-360.png';
import pWfCassette from '../assets/samsung/p-wf-cassette.png';
import pWfWall from '../assets/samsung/p-wf-wall.png';
import pDuct from '../assets/samsung/p-duct.png';
import pConsole from '../assets/samsung/p-console.png';
import pCeiling from '../assets/samsung/p-ceiling.png';
import pHydro from '../assets/samsung/p-hydro.png';
import pEhsMono from '../assets/samsung/p-ehs-mono.png';
import pEhsSplit from '../assets/samsung/p-ehs-split.png';
import pEhsTdm from '../assets/samsung/p-ehs-tdm.png';
import pChiller from '../assets/samsung/p-chiller.png';
import pErv from '../assets/samsung/p-erv.png';
import pControlInt from '../assets/samsung/p-control-int.png';
import pResWall from '../assets/samsung/p-res-wall.png';
import pResWf from '../assets/samsung/p-res-wf.png';
import catControl from '../assets/samsung/cat-control.png';

import bannerDvm from '../assets/cloudsoft/Banner-2.jpg';
import bannerDvmSq from '../assets/cloudsoft/Banner-2b.jpg';
import residencialCassette from '../assets/cloudsoft/Slice-1-RAC-Residencial.jpg';
import logoColor from '../assets/cloudsoft/logo-color.png';
import logoWhite from '../assets/cloudsoft/logo-white.png';
import logoColorNoLockup from '../assets/cloudsoft/logo-color-nolockup.png';
import logoWhiteNoLockup from '../assets/cloudsoft/logo-white-nolockup.png';

export const img = {
  kvVrf, kvVrfMo, kvEhs, kvEhsMo, kvComercial, kvResidencial, kvChiller, kvVentilacion, kvControl,
  office360, office360Mo, industryOffice, windfreePure, windfreeKv, windfreeLiving,
  sectorSalud, sectorRetail, sectorEducacion, installer, catMultisplit, ahu,
  fVrfCapacity, fEhsOne, fControl,
  bannerDvm, bannerDvmSq, residencialCassette,
  logoColor, logoWhite, logoColorNoLockup, logoWhiteNoLockup,
};

export const producto: Record<string, ImageMetadata> = {
  pDvmS, pDvmEco, pDvmWater, p360, pWfCassette, pWfWall, pDuct, pConsole, pCeiling, pHydro,
  pEhsMono, pEhsSplit, pEhsTdm, pChiller, pErv, pControlInt, pResWall, pResWf, catControl,
};

/** Imagen representativa por línea (hero de la página de solución). */
export const lineaHero: Record<string, ImageMetadata> = {
  vrf: kvVrf,
  ehs: kvEhs,
  comercial: office360,
  residencial: kvResidencial,
  chiller: kvChiller,
  ventilacion: kvVentilacion,
  control: kvControl,
};

/** Producto representativo por línea (fila de categorías, estilo tienda). */
export const lineaProducto: Record<string, ImageMetadata> = {
  vrf: pDvmS,
  ehs: pEhsMono,
  comercial: p360,
  residencial: pResWf,
  chiller: pChiller,
  ventilacion: pErv,
  control: pControlInt,
};

/** Obras: portada por slug (cargada desde la colección) se resuelve en la página. */
export const sectorImagen: Record<string, ImageMetadata> = {
  salud: sectorSalud,
  retail: sectorRetail,
  educacion: sectorEducacion,
  oficinas: industryOffice,
  edificio: kvComercial,
  hotel: windfreeLiving,
};
