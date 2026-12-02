import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sectores = ['hotel', 'edificio', 'oficinas', 'grandes-superficies', 'shopping', 'salud', 'educacion'] as const;
const sistemas = ['vrf', 'comercial', 'residencial', 'ehs', 'chiller', 'ventilacion', 'control'] as const;

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        slug: z.string(),
        sector: z.enum(sectores),
        featured: z.boolean().default(false),
        order: z.number().default(0),
        status: z.enum(['borrador', 'publicado']).default('borrador'),
        ubicacion: z
          .object({
            ciudad: z.string().nullable().optional(),
            departamento: z.string().nullable().optional(),
            barrio: z.string().nullable().optional(),
          })
          .default({}),
        anio: z.number().nullable().optional(),
        tipo_obra: z.enum(['obra-nueva', 'reacondicionamiento']).nullable().optional(),
        sistemas: z.array(z.enum(sistemas)).default([]),
        productos: z.array(z.string()).default([]),
        capacidad: z.string().nullable().optional(),
        unidades_interiores: z.number().nullable().optional(),
        unidades_exteriores: z.number().nullable().optional(),
        superficie_m2: z.number().nullable().optional(),
        cliente: z.string().nullable().optional(),
        arquitectura: z.string().nullable().optional(),
        constructora: z.string().nullable().optional(),
        portada: image().nullable().optional(),
        galeria: z.array(image()).default([]),
        testimonio: z
          .object({
            texto: z.string().nullable().optional(),
            autor: z.string().nullable().optional(),
            cargo: z.string().nullable().optional(),
          })
          .default({}),
        seo: z.object({ description: z.string().nullable().optional() }).default({}),
        legacy_url: z.string().optional(),
      })
      .refine((d) => d.status !== 'publicado' || !!d.portada, {
        message: 'Una obra publicada necesita portada.',
      }),
});

export const collections = { proyectos };
