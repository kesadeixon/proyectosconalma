// Ajustes de la web. Cambia aquí lo que quieras sin tocar el resto.

export const SITIO = {
  nombre: 'José Antonio Quesada',
  newsletter: 'Proyectos con Alma y Tecnología',
  dominio: 'proyectosconalma.es',
  descripcion:
    'Gestión de proyectos contada desde dentro. Más de 25 años dirigiendo proyectos de tecnología, transformación digital y PMO, y una newsletter cada viernes.',
  substack: 'https://proyectosconalmaytecnologia.substack.com',
  suscribirse: 'https://proyectosconalmaytecnologia.substack.com/subscribe',
  // Déjalos vacíos para que no aparezcan. El email sale en el pie de todas las páginas y en «Sobre mí».
  linkedin: 'https://www.linkedin.com/in/joseantonioquesada/',
  email: 'hola@proyectosconalma.es',
  // Código de afiliado de Amazon (por ejemplo 'proyectosconal-21'). Vacío: enlaces de búsqueda sin afiliado.
  amazonAfiliado: '',
  // Identificador de la web en Umami (cloud.umami.is). Vacío: la web no carga analítica.
  umami: 'f6647be0-a41b-4fec-be46-2ac8d4ac1649',
};

/**
 * Qué versión de cada edición debe mostrar Google:
 *  - 'substack': la de Substack es la original y esta web es su archivo (recomendado al principio).
 *  - 'propia':   la de esta web es la original.
 * Se puede cambiar edición a edición con `canonica: propia` o `canonica: substack` en su frontmatter.
 */
export const CANONICA_POR_DEFECTO: 'substack' | 'propia' = 'substack';

/**
 * Desde cuándo cuenta la racha de la portada («Una edición cada viernes desde…»).
 * Las ediciones anteriores siguen en el archivo, pero no salen en el diagrama.
 */
export const RACHA_DESDE = '2025-02-01';
