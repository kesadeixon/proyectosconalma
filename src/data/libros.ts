// Los libros de Proyectos con Alma y Tecnología.
//
//  - cabecera: los que recomiendo o releo. `porque` resume lo que digo de él en la edición; `frase` es literal.
//  - citados: los que salen de pasada (de gestión o clásicos de las efemérides).
//  - ediciones: carpetas de src/content/ediciones/ donde sale (si una no existe, la web no se publica y lo dice).
//  - buscar: opcional, el texto con el que se busca en Amazon si no basta con título y autor.
// El código de afiliado de Amazon se pone en src/config.ts (SITIO.amazonAfiliado).

export interface Libro {
  titulo: string;
  autor: string;
  porque: string;
  frase?: string;
  ediciones: string[];
  buscar?: string;
  /** Lo que se lee en el lomo, si no basta con el último apellido. */
  lomo?: string;
}

export interface Citado {
  titulo: string;
  autor: string;
  nota: string;
  ediciones: string[];
  buscar?: string;
}

export const cabecera: Libro[] = [
  {
    titulo: 'Esquivar la mediocridad',
    autor: 'Xavier Marcet',
    porque: 'Un destilado premium de años de rodaje de una de mis grandes referencias. Nada de management que huele a PowerPoint rancio: un enfoque humanista que pone a la gente como motor, no como recurso.',
    frase: 'No estamos hablando del típico libro de management que huele a PowerPoint rancio.',
    ediciones: ['esquivar-la-mediocridad', 'operacion-vacaciones'],
  },
  {
    titulo: 'El arte de la guerra',
    autor: 'Sun Tzu',
    lomo: 'Sun Tzu',
    porque: 'Mi clásico indiscutible de todos los veranos. Me relaja y me hace carburar el cerebro a la vez, empiece por donde empiece. Y no es un libro de peleas: es un tratado de estrategia fina para enfrentarte a los conflictos con cabeza y no con gritos.',
    frase: '¿Qué haría Sun Tzu?',
    ediciones: ['el-arte-de-la-guerra', 'lechugas-de-vegano'],
  },
  {
    titulo: 'Fuck the budget',
    autor: 'Antonio Lorente',
    porque: 'La épica batalla entre los presupuestos fijos y la cruda realidad, esa que no hace más que cambiarte el guion planificado. Con más sangre que cualquier capítulo de Juego de Tronos.',
    ediciones: ['lechugas-de-vegano'],
  },
  {
    titulo: 'This is Lean',
    autor: 'Niklas Modig y Pär Åhlström',
    lomo: 'Modig y Åhlström',
    porque: 'Llegó por recomendación directa de Víctor Fairén. Solo con los prolegómenos y el primer capítulo ya me dio ganas de seguir… e ideas para nuevas ediciones.',
    ediciones: ['lechugas-de-vegano'],
    buscar: 'This is Lean Modig Åhlström',
  },
  {
    titulo: 'Descubriendo Kanban',
    autor: 'David J. Anderson',
    porque: 'Un clásico que me gusta releer para fijar conceptos y recordar ejemplos, de esos que luego salen a lo largo del año.',
    ediciones: ['lechugas-de-vegano'],
    buscar: 'Kanban David J. Anderson',
  },
  {
    titulo: 'Escalando agilidad con SAFe',
    autor: 'Ángel Galán Carretero',
    lomo: 'Galán',
    porque: 'Lo refresco cada agosto para tener a mano los conceptos, los artefactos y los ejemplos que aporta con tanta frescura. ¡A por la predictibilidad!',
    ediciones: ['lechugas-de-vegano'],
  },
  {
    titulo: 'Drive',
    autor: 'Daniel H. Pink',
    porque: 'Por qué hay gente que rinde como un cohete sin nadie detrás con el látigo y sin bonus: lo que nos mueve es la autonomía, la maestría y el propósito.',
    frase: 'Las personas no somos hamsters de laboratorio.',
    ediciones: ['arre-borriquito'],
    buscar: 'Drive Daniel H. Pink',
  },
  {
    titulo: 'Transformed',
    autor: 'Marty Cagan',
    porque: 'Una guía práctica para construir equipos de producto empoderados, donde negocio y tecnología trabajan juntos de verdad.',
    ediciones: ['de-mercenarios-digitales-a-socios'],
  },
  {
    titulo: 'The Agile Samurai',
    autor: 'Jonathan Rasmusson',
    porque: 'Un libro muy famoso en la comunidad Agile y el origen de la Agile Inception: una especie de retiro espiritual de proyecto para responder juntos a preguntas tan básicas como olvidadas, empezando por «¿para qué narices hacemos esto?».',
    ediciones: ['inception'],
  },
  {
    titulo: 'PMP Exam Prep (el libro de Rita)',
    autor: 'Rita Mulcahy',
    porque: 'El manual con el que nos preparamos el PMP muchos de los que nos examinamos antes de 2021. Cuando salió, no había nada igual.',
    frase: 'El libro no está para que te conviertas en catedrático de dirección de proyectos, sino para que apruebes el examen.',
    ediciones: ['que-te-ayude-rita', 'el-club-de-la-lucha'],
    buscar: 'PMP Exam Prep Rita Mulcahy',
  },
  {
    titulo: 'The Mythical Man-Month',
    autor: 'Frederick P. Brooks',
    porque: 'De 1975 y sigue vigente: de aquí sale la ley de Brooks, la que dice que añadir gente a un proyecto retrasado lo retrasa todavía más.',
    ediciones: ['parkinson-and-brooks'],
  },
];

