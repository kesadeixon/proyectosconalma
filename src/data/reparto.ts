// El reparto de Proyectos con Alma y Tecnología.
// Solo personajes de ficción (todos los nombres son inventados): ni familia, ni amigos, ni personas reales, ni personajes de cine o series.
//
// Para añadir un personaje, copia una ficha y cambia los datos:
//  - `edicion` es el nombre de la carpeta de la edición en src/content/ediciones/ (si no existe, la web no se construye y te lo dice).
//  - `retrato` es opcional: una imagen de esa carpeta. Sin retrato, se muestra el rombo con el emoji de su primera edición.
//  - `comic` es la alternativa: un retrato dibujado en src/assets/reparto/ (los genera scripts/retratos/comic.py).
//  - `foco` ajusta el encuadre del retrato (posición CSS, por ejemplo "20% 50%" para quedarse con la parte izquierda).

export interface Papel {
  papel: string;
  edicion: string;
}

export interface Personaje {
  nombre: string;
  lema: string;
  papeles: Papel[];
  retrato?: { edicion: string; imagen: string; foco?: string };
  /** Retrato dibujado en cómic, en src/assets/reparto/<nombre>.svg (para quien no tiene ilustración en su edición). */
  comic?: string;
}

export interface Grupo {
  titulo: string;
  intro: string;
  personajes: Personaje[];
}

