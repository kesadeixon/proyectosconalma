// Fauna de proyecto: el álbum de cromos de Proyectos con Alma y Tecnología.
// Es el regalo de bienvenida para quien se suscribe (se enlaza desde el correo de bienvenida de Substack).
//
// Cada cromo es un arquetipo sacado de una edición. Para añadir uno, copia una ficha:
//  - `edicion` es la carpeta de la edición en src/content/ediciones/ (si no existe, la web no se construye y te lo dice).
//  - `retrato` es una imagen de esa carpeta (o de otra); `comic`, un retrato dibujado en src/assets/reparto/.
//  - `rareza` va de 1 (muy común) a 5 (único). `notaRareza` es la coletilla que la acompaña.
//  - `id` es el ancla: proyectosconalma.es/fauna/#fermin

export interface Cromo {
  id: string;
  nombre: string;
  lema: string;
  edicion: string;
  retrato?: { edicion: string; imagen: string; foco?: string };
  comic?: string;
  habitat: string;
  reconocerlo: string;
  frase: string;
  /** Si la frase no la dice él, sino que la dicen de él. */
  fraseDeOtros?: boolean;
  dano: string;
  lidiar: string;
  rareza: 1 | 2 | 3 | 4 | 5;
  notaRareza: string;
}

export interface Coleccion {
  titulo: string;
  intro: string;
  cromos: Cromo[];
}

export const RAREZAS = ['', 'Muy común', 'Común', 'Poco común', 'Raro', 'Único'] as const;

