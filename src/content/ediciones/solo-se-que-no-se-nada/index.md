---
titulo: "Solo sé que no sé nada"
emoji: "🧔🏽"
subtitulo: "S&#237;, s&#237;, claro (o el arte de asentir sin entender un pimiento)"
fecha: 2026-11-20T07:02:30.000Z
urlSubstack: "https://proyectosconalmaytecnologia.substack.com/p/solo-se-que-no-se-nada"
portada: "./portada.jpg"
---
Hace unos meses, en el Bar Tolo, Tomás, un amigo de un amigo (doctor en física, de los de verdad, con artículos publicados y todo) se empeñó en explicarme el “entrelazamiento cuántico”.

Lo hizo con toda su buena voluntad. Y con una servilleta de papel. Muy fácil todo… a ver si soy capaz de explicarlo 🤡

Resulta que si tienes dos partículas separadas por miles de kilómetros y tocas una de ellas, la otra “se entera” al instante. Pero no se mandan ningún mensaje, y tampoco es que lo supieran ya de antes. Por allí aparece de repente un tal Schrödinger, que se ve que es un gato que estaba vivo y muerto a la vez, algo llamado “colapso de la función de onda” y, para rematar, una flecha que iba hacia atrás en el tiempo. O eso creo, que a esas alturas ya llevaba dos dobles de cerveza, y suspiraba por un tercero… 🍻

Tomás me lo explicaba con mucha pasión, y yo… yo asentía con convicción, con la misma cara que pongo cuando el mecánico me explica lo de la junta de la culata.

Cuando iba por el tercer dibujo, la servilleta parecía el plano del metro de Tokio y yo había perdido el hilo hacía diez minutos. Pero él estaba feliz, convencido de que lo había bordado. Para él todo era evidente. **Para mí era como ver una peli en coreano sin subtítulos.**

Y Tomás sabía física, eso que quede claro. El problema era que sabía demasiada.

![](./img-6194dd6042.jpg)

_Mira Sócrates, porque la junta de la trócola…_

Esto que acabo de describir tiene nombre: **la maldición del conocimiento**. Cuando dominas un tema, tu cerebro borra el recuerdo de lo que se siente al no tener ni idea. Das por obvios los pasos que a ti te costaron años, te saltas las explicaciones intermedias y acabas hablando un dialecto que solo entendéis tú y otros cuatro como tú.

En 1990, Elizabeth Newton, una estudiante de Stanford, hizo un experimento para demostrarlo. Dividió a la gente en dos grupos: unos tenían que tamborilear con los dedos sobre la mesa el ritmo de una canción conocidísima (del estilo de “Cumpleaños feliz”), mientras que los otros tenían que adivinar cuál era.

Antes de empezar, los del tamborileo calcularon que acertarían más o menos la mitad. Al final, de 120 canciones se adivinaron 3. Tres. 🤭

La diferencia tiene truco. El que golpea la mesa **está escuchando la canción en su cabeza**: la melodía, la letra, hasta los coros. El otro solo oye a un señor dando golpecitos, como si estuviera mandándole un mensaje en morse a su abogado.

Pues en los proyectos nos pasamos media vida dando golpecitos en la mesa, dando por hecho que toda nuestra audiencia nos está entendiendo a la primera (¡viva el optimismo!). Y si no, seguro que esta situación os resulta familiar:

Estás en un Comité de seguimiento del proyecto, y el arquitecto técnico (un fenómeno, de los que te salvan un Go-Live a las tres de la mañana) explica por qué vamos tarde:

> _El servicio de integración no está consumiendo bien los eventos del bróker, así que hay que rehacer el mapeo contra el modelo canónico antes de subir a preproducción._

Silencio sepulcral en la sala. Caras pálidas, ojos como platos, y el director de negocio asintiendo muy muy serio. Pasan diez segundos eternos y suelta:

> _Vale, vale. Pero entonces... ¿llegamos a la campaña de Navidad o no?_

Lo mejor de todo es que ninguno de los dos está haciendo mal su trabajo. Uno habla de tuberías y el otro de dinero. Y el Project Manager, que debería estar ahí haciendo de intérprete, a veces lleva tanto tiempo metido en la tubería que ni se da cuenta de que los demás siguen en la superficie.

Y es que cuando llevas tantos años en esto, el riesgo no es que no sepas hablar con el técnico. El riesgo es que **ya no distingues qué es obvio y qué no**. Sueltas _UAT_, _change request_, camino crítico o “eso lo pasamos por el CAB” con la naturalidad con la que pides un café. ☕️

![](./img-93747f57b5.jpg)

_Sí sí claro… ¿pero entonces llegamos en plazo?_