export const grupos: Grupo[] = [
  {
    titulo: 'Los habituales',
    intro: 'Vuelven una y otra vez. A veces con el mismo papel y a veces con otro completamente distinto: aquí los nombres se reciclan como los tápers.',
    personajes: [
      {
        nombre: 'Lorena',
        lema: 'Camarera, dueña y filósofa de barra del Bar Tolo',
        retrato: { edicion: 'marchandoooo-una-de', imagen: 'img-ed54ea544d.jpg', foco: '50% 40%' },
        papeles: [
          { papel: 'Apunta las comandas en un clavo… hasta que planta la libreta', edicion: 'marchandoooo-una-de' },
          { papel: 'Cambia el clavo por una regleta con pinzas', edicion: 'los-ultimos-seran-los-primeros' },
          { papel: 'Canta el menú del día', edicion: 'elegi-mal' },
          { papel: 'Tira el café sobrante', edicion: 'los-valores-son-para-el-ascensor' },
          { papel: '«Lo lento ya está hecho»', edicion: 'a-fuego-lento' },
        ],
      },
      {
        nombre: 'Paco',
        lema: 'El actor que lo ha hecho todo (y casi nunca el mismo papel)',
        retrato: { edicion: 'a-fuego-lento', imagen: 'img-6f929335fe.jpg', foco: '0% 50%' },
        papeles: [
          { papel: 'Usuario clave desconcertado', edicion: 'kickoff' },
          { papel: '«El de Negocio», que usa la sinceridad de la Daily como munición', edicion: 'el-club-de-la-lucha' },
          { papel: 'Líder de equipo con autonomía total', edicion: 'la-reunion-que-pudo-ser-un-cafe' },
          { papel: 'Consultor externo, amigo de Mateo', edicion: 'organizaciones-bromuro' },
          { papel: 'Cocinero del Bar Tolo', edicion: 'los-ultimos-seran-los-primeros' },
          { papel: 'Cliente que reprocha el café tirado', edicion: 'los-valores-son-para-el-ascensor' },
          { papel: '«Tito», maestro del cocido a fuego lento', edicion: 'a-fuego-lento' },
        ],
      },
      {
        nombre: 'Manolo',
        lema: 'Manolo o Manuel: en todo proyecto hay uno',
        retrato: { edicion: 'marchandoooo-una-de', imagen: 'portada.jpg', foco: '30% 50%' },
        papeles: [
          { papel: 'Cliente de Sacri', edicion: 'sacrilegio' },
          { papel: 'Dueño de un Excel con nombre confuso', edicion: 'nadie-lee-el-acta' },
          { papel: 'El de la cafetería', edicion: 'el-efecto-jurassic-park' },
          { papel: 'El único que entiende el CRM antiguo, a dos años de jubilarse', edicion: 'el-factor-autobus' },
          { papel: 'Manuel, cocinero del Bar Tolo: doce platos por hora', edicion: 'marchandoooo-una-de' },
        ],
      },
      {
        nombre: 'Toñi',
        comic: 'toni',
        lema: 'De parroquiana a consultora, y de consultora a camarera',
        papeles: [
          { papel: 'Parroquiana del Bar Tolo', edicion: 'kickoff' },
          { papel: 'Amiga consultora con quince años de experiencia', edicion: 'el-cliente-siempre-tiene-razon' },
          { papel: 'Camarera, compañera de Lorena', edicion: 'marchandoooo-una-de' },
        ],
      },
      {
        nombre: 'Fermín',
        lema: 'El que nunca friega, nunca rompe',
        retrato: { edicion: 'la-empresa-jeta', imagen: 'img-702c273581.jpg', foco: '50% 25%' },
        papeles: [
          { papel: 'El compañero que nunca se compromete', edicion: 'viva-san-fermin' },
          { papel: 'Mando intermedio que firma el correo que antes criticaba', edicion: 'la-empresa-jeta' },
        ],
      },
      {
        nombre: 'El cuñado',
        comic: 'cunado',
        lema: 'El riesgo que nadie registra',
        papeles: [
          { papel: 'Cuenta la misma anécdota en cada reunión familiar', edicion: 'historias-de-un-sprint-infinito' },
          { papel: 'No se impresiona con un «rol multidimensional flotante»', edicion: 'holocracia' },
          { papel: 'Hasta él sabría usar JIRA', edicion: 'bye-bye-email' },
          { papel: 'Llega a la cena de Navidad acompañado de ChatGPT', edicion: 'feliz-nav-ia' },
          { papel: 'Cuñado del director general: nadie se atreve a señalarlo', edicion: 'nadie-lee-el-acta' },
        ],
      },
    ],
  },
  {
    titulo: 'Protagonistas',
    intro: 'Les tocó llevar el peso de una historia, o de dos. Cualquier parecido con alguien de tu oficina es pura estadística.',
    personajes: [
      {
        nombre: 'Esther',
        lema: 'La que se lo había ganado',
        retrato: { edicion: 'el-proyecto-quijote', imagen: 'img-553359b8fd.jpg', foco: '35% 50%' },
        papeles: [
          { papel: 'Candidata interna finalista, ocho años en la casa, a la que nadie ve', edicion: 'el-proyecto-quijote' },
          { papel: 'Descubre un error de facturación y lo documenta', edicion: 'los-valores-son-para-el-ascensor' },
        ],
      },
      {
        nombre: 'Santiago',
        lema: 'Lo había visto todo antes, pero nunca tan de cerca',
        retrato: { edicion: 'zombis-corporativos', imagen: 'img-47082e0a46.jpg', foco: '50% 20%' },
        papeles: [
          { papel: 'Gestiona el Proyecto Fénix, muerto y resucitado', edicion: 'zombis-corporativos' },
          { papel: 'Director de cuenta que oculta el error de facturación… y pierde el contrato', edicion: 'los-valores-son-para-el-ascensor' },
        ],
      },
      {
        nombre: 'Marta',
        comic: 'marta',
        lema: 'Tres Martas, tres historias',
        papeles: [
          { papel: 'Clienta que lo encarga todo con urgencia', edicion: 'inception' },
          { papel: 'Marta, la de Compras', edicion: 'liderando-en-tierra-hostil' },
          { papel: 'Se va tras nueve años cuando su director le quita la cuenta clave', edicion: 'ni-un-mal-gesto-ni-una-buena-accion' },
        ],
      },
      {
        nombre: 'Ricardo',
        lema: 'Todo cierto, todo fachada',
        retrato: { edicion: 'ni-un-mal-gesto-ni-una-buena-accion', imagen: 'img-6fd0cd1254.jpg', foco: '42% 35%' },
        papeles: [{ papel: 'Director y «psicópata integrado»: puntúa estupendamente en la encuesta de clima', edicion: 'ni-un-mal-gesto-ni-una-buena-accion' }],
      },
      {
        nombre: 'Carlos',
        comic: 'carlos',
        lema: 'Para bien o para mal, siempre vuelve',
        papeles: [
          { papel: 'Desarrollador senior brillante… y tóxico', edicion: 'mierda-vuelve-carlos' },
          { papel: 'Experto del proveedor, humano y cercano', edicion: 'el-factor-autobus' },
        ],
      },
      {
        nombre: 'Lucía',
        lema: 'La que le ganó el pulso a Caspa S.A.',
        retrato: { edicion: 'la-empresa-jeta', imagen: 'img-d489d0f333.gif', foco: '50% 30%' },
        papeles: [
          { papel: 'Hija de Ricardo, que empieza la ESO', edicion: 'ni-un-mal-gesto-ni-una-buena-accion' },
          { papel: 'Empleada de Caspa S.A. que gana un juicio por teletrabajo', edicion: 'la-empresa-jeta' },
        ],
      },
      {
        nombre: 'Patricio',
        lema: 'Tú, pero dentro de la rueda',
        retrato: { edicion: 'el-camino-de-la-rata', imagen: 'portada.jpg', foco: '50% 45%' },
        papeles: [{ papel: 'Protagonista de la carrera de la rata, alter ego del lector', edicion: 'el-camino-de-la-rata' }],
      },
      {
        nombre: 'Sacri',
        lema: 'Especialista en generar la necesidad',
        retrato: { edicion: 'sacrilegio', imagen: 'img-fa01e0ad28.jpg', foco: '25% 40%' },
        papeles: [{ papel: 'Consultor que vende todos los módulos de la suite… y acaba vendiendo su alma', edicion: 'sacrilegio' }],
      },
      {
        nombre: 'Andrea',
        lema: 'Nuestra experta en retros',
        retrato: { edicion: 'historias-de-un-sprint-infinito', imagen: 'img-bc42fb5dad.jpg', foco: '60% 40%' },
        papeles: [{ papel: 'Pone nombre al desmadre del Sprint infinito', edicion: 'historias-de-un-sprint-infinito' }],
      },
    ],
  },
  {
    titulo: 'Arquetipos',
    intro: 'No tienen nombre propio porque no les hace falta: los reconoces nada más entrar en la reunión.',
    personajes: [
      {
        nombre: 'El Torrija Presidente',
        lema: 'El triunfo de la mediocridad',
        retrato: { edicion: 'torrija-presidente', imagen: 'portada.jpg', foco: '50% 25%' },
        papeles: [{ papel: 'Elegido para liderar la iniciativa más crítica de la empresa. Con traje, corbata y bonus', edicion: 'torrija-presidente' }],
      },
      {
        nombre: 'Ajetreado Andrés',
        lema: 'Siempre ocupado, nunca productivo',
        retrato: { edicion: 'el-gran-teatro-del-busy-ness', imagen: 'img-efd582e67f.jpg', foco: '50% 30%' },
        papeles: [{ papel: 'Llega tarde a las reuniones, con el portátil abierto y el cargador colgando como una liana', edicion: 'el-gran-teatro-del-busy-ness' }],
      },
      {
        nombre: 'El Salvador',
        lema: 'Venía a salvar el proyecto…',
        retrato: { edicion: 'sant-jordi-en-la-oficina', imagen: 'img-a92fec05c2.jpg', foco: '55% 8%' },
        papeles: [{ papel: 'Fichado para rescatar un proyecto en la UCI… y acabó siendo peor que el problema', edicion: 'sant-jordi-en-la-oficina' }],
      },
      {
        nombre: 'El Señor Lobo',
        comic: 'senor-lobo',
        lema: 'El síndrome del Señor Lobo',
        papeles: [{ papel: 'Tantos años apagando fuegos que, cuando no los hay, empieza a generarlos', edicion: 'el-problema-del-equipo-perfecto' }],
      },
      {
        nombre: 'El Corre-ve-y-dile',
        comic: 'corre-ve-y-dile',
        lema: 'El Recadero del Pánico',
        papeles: [{ papel: 'El PM en modo supervivencia: su foco no está en el equipo, está en cubrirse', edicion: 'se-busca-pm' }],
      },
    ],
  },
];