export const citadosGestion: Citado[] = [
  {
    titulo: 'Triunfar con Agile',
    autor: 'Mike Cohn',
    nota: '«El tocho»: gestionar proyectos no va de aplicarlo a rajatabla.',
    ediciones: ['el-club-de-la-lucha'],
    buscar: 'Succeeding with Agile Mike Cohn',
  },
  {
    titulo: 'El método Lean Startup',
    autor: 'Eric Ries',
    nota: 'El origen del MVP, ese concepto que hemos pervertido hasta convertirlo en un Mínimo Truño Viable.',
    ediciones: ['el-timo-del-minimo-truno-viable'],
  },
];

export const citadosClasicos: Citado[] = [
  {
    titulo: 'Libro de las maravillas',
    autor: 'Marco Polo y Rustichello de Pisa',
    nota: 'El «entregable» que encendió la imaginación de medio continente.',
    ediciones: ['empieza-el-cole'],
    buscar: 'Libro de las maravillas Marco Polo',
  },
  {
    titulo: 'El Príncipe',
    autor: 'Nicolás Maquiavelo',
    nota: 'Al menos nos dejó perlas de sabiduría política; los maquiavelos corporativos solo dejan trauma.',
    ediciones: ['el-camino-de-la-rata'],
  },
  {
    titulo: 'Hamlet',
    autor: 'William Shakespeare',
    nota: 'Los jefes de la Holocracia, con su complejo: «¿Delegar o no delegar?».',
    ediciones: ['holocracia'],
  },
  {
    titulo: 'El Quijote',
    autor: 'Miguel de Cervantes',
    nota: 'La crónica del primer gran proyecto de transformación de la historia, y el mejor manual de gestión de expectativas jamás escrito.',
    ediciones: ['zombis-corporativos', 'el-proyecto-quijote'],
    buscar: 'El ingenioso hidalgo Don Quijote de la Mancha',
  },
  {
    titulo: 'El retrato de Dorian Gray',
    autor: 'Oscar Wilde',
    nota: 'La cara impecable mientras el cuadro del desván carga con todo: el psicópata integrado, en 1890.',
    ediciones: ['ni-un-mal-gesto-ni-una-buena-accion'],
  },
  {
    titulo: 'El proceso',
    autor: 'Franz Kafka',
    nota: 'Procesos absurdos y culpas que caen del cielo sin que nadie entienda el motivo.',
    ediciones: ['gooool-de-espana'],
    buscar: 'El proceso Kafka',
  },
  {
    titulo: 'La casa de Bernarda Alba',
    autor: 'Federico García Lorca',
    nota: 'Hay comités de seguimiento que se le parecen demasiado.',
    ediciones: ['nadie-lee-el-acta'],
  },
  {
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    nota: 'De Macondo a los «Macondos corporativos», donde lo mágico es el discurso y lo increíble, el lunes por la mañana.',
    ediciones: ['la-cultura-powerpoint'],
  },
  {
    titulo: 'Ensayo sobre la ceguera',
    autor: 'José Saramago',
    nota: 'Encaja a la perfección con el sainete de las oficinas cuando se acerca el final del semestre.',
    ediciones: ['la-cancion-del-verano'],
  },
];