export const colecciones: Coleccion[] = [
  {
    titulo: 'El equipo',
    intro: 'Los tienes a dos mesas de distancia. A veces, a ninguna.',
    cromos: [
      {
        id: 'fermin',
        nombre: 'Fermín',
        lema: 'El que nunca friega, nunca rompe un plato',
        edicion: 'viva-san-fermin',
        retrato: { edicion: 'la-empresa-jeta', imagen: 'img-702c273581.jpg', foco: '50% 25%' },
        habitat:
          'Todos los comités. Nunca dice que no a un proyecto nuevo y pide estar en copia de todo. Lo que no quiere, bajo ningún concepto, es hacer.',
        reconocerlo:
          'Va a todas las reuniones, asiente en el momento justo y suelta frases que suenan a comité de dirección pero no dicen nada. Ha descubierto que el lenguaje vago es una armadura: si nunca te comprometes con nada que se pueda medir, nadie puede demostrar que fallaste.',
        frase: 'Yo aquí lo que veo es que hay que alinear expectativas.',
        dano:
          'Alguien está fregando por él, casi siempre en silencio. Las decisiones difíciles se aplazan. Y el que sí se mete en el barro ve cómo a Fermín le reconocen lo mismo con la vajilla intacta, y eso quema más que cualquier proyecto imposible.',
        lidiar:
          'No va de cazar brujas, va de cambiar lo que se mide. Si premias «cero incidencias» por encima de lo que aporta cada uno, fabricas Fermines en serie. Y cada vez que suelte un «habría que…», pregúntale con quién, cómo y para cuándo.',
        rareza: 1,
        notaRareza: 'Si no encuentras ninguno en tu equipo, revisa el espejo.',
      },
      {
        id: 'carlos',
        nombre: 'Carlos',
        lema: 'Brillante, imprescindible y tóxico',
        edicion: 'mierda-vuelve-carlos',
        comic: 'carlos',
        habitat: 'El legacy. Lleva tantos años en la casa que es el único que sabe por qué funciona lo que funciona.',
        reconocerlo:
          'Gran cabeza técnica y ninguna capacidad para trabajar en equipo. No acepta propuestas de nadie, y menos de negocio, que para él no tienen ni idea de nada. Cuando no está, el equipo florece. Cuando anuncian que vuelve, a alguien se le atraganta el café.',
        frase: 'Esto lo reescribo yo.',
        dano:
          'Rompe en una semana la confianza entre tecnología y negocio que ha costado un año construir. Y la tentación de la empresa es colarle el muerto al departamento de al lado.',
        lidiar:
          'Define qué comportamientos no se toleran y qué pasa si se repiten. Dale una oportunidad real de cambiar. Cumple lo que dijiste si no cambia y reconóceselo si lo hace. Lo que no vale es pasárselo a otro equipo y mirar hacia otro lado.',
        rareza: 3,
        notaRareza: 'Con uno por empresa hay de sobra.',
      },
      {
        id: 'manolo',
        nombre: 'Manolo, el factor autobús',
        lema: 'Las tripas del sistema viven en su cabeza',
        edicion: 'el-factor-autobus',
        retrato: { edicion: 'el-factor-autobus', imagen: 'portada.jpg', foco: '50% 40%' },
        habitat: 'Al lado del sistema de toda la vida, ese que nadie más se atreve a tocar.',
        reconocerlo:
          'Es el único que entiende cómo funciona el CRM antiguo. Nunca lo documentó porque nunca hizo falta: si algo fallaba, se llamaba a Manolo y listo. Está a dos años de jubilarse.',
        frase: 'Eso no lo toques, que ya lo miro yo.',
        dano:
          'Si a Manolo le atropella un autobús (o le llega la jubilación, que es menos dramático pero igual de seguro), el proyecto se va a pique. Factor autobús: uno. Y con un factor autobús de uno, estás jodido.',
        lidiar:
          'Hazte la pregunta incómoda cuanto antes: ¿a cuánta gente tendría que atropellar un autobús para que esto se pare? Si la respuesta es una persona, ponle a alguien al lado, que Manolo lo cuente mientras lo hace y que quede escrito. Y no esperes a la cena de jubilación.',
        rareza: 2,
        notaRareza: 'Hay uno en cada casa. Y casi siempre se llama Manolo.',
      },
    ],
  },
  {
    titulo: 'Al mando',
    intro: 'Los que mandan, los que creen que mandan y los que mandan demasiado.',
    cromos: [
      {
        id: 'torrija-presidente',
        nombre: 'El Torrija Presidente',
        lema: 'El triunfo de la mediocridad',
        edicion: 'torrija-presidente',
        retrato: { edicion: 'torrija-presidente', imagen: 'portada.jpg', foco: '50% 25%' },
        habitat: 'Al frente del proyecto más estratégico, crítico y transformacional de la casa.',
        reconocerlo:
          'La empresa lanza la iniciativa del año y pone al mando a la persona más dubitativa y calamitosa del organigrama. Cree que Agile es una marca de desodorante. Sin palillo en la boca, eso sí: con traje, corbata y bonus a final de año.',
        frase: '¿Quién? ¿Yo?',
        dano:
          'El Project Manager se come el barro empujando un carro con ruedas cuadradas, mientras el que va subido encima tiene el freno de mano echado y le pide que vaya más rápido. Y cuando llega el caos, la culpa siempre cae hacia abajo.',
        lidiar:
          'Deja de intentar educarle, que no eres su coach. Toma las decisiones tácticas y dáselas masticadas para que solo tenga que asentir. Documenta y avisa de los riesgos a tiempo. Y recuerda que las empresas tienen los líderes que su cultura permite tener: si la mediocridad es la religión oficial, desempolva el currículum.',
        rareza: 2,
        notaRareza: 'Más de los que caben en una pastelería.',
      },
      {
        id: 'senor-lobo',
        nombre: 'El Señor Lobo',
        lema: 'Resuelve problemas. Y si no los hay, se los inventa',
        edicion: 'el-problema-del-equipo-perfecto',
        comic: 'senor-lobo',
        habitat: 'Cualquier proyecto en llamas. El problema llega el día en que deja de haberlas.',
        reconocerlo:
          'Lleva años apagando fuegos y se le da de maravilla. Pero cuando el equipo por fin funciona solo, le entra el síndrome de abstinencia: quiere cambiar la metodología, reorganizar las reuniones o meter una herramienta nueva «para optimizar». Ojo, que a veces el Señor Lobo eres tú.',
        frase: 'Ya lo apago yo.',
        dano:
          'Rompe lo que funciona por no saber estarse quieto. Y como no quiere soltar a su gente buena, los mejores se aburren y empiezan a mirar hacia otro lado.',
        lidiar:
          'Un equipo que va bien no necesita que lo arreglen: necesita que no le rompas lo que tiene. Cuando el equipo vuela, tu trabajo cambia. Ya no toca optimizar procesos, toca ayudar a los mejores a dar el salto, aunque te duela perderlos. Mejor trampolín que carcelero.',
        rareza: 3,
        notaRareza: 'Suele llevar muchos años de oficio y pocas ganas de soltar la manguera.',
      },
      {
        id: 'corre-ve-y-dile',
        nombre: 'El Corre-ve-y-dile',
        lema: 'El Recadero del Pánico',
        edicion: 'se-busca-pm',
        comic: 'corre-ve-y-dile',
        habitat: 'La bandeja de entrada de todo el equipo, con una captura del dashboard en rojo adjunta.',
        reconocerlo:
          'En la tarjeta pone Project Manager, pero lo suyo es llevar y traer mensajes. Se obsesiona con que los tickets no están actualizados, pregunta «¿ya está?» cada hora y escala el problema a la primera de cambio. La herramienta es su dios.',
        frase: 'Es que no me hacen caso.',
        dano: 'El equipo se atrinchera, él se quema y el proyecto fracasa. Eso sí, él mandó los correos avisando.',
        lidiar:
          'Si te reconoces, frena. El silencio y la falta de documentación son el síntoma, no el problema. Cambia el «¿por qué no está esto?» por «¿qué necesitas para que salga?», cubre al equipo delante del cliente y luego pide cuentas. Deja de mirar el Jira y empieza a mirar a las caras.',
        rareza: 2,
        notaRareza: 'Se reproduce bien en entornos con mucho miedo y poco café.',
      },
    ],
  },
  {
    titulo: 'En la sala de reuniones',
    intro: 'Donde se deciden las cosas. O donde se decide que se decidirán en el próximo comité.',
    cromos: [
      {
        id: 'agorero',
        nombre: 'El Agorero',
        lema: 'Te amarga el kickoff y te salva el proyecto',
        edicion: 'agoreros-20',
        comic: 'agorero',
        habitat: 'La reunión de arranque, en la fila de los que levantan la mano.',
        reconocerlo:
          'Mientras todos aplauden el plan, él pregunta qué pasa si el proveedor no llega a tiempo. Se lleva una sonrisa condescendiente y un «no seas negativo». Seis meses después, el proyecto arde justo por donde él dijo. Nadie va a darle la razón.',
        frase: 'Esto no me cuadra.',
        dano:
          'Si lo ignoras, ninguno: el daño te lo haces tú. Si le das barra libre, satura el sistema de falsas alarmas hasta que nadie le escucha ni cuando acierta.',
        lidiar:
          'Dale casa oficial: el registro de riesgos. Nómbrale responsable de riesgos y que cada aviso pase el filtro de probabilidad, impacto y plan de mitigación. Cuando conviertes la queja en método, deja de ser ruido y se convierte en información.',
        rareza: 2,
        notaRareza: 'Abunda. Y vale bastante más de lo que cotiza.',
      },
      {
        id: 'ajetreado-andres',
        nombre: 'Ajetreado Andrés',
        lema: 'Siempre ocupado, nunca productivo',
        edicion: 'el-gran-teatro-del-busy-ness',
        retrato: { edicion: 'el-gran-teatro-del-busy-ness', imagen: 'img-efd582e67f.jpg', foco: '50% 30%' },
        habitat: 'Su calendario, un Tetris sin un hueco ni para ir al baño.',
        reconocerlo:
          'Llega tarde a las reuniones con el portátil abierto y el cargador colgando como una liana. Camina rápido por la oficina, que es el truco número uno para parecer importante. Contesta en Teams a las once de la noche con un pulgar en doce segundos. Y a final de trimestre: grillos.',
        frase: 'Uf, a tope. No me da la vida.',
        dano:
          'Confunde movimiento con progreso. Es la mecedora: mucha energía, mucho balanceo y, cuando se levanta, está en el mismo sitio. Y se contagia: el equipo acaba haciendo cardio corporativo, del malo, sin endorfinas.',
        lidiar:
          'Que cada reunión lleve escrita en la invitación la decisión que se espera de ella. Mata los entregables zombis que nadie lee. Antes de aceptar una tarea, pregunta qué cambia de verdad si se hace. Y premia los goles, no el sudor.',
        rareza: 1,
        notaRareza: 'Lo reconocerás por el ruido del cargador arrastrando.',
      },
      {
        id: 'cinco-opciones',
        nombre: 'El PM de las cinco opciones',
        lema: 'Lleva la carta entera para no tener que elegir',
        edicion: 'elegi-mal',
        retrato: { edicion: 'elegi-mal', imagen: 'portada.jpg', foco: '50% 40%' },
        habitat: 'El comité de seguimiento de los lunes, con un PowerPoint impecable.',
        reconocerlo:
          'Presenta la opción A, la B, la C, la D y, por si acaso, la E, todas con su semaforito y sus pros y contras. Tras veinticinco minutos, el sponsor se rasca la barbilla y suelta: «Dadle una vuelta». Parece rigor, pero es miedo a recomendar una y equivocarse.',
        frase: 'He preparado todas las alternativas para que decidáis.',
        dano:
          'La Ley de Hick en estado puro: cuantas más opciones, más se tarda en decidir. Y ante el agobio, la respuesta favorita es no decidir nada. El proyecto pierde semanas yendo de comité en comité.',
        lidiar:
          'Como mucho tres opciones, y una de ellas tu recomendación clara. Si ves que se encaminan a no decidir, ponle precio: «Si no lo cerramos hoy, perdemos dos semanas». A veces lo valiente es retirar opciones de la mesa.',
        rareza: 2,
        notaRareza: 'El autor confiesa haber sido uno más veces de las que le gustaría.',
      },
    ],
  },
  {
    titulo: 'Fichajes y proveedores',
    intro: 'Vienen de fuera a arreglarlo todo. Unos lo complican, otros lo aparentan y a alguno no le dejan.',
    cromos: [
      {
        id: 'sacri',
        nombre: 'Sacri',
        lema: 'Especialista en generar la necesidad',
        edicion: 'sacrilegio',
        retrato: { edicion: 'sacrilegio', imagen: 'img-fa01e0ad28.jpg', foco: '25% 40%' },
        habitat: 'Tu empresa, desde el día en que entró por una necesidad concreta que su suite cubría a la perfección.',
        reconocerlo:
          'Una vez dentro, se propaga como un virus: el resto de módulos, la capa de reporting, el Data Lake, el servicio premium… Si le preguntas una duda, te abre un ticket. Si la quieres resuelta rápido, te presupuesta una IA.',
        frase: 'Lo que tú necesitas es el servicio premium.',
        dano:
          'Confunde facturar con aportar valor, y complejidad con profesionalidad. El cliente acaba peleándose con la herramienta en vez de gestionar su negocio.',
        lidiar:
          'Pregunta siempre para qué antes de pagar el cómo. Exige que alguien se siente contigo, mire la pantalla y te diga la verdad, aunque la verdad sea «con un Excel te vale». Una pizarra, un café y tres personas remando a favor resuelven más que dos semanas de tickets.',
        rareza: 2,
        notaRareza: 'Viene con todos los módulos incluidos. Y facturados.',
      },
      {
        id: 'falso-senior',
        nombre: 'El falso senior',
        lema: 'Senior en el cargo, junior en todo lo demás',
        edicion: 'dices-tu-de-mili',
        retrato: { edicion: 'dices-tu-de-mili', imagen: 'portada.jpg', foco: '50% 40%' },
        habitat: 'LinkedIn, donde el título pesa más que el criterio.',
        reconocerlo:
          'El developer que lleva diez años copiando código sin entenderlo, el PM que confunde liderar con mandar más correos, el consultor con tantas diapositivas que podría montar una exposición itinerante. Tiene un tic: quitar importancia a los problemas de los demás.',
        frase: 'Esto ya lo vi yo en 2008.',
        dano:
          'Cobra como senior y, cuando hay que tomar una decisión compleja o asumir un error, desaparece más rápido que un KPI mal definido. Y la organización encima lo venera.',
        lidiar:
          'Pásale la prueba del algodón: ¿sabe pedir ayuda sin ponerse nervioso? ¿Se disculpa cuando mete la pata? ¿Enseña sin esperar aplausos? ¿Cuestiona los procesos absurdos aunque no sea popular? Si todo es que no, lo que tiene no es seniority, es una cuenta muy antigua en InfoJobs.',
        rareza: 2,
        notaRareza: 'Ser senior no es tener canas, es tener criterio.',
      },
      {
        id: 'fichaje-bromuro',
        nombre: 'El fichaje bromuro',
        lema: 'Le ficharon para levantar un tsunami y le prohibieron hacer olas',
        edicion: 'organizaciones-bromuro',
        retrato: { edicion: 'organizaciones-bromuro', imagen: 'portada.jpg', foco: '50% 50%' },
        habitat: 'Una empresa que se reunió en cónclave y decidió que le hacía falta «sangre nueva».',
        reconocerlo:
          'Seniority contrastada, quince años resolviendo justo ese tipo de lío y una oferta que hablaba de autonomía e impacto. Pero cada propuesta suya choca con un «eso ya lo tiene Ramón controlado» o con un comité que se reúne cada trimestre. A los doce meses ha aprendido a no proponer, no preguntar y no señalar.',
        frase: 'Ejque no encaja…',
        fraseDeOtros: true,
        dano:
          'La empresa pierde justo la fricción que necesitaba para avanzar, porque la confunde con ruido. Y si lo cambia por otro, dentro de doce meses tendrá el mismo diagnóstico: el problema no está en quién entra, sino en lo que les pasa a todos los que entran.',
        lidiar:
          'Si eres la empresa: antes de echarle la culpa al que no encaja, pregúntate si el molde tiene sentido. Si eres él: descubre cuanto antes las reglas no escritas, empezando por quién manda de verdad aunque no salga en el organigrama.',
        rareza: 3,
        notaRareza: 'Dura poco en libertad.',
      },
    ],
  },
];