/** Los créditos finales: secundarios sin retrato. */
export const secundarios: { nombre: string; papel: string; edicion: string }[] = [
  { nombre: 'El Optimista Crónico', papel: 'en cada planning dice «yo creo que llegamos»', edicion: 'historias-de-un-sprint-infinito' },
  { nombre: 'Roberto', papel: 'manager de una Big Four', edicion: 'regreso-a-la-cueva' },
  { nombre: 'El maquiavelo de oficina', papel: 'sonríe mientras te clava el puñal por la espalda', edicion: 'el-camino-de-la-rata' },
  { nombre: 'Doña Obvia', papel: 'reina del dominio Simple', edicion: 'inside-cynefin' },
  { nombre: 'El Señor Sabelotodo', papel: 'imprescindible en los dominios complicados', edicion: 'inside-cynefin' },
  { nombre: 'El Jefe Fantasma', papel: 'en Holocracia no hay jefes… pero los jefes no se enteraron', edicion: 'holocracia' },
  { nombre: 'El Director Supremo del Departamento de Cosas', papel: 'su tarjeta ya no sirve ni para presumir en LinkedIn', edicion: 'holocracia' },
  { nombre: 'Doña Corrupción del Alcance', papel: 'se cuela por WhatsApp a medianoche: «ya que estamos…»', edicion: 'empieza-el-cole' },
  { nombre: 'El pimpollo', papel: 'líder técnico de menos de treinta que se hace cargo del marketing', edicion: 'harry-potter-son-pelis-de-ninos' },
  { nombre: 'Gili-Pi-Ti', papel: 'la herramienta de IA de la cena de Navidad', edicion: 'feliz-nav-ia' },
  { nombre: 'Serafín', papel: 'vuelve de vacaciones a una pesadilla', edicion: 'pesadilla-despues-de-navidad' },
  { nombre: 'Nerea', papel: 'responsable de Carlos', edicion: 'mierda-vuelve-carlos' },
  { nombre: 'El listillo del equipo', papel: 'suelta la palabra mágica: «es un MVP»', edicion: 'el-timo-del-minimo-truno-viable' },
  { nombre: 'Javi', papel: 'programador que se sincera en la Daily', edicion: 'el-club-de-la-lucha' },
  { nombre: 'El topo chivato', papel: 'usa la sinceridad de la Daily como arma arrojadiza', edicion: 'el-club-de-la-lucha' },
  { nombre: 'Rodrigo', papel: 'sponsor que firma la baja del proyecto', edicion: 'zombis-corporativos' },
  { nombre: 'Joaquín', papel: 'el mejor perfil técnico, que se va sin documentar', edicion: 'la-silla-vacia' },
  { nombre: 'Mateo', papel: 'director general', edicion: 'organizaciones-bromuro' },
  { nombre: '«Ejque»', papel: 'el senior contratado para transformar', edicion: 'organizaciones-bromuro' },
  { nombre: 'Borja', papel: 'el externo de Yale con año y medio de experiencia', edicion: 'el-proyecto-quijote' },
  { nombre: 'El agorero', papel: 'lo ve todo negro… y puede salvarte el cuello', edicion: 'agoreros-20' },
  { nombre: 'Natalia', papel: 'clienta que migra su CRM', edicion: 'el-factor-autobus' },
  { nombre: 'El señor Roca', papel: 'cliente del Bar Tolo', edicion: 'marchandoooo-una-de' },
  { nombre: 'Vera', papel: 'Recursos Humanos', edicion: 'ni-un-mal-gesto-ni-una-buena-accion' },
  { nombre: 'Rubén', papel: 'sobrino de Paco, estudiante de máster', edicion: 'a-fuego-lento' },
  { nombre: 'Lorenzo', papel: 'jefe del «ordeno y mando»', edicion: 'el-despertar-de-la-fuerza' },
  { nombre: 'Rober, Clara y Amalia', papel: 'el equipo que solo hace lo que dice Lorenzo', edicion: 'el-despertar-de-la-fuerza' },
  { nombre: 'Felipe', papel: 'director brillante que balbucea ante cualquier conversación difícil', edicion: 'penitencia' },
  { nombre: 'Juan', papel: 'jefe, director de la oficina de Madrid y alma de la preventa', edicion: 'inside-cynefin' },
  { nombre: 'Raúl', papel: 'el goleador que no quería subir de categoría', edicion: 'jugando-a-ganar' },
  { nombre: 'Juan Antonio', papel: 'director de RRHH: «Motivadito, se viene de casa»', edicion: 'arre-borriquito' },
  { nombre: 'Juanqui', papel: 'consultor con mil batallas a la espalda y cara de póker', edicion: 'el-cliente-siempre-tiene-razon' },
  { nombre: 'David', papel: 'el director que repite que eso lo hemos hecho mil veces', edicion: 'el-cliente-siempre-tiene-razon' },
  { nombre: 'Ramón', papel: '«eso ya lo tiene Ramón controlado»', edicion: 'organizaciones-bromuro' },
  { nombre: 'Tomás', papel: 'doctor en física que explica el entrelazamiento cuántico con una servilleta', edicion: 'solo-se-que-no-se-nada' },
];
