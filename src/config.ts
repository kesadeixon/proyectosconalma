// Ajustes de la web. Cambia aquí lo que quieras sin tocar el resto.

export const SITIO = {
  nombre: 'José Antonio Quesada',
  newsletter: 'Proyectos con Alma y Tecnología',
  dominio: 'proyectosconalma.es',
  descripcion:
    'Gestión de proyectos contada desde dentro. Más de 25 años dirigiendo proyectos de tecnología, transformación digital y PMO, y una newsletter cada viernes.',
  substack: 'https://proyectosconalmaytecnologia.substack.com',
  suscribirse: 'https://proyectosconalmaytecnologia.substack.com/subscribe',
  // Déjalo vacío para que no aparezca.
  linkedin: '',
  email: '',
};

/**
 * Qué versión de cada edición debe mostrar Google:
 *  - 'substack': la de Substack es la original y esta web es su archivo (recomendado al principio).
 *  - 'propia':   la de esta web es la original.
 * Se puede cambiar edición a edición con `canonica: propia` o `canonica: substack` en su frontmatter.
 */
export const CANONICA_POR_DEFECTO: 'substack' | 'propia' = 'substack';