/** El cromo brillante: el que cierra el álbum. */
export const brillante: Cromo = {
  id: 'patricio',
  nombre: 'Patricio',
  lema: 'O sea, tú',
  edicion: 'el-camino-de-la-rata',
  retrato: { edicion: 'el-camino-de-la-rata', imagen: 'portada.jpg', foco: '50% 45%' },
  habitat: 'Un cubículo gris con neones LED y el aire acondicionado en modo Siberia.',
  reconocerlo:
    'Llega cada mañana con ganas de comerse el mundo, abre el portátil y… ¡boom! «Esto es para ya», «lo necesito antes de comer». Corre todo el día en una rueda invisible sin avanzar un centímetro. Todo es prioritario, que es como decir que nada lo es, pero con menos honestidad.',
  frase: '¿Esto es prioritario?',
  dano: 'A los demás, ninguno. A sí mismo, todo: estrés, frustración y dolor de mandíbula de sonreír mientras grita por dentro.',
  lidiar:
    'Un poco de metodología y mucha gestión de la demanda: una aduana por la que pase cada petición antes de entrar. Decir «no ahora» no es ser borde, es proteger tu tiempo y tu foco. En su edición tienes un test para saber cuánto Patricio llevas dentro.',
  rareza: 5,
  notaRareza: 'Solo hay uno, y está leyendo esto.',
};
