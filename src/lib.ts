import { getCollection, type CollectionEntry } from 'astro:content';

export type Edicion = CollectionEntry<'ediciones'>;

export async function ediciones(): Promise<Edicion[]> {
  const todas = await getCollection('ediciones', ({ data }) => !data.borrador);
  return todas.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

const zona = 'Europe/Madrid';

export const fechaLarga = (d: Date) =>
  new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: zona }).format(d);

export const fechaCorta = (d: Date) =>
  new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: zona }).format(d);

export const diaSemana = (d: Date) =>
  new Intl.DateTimeFormat('es-ES', { weekday: 'short', timeZone: zona }).format(d).replace('.', '');

export const dia = (d: Date) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', timeZone: zona }).format(d);

export const mesAnio = (d: Date) => {
  const t = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric', timeZone: zona }).format(d);
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export const mesCorto = (d: Date) =>
  new Intl.DateTimeFormat('es-ES', { month: 'short', timeZone: zona }).format(d).replace('.', '');

export function agruparPorMes(lista: Edicion[]) {
  const grupos = new Map<string, Edicion[]>();
  for (const e of lista) {
    const clave = mesAnio(e.data.fecha);
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave)!.push(e);
  }
  return [...grupos.entries()];
}
