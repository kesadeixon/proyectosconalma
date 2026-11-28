import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada edición vive en src/content/ediciones/<slug>/index.md junto a sus imágenes.
const ediciones = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/ediciones',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      emoji: z.string().optional(),
      subtitulo: z.string().optional(),
      fecha: z.coerce.date(),
      urlSubstack: z.url(),
      portada: image().optional(),
      portadaUrl: z.string().optional(),
      sinPortada: z.boolean().optional(),
      soloSuscriptores: z.boolean().optional(),
      canonica: z.enum(['substack', 'propia']).optional(),
      bloqueada: z.boolean().optional(),
      // Para más adelante: agrupar ediciones por temas o series.
      temas: z.array(z.string()).optional(),
      borrador: z.boolean().optional(),
    }),
});

export const collections = { ediciones };