Me acuerdo de un cliente (más majo que las pesetas, por cierto) que a los tres meses de proyecto me paró en el pasillo y me preguntó, bajando la voz, qué narices era eso del “_go-live_” del que hablábamos todas las semanas. Llevaba tres meses asintiendo. Como yo con la servilleta de papel en el Bar Tolo.

Y eso es lo peligroso. En las reuniones **la gente no dice “no lo entiendo”. La gente asiente para no parecer tonta.** Y cada “sí, sí” que en realidad significa “no me he enterado de nada” acaba convirtiéndose en un requisito mal entendido, una expectativa que no se va a cumplir o una decisión tomada a ciegas.

> Los proyectos rara vez mueren de un gran error técnico. Mueren por mil malentendidos pequeños que nadie se atrevió a preguntar a tiempo.

---

### Antídotos de andar por casa

Como no vamos a prohibir que la gente sepa mucho de lo suyo, toca intentar aplicar un poco de higiene mental para que la _maldición del conocimiento_ no nos reviente el chiringuito.

Vamos con tres herramientas que nos pueden ayudar:

**El test de la abuela.** Antes de presentar algo en un comité, pregúntate si se lo podrías explicar a tu abuela en lo que tarda en servirte el café. Tu director general no es tu abuela (¡ya quisiera él!), pero el ejercicio te obliga a quitarle el andamio técnico a la idea.

Si necesitas tres siglas y un diagrama de flujo para contarla, todavía no la tienes del todo clara. Y si ves cara de póker al otro lado, no repitas lo mismo más alto y más despacio, como el que le habla a un guiri en Benidorm. Cambia el ejemplo.

**El glosario de proyecto.** Suena a burocracia rancia, lo sé. Pero haced una prueba rápida: en vuestro próximo proyecto, preguntad a toda la audiencia qué es un “cliente”. Para comercial es el que firma. Para finanzas, el que paga. Para operaciones, el que llama para quejarse. Para sistemas, un registro con un ID. Una sola palabra y cuatro proyectos distintos rodando a la vez sin que nadie lo sepa.

Un glosario de una página, hecho _con_ negocio (no _para_ negocio) y vivo durante todo el proyecto, te ahorra más horas que cualquier herramienta de gestión. Las siglas, dentro. Y los términos “que todo el mundo sabe”, los primeros de la lista.

**El lenguaje compartido como infraestructura.** Hay quien cree que cuidar el lenguaje es cosa de marketing, de dejar bonitas las presentaciones. Pero no, nada más lejos de la realidad. Pensad en el ancho de vía, que desde mediados del siglo XIX, España tuvo un ancho distinto al del resto de Europa, y durante décadas cada tren que llegaba a Irún o a Portbou tenía que parar, lo que provocaba que hubiera pasajeros cambiando de vagón con las maletas, mercancía pasando de un tren a otro, horas perdidas en algo que no aportaba nada.

Cuando cada área de un proyecto tiene su propio ancho de vía, todo funciona de maravilla... hasta la frontera. Y la frontera es justo donde se juega el proyecto: la entrega, las pruebas de aceptación, el comité. **El lenguaje compartido no se decora. Se construye, como las vías.**

---

### Saber mucho obliga

Al final, hay que reconocer que ni Tomás el físico, ni el arquitecto técnico, ni siquiera yo cuando me pongo _finolis_ con mis siglas, tenemos culpa de saber lo que sabemos. Pero lo que realmente debemos entender es que cuanto más sabes de algo, más te toca currártelo para que los demás lleguen a donde estás tú.

Porque **el conocimiento que nadie entiende no sirve para nada. Y en un proyecto, lo que no se entiende, cuesta una pasta.**

Dime ¿cuál es esa palabra de tu proyecto que todo el mundo repite en las reuniones y que, si preguntaras, nadie definiría igual? Espero tu respuesta, que estoy empezando una colección.

---

### **📅Efeméride de la semana**

Un 20 de noviembre, pero de 1975, todo el país estuvo pendiente de un parte oficial que, con lenguaje solemne, circunspecto y lleno de eufemismos, venía a contar algo tan sencillo como que una etapa se había acabado. En aquella época, entre lo que se decía en los comunicados oficiales y lo que de verdad pasaba en la calle había un abismo que cada uno interpretaba como podía.

En los comités de seguimiento pasa exactamente lo mismo. Tenemos el “parte oficial” del proyecto, lleno de estados en verde, siglas en inglés y explicaciones técnicas que suenan a gloria, y luego está la realidad de la trinchera, donde nadie se ha enterado de si llegamos a la fecha o no. Al final, cuando el lenguaje se vuelve demasiado oficialista, deja de servir para informar y empieza a servir solo para cubrirse las espaldas.
