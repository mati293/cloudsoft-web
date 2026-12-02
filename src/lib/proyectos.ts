import { getCollection, type CollectionEntry } from 'astro:content';
export type Obra = CollectionEntry<'proyectos'>;

export async function getObras(): Promise<Obra[]> {
  const all = await getCollection('proyectos', (o) => o.data.status === 'publicado' && !!o.data.portada);
  return all.sort((a, b) => {
    const fa = a.data.featured ? 0 : 1, fb = b.data.featured ? 0 : 1;
    if (fa !== fb) return fa - fb;
    if (a.data.featured && b.data.featured && a.data.order !== b.data.order) return a.data.order - b.data.order;
    const ya = a.data.anio ?? 0, yb = b.data.anio ?? 0;
    if (ya !== yb) return yb - ya;
    return a.data.title.localeCompare(b.data.title, 'es');
  });
}
export const metaLine = (o: Obra) =>
  [o.data.sistemas[0] ? o.data.sistemas[0].toUpperCase() : null, o.data.anio, o.data.ubicacion?.ciudad ?? o.data.ubicacion?.departamento].filter(Boolean).join(' · ');
