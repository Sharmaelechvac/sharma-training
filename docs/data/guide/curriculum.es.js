/* Cuestionarios de práctica para la Guía de Rough-In Residencial. Edición de GitHub: los cuestionarios se ejecutan en este dispositivo. */

export const PASS_PCT = 80;

export const MODULES = [
  {
    id: "safety",
    number: 1,
    title: "Seguridad",
    recap: "Bloqueo y etiquetado, EPP, escaleras de fibra de vidrio, probar antes de tocar, el calor de Florida y mantenerse fuera del panel. Si no estás seguro, detente y pregunta.",
    topicId: "safety",
    quiz: [
      { id: "s1", q: "¿Quién puede quitar un candado de bloqueo?", choices: ["Cualquier oficial (journeyman) de la cuadrilla", "Solo la persona que lo puso", "El dueño de la casa", "Cualquiera con el llavero"], answer: 1, explain: "La persona que puso el candado es la única que puede quitarlo." },
      { id: "s2", q: "¿Cuál es el último paso antes de tocar un circuito que crees que está apagado?", choices: ["Leer la etiqueta del breaker", "Preguntar a un compañero si él lo apagó", "Comprobar tu probador, probar el circuito y volver a comprobar el probador", "Mover el interruptor varias veces"], answer: 2, explain: "Un probador muerto se ve como un circuito muerto. Comprueba, prueba, comprueba." },
      { id: "s3", q: "¿Qué escalera debes usar cerca del trabajo eléctrico?", choices: ["Aluminio", "Solo madera, nunca fibra de vidrio", "Fibra de vidrio", "La que esté más cerca"], answer: 2, explain: "Usa una escalera de fibra de vidrio, no de aluminio, cerca del trabajo eléctrico." },
      { id: "s4", q: "Un medidor marca cero. ¿Qué puede significar?", choices: ["El circuito está definitivamente apagado", "El circuito está apagado, o el probador está muerto — comprueba el probador", "El circuito es de 240V", "Cero siempre significa una buena tierra"], answer: 1, explain: "Comprueba el probador en una fuente viva conocida antes de confiar en un cero." },
      { id: "s5", q: "Te sientes mareado y con náusea en un ático caliente. ¿Qué haces?", choices: ["Terminar la corrida y luego descansar", "Tomar bebidas energéticas y seguir", "Detenerte y avisar al foreman de inmediato", "Abrir el panel para que entre más aire"], answer: 2, explain: "La enfermedad por calor es una emergencia en formación. Detente y avisa al foreman." },
      { id: "s6", q: "¿Qué EPP debe quedarse puesto todo el día?", choices: ["Una careta de soldar", "Lentes de seguridad", "Guantes de hule solo a la hora del almuerzo", "Nada si la casa está vacía"], answer: 1, explain: "Los lentes de seguridad se quedan puestos todo el día." },
      { id: "s7", q: "El trabajo de un ayudante en un panel abierto es:", choices: ["Quitar el deadfront y conectar un breaker", "Mantenerse atrás a menos que el foreman te llame y sea seguro", "Apretar cualquier terminal flojo que notes", "Sostener una bebida para el foreman sobre la barra colectora"], answer: 1, explain: "Los ayudantes no trabajan en un panel energizado ni quitan un deadfront." },
      { id: "s8", q: "Por cada 4 pies de altura de la escalera, la base debe quedar aproximadamente:", choices: ["4 pies hacia afuera", "1 pie hacia afuera", "8 pies hacia afuera", "Pegada a la pared"], answer: 1, explain: "Esa es la regla de 4 a 1: 1 pie hacia afuera por cada 4 pies de altura." },
    ],
  },
  {
    id: "tools",
    number: 2,
    title: "Herramientas y medidores",
    recap: "Pinzas de electricista, pelacables y probadores. Un tick tracer es solo una primera revisión. Cable negro en COM. Nunca midas continuidad en un circuito con corriente.",
    topicId: "tools",
    quiz: [
      { id: "t1", q: "Un «tick tracer» sin contacto es:", choices: ["La última palabra de que un circuito está muerto", "Solo una primera revisión, no la última palabra", "Un reemplazo del bloqueo", "Se usa para medir amperios"], answer: 1, explain: "Confirma con un medidor y el método comprobar–probar–comprobar." },
      { id: "t2", q: "Cuando mides voltaje, el cable negro va en:", choices: ["La entrada A", "COM", "La entrada de 10A", "Cualquier entrada está bien"], answer: 1, explain: "Negro en COM, rojo en V." },
      { id: "t3", q: "Debes medir continuidad o resistencia:", choices: ["En un circuito con corriente, para ser minucioso", "Solo en un circuito confirmado apagado", "A través de la barra del panel", "Con ambos cables en V"], answer: 1, explain: "Nunca midas continuidad ni resistencia en un circuito con corriente." },
      { id: "t4", q: "La secuencia comprobar–probar–comprobar es:", choices: ["Probar el circuito y luego guardar el medidor", "Comprobar el probador en una fuente viva conocida, probar el circuito y volver a comprobar el probador", "Golpear el medidor dos veces en la bota", "Leer el breaker y luego tocar el cable"], answer: 1, explain: "Comprobar, probar, comprobar evita que un probador muerto te engañe." },
      { id: "t5", q: "Si no sabes cómo tomar una lectura, debes:", choices: ["Adivinar y anotar un número", "Preguntar al foreman", "Usar el tick tracer y darlo por bueno", "Apagar todos los breakers"], answer: 1, explain: "Pregunta. No adivines." },
      { id: "t6", q: "Las pinzas de electricista (lineman's) son principalmente para:", choices: ["Medir voltaje", "Torcer, cortar y jalar", "Pelar solo 10 AWG", "Doblar EMT exclusivamente"], answer: 1, explain: "Las de electricista son la herramienta de todos los días para torcer, cortar y jalar." },
    ],
  },
  {
    id: "wire",
    number: 3,
    title: "Cable y alambre",
    recap: "14 AWG con 15A, 12 AWG con 20A. Lee el forro. El blanco es neutro, el desnudo o verde es tierra. Nunca pongas 14 AWG en un breaker de 20A.",
    topicId: "wire",
    quiz: [
      { id: "w1", q: "12/2 w/ground significa:", choices: ["Doce cables, dos tierras", "Dos conductores aislados de 12 AWG más una tierra", "14 AWG en un breaker de 20A", "Un cable de 12 pies con 2 receptáculos"], answer: 1, explain: "Tamaño 12, dos cables aislados (normalmente negro y blanco), más una tierra desnuda." },
      { id: "w2", q: "El 14 AWG se protege a:", choices: ["20 amperios", "15 amperios", "30 amperios", "Cualquier breaker que quepa"], answer: 1, explain: "El 14 AWG va con un breaker de 15A (NEC 240.4(D))." },
      { id: "w3", q: "¿Puedes poner 14 AWG en un breaker de 20A?", choices: ["Sí, si la corrida es corta", "Sí, solo en cocinas", "No", "Sí, si duplicas el cable"], answer: 2, explain: "Nunca. El 14 AWG no se puede proteger a 20A." },
      { id: "w4", q: "Un conductor aislado blanco normalmente es el:", choices: ["Vivo", "Neutro", "Tierra del equipo", "Traveler siempre, únicamente"], answer: 1, explain: "Blanco o gris es el neutro a menos que el foreman te haga re-identificarlo." },
      { id: "w5", q: "Un conductor desnudo o verde es la:", choices: ["Neutro", "Vivo", "Tierra del equipo — nunca lo uses como neutro", "Repuesto"], answer: 2, explain: "La tierra no es un neutro." },
      { id: "w6", q: "Los circuitos de cocina para aparatos pequeños normalmente son:", choices: ["15A con 14 AWG", "20A con 12 AWG", "30A con 10 AWG", "Cualquier 14/2 sobrante"], answer: 1, explain: "Esos son circuitos de 20A, así que llevan 12 AWG." },
      { id: "w7", q: "El 14/3 o 12/3 se usa a menudo para:", choices: ["Solo una tierra desnuda", "Interruptores de 3 vías (negro, rojo, blanco, más tierra)", "Entrada de acometida", "Cable de bocinas"], answer: 1, explain: "El conductor aislado extra (normalmente rojo) es la razón por la que el cable de 3 hilos se usa en los de 3 vías." },
      { id: "w8", q: "En los circuitos de área de Sharma (luces, ventiladores, receptáculos generales), la combinación habitual es:", choices: ["12 AWG en 15A", "14 AWG en 15A", "14 AWG en 20A", "10 AWG en 15A"], answer: 1, explain: "Los circuitos de área son de 15A, así que usan 14 AWG." },
    ],
  },
  {
    id: "boxes",
    number: 4,
    title: "Cajas y dispositivos",
    recap: "Las cajas se quedan accesibles. Los ventiladores necesitan una caja clasificada para ventilador. Latón es vivo, plata es neutro, verde es tierra. No fuerces una caja llena.",
    topicId: "roughin",
    quiz: [
      { id: "b1", q: "¿Puedes enterrar una unión en una pared o un techo?", choices: ["Sí, si la encintas bien", "Sí, solo en el aislamiento", "No — las cajas y los empalmes deben quedarse accesibles", "Sí, encima de una tina"], answer: 2, explain: "NEC 314.29: las uniones se quedan accesibles." },
      { id: "b2", q: "Un ventilador de techo debe montarse en:", choices: ["Cualquier caja de techo de plástico", "Una caja clasificada para soportar ventiladores de techo", "Un clavo en la viga", "Un anillo de yeso solo"], answer: 1, explain: "Una caja normal de techo no basta." },
      { id: "b3", q: "En un receptáculo, el tornillo de latón es para el:", choices: ["Neutro", "Tierra", "Vivo", "Solo traveler"], answer: 2, explain: "Latón = vivo, plata = neutro, verde = tierra." },
      { id: "b4", q: "El tornillo de plata es para el:", choices: ["Vivo", "Neutro", "Tierra", "Abrazadera del cable"], answer: 1, explain: "La plata es el neutro." },
      { id: "b5", q: "Si una caja está llena a reventar, debes:", choices: ["Forzar el dispositivo de todos modos", "Usar una caja más grande o preguntar al foreman", "Dejar la tierra fuera para hacer espacio", "Esconder un empalme detrás del drywall"], answer: 1, explain: "La capacidad de la caja importa (NEC 314.16). No lo fuerces." },
      { id: "b6", q: "En los trabajos de Sharma, la protección GFCI para los receptáculos viene de:", choices: ["Un receptáculo GFCI en el primer receptáculo", "Un breaker de doble función en el panel", "Un enchufe GFCI en el cordón de la herramienta", "Solo el meter-main"], answer: 1, explain: "El estándar de Sharma son los breakers de doble función AFCI/GFCI en el panel — no los receptáculos GFCI — a menos que el plano o el foreman diga otra cosa." },
    ],
  },
  {
    id: "roughin-1",
    number: 5,
    title: "Rough-in 1 — Orden del trabajo y lectura del plano",
    recap: "El rough-in convierte un dibujo en una casa cableada. Trabaje en orden: recorra y marque con el plano más reciente, ponga los gabinetes, ponga las cajas, perfore, tire los circuitos y las corridas de 240V, engrape y proteja, haga las conexiones, etiquete, conecte la tierra, tienda la acometida — y luego recorra la lista de verificación y fotografíe todo. El plano siempre gana.",
    topicId: "roughin-1",
    quiz: [
      { id: "o1", q: "El rough-in sucede:", choices: ["Después de que seca la pintura", "Después de la estructura y antes del aislamiento y el drywall", "Solo en la inspección final", "Después de que se muda el dueño de la casa"], answer: 1, explain: "Las cajas y el cable se ponen mientras las paredes están abiertas." },
      { id: "o2", q: "¿Cuál es el paso 1 al trabajar una casa?", choices: ["Tirar los home runs", "Poner el gabinete del panel", "Recorrer la casa con el foreman y el plano más reciente — marcar el panel, el medidor y cada caja", "Perforar las placas superiores"], answer: 2, explain: "Primero se recorre y se marca. Todo lo demás sigue las marcas." },
      { id: "o3", q: "Esta guía y el plano no concuerdan. ¿Qué gana?", choices: ["La guía", "El plano — sígalo y pregunte al foreman", "Lo que sea más rápido", "La última casa que hizo"], answer: 1, explain: "El plano siempre gana. Si la guía y el plano no concuerdan, siga el plano y pregunte." },
      { id: "o4", q: "La hoja de leyenda y notas (a menudo E-0) es donde usted encuentra:", choices: ["Los tamaños de breaker de cada circuito", "Lo que significa cada símbolo en ese trabajo — léala primero", "Las fechas de inspección", "Los precios de la lista de materiales"], answer: 1, explain: "La leyenda define cada símbolo usado en ese trabajo. Léala antes del plano de planta." },
      { id: "o5", q: "El panel schedule (a menudo E-2) le dice:", choices: ["Dónde va cada caja en la pared", "Los colores de pintura", "Cada breaker: qué alimenta, el tamaño del cable y el tamaño del breaker", "Qué camión cargar"], answer: 2, explain: "El schedule, el cálculo de carga y las hojas de circuitos completan el cuadro que empieza el plano de planta." },
      { id: "o6", q: "Una etiqueta junto a un dispositivo en el plano es:", choices: ["Su código de precio", "Su número de circuito — debe coincidir con el panel schedule", "El orden para instalarlo", "El tamaño de la caja"], answer: 1, explain: "Las etiquetas son números de circuito. Si una etiqueta y el schedule no concuerdan, deténgase y pregunte." },
      { id: "o7", q: "¿Cuál de estas sí puede hacer un ayudante nuevo?", choices: ["Trabajar en el panel o el medidor, o cerca de ellos", "Hacer una corrida de 240V solo", "Mover una caja fuera del plano para ahorrar cable", "Perforar los hoyos exactamente donde están marcados"], answer: 3, explain: "Prepare el material, ponga las cajas según las marcas, perfore donde está marcado, tire el cable, engrape, ponga las placas de clavos, etiquete los extremos. El trabajo en el panel, el trabajo energizado y los cambios al plano esperan." },
      { id: "o8", q: "La casa y el dibujo no coinciden. Usted debe:", choices: ["Mover la caja y anotarlo después", "Detenerse, avisar al foreman, marcar el punto y pasar a otro circuito", "Saltarse esa caja por completo", "Redirigir el home run a otro circuito para ahorrar cable"], answer: 1, explain: "Nunca improvise ante una diferencia. Deténgase, avise, marque, siga con otra cosa." },
      { id: "o9", q: "El último paso antes de pedir la inspección es:", choices: ["Cargar el camión", "Barrer solo la entrada", "Recorrer la lista de verificación con el foreman y tomar fotos en la app de la cuadrilla", "Quitar la tarjeta del permiso"], answer: 2, explain: "Paso 13 del orden: recorra la lista, fotografíe el trabajo y luego pida la inspección." },
      { id: "o10", q: "Usted debe trabajar solo desde:", choices: ["El primer juego de planos que le entregaron", "Una foto de un plano en el teléfono de alguien", "La revisión más reciente del plano", "La memoria de la última casa"], answer: 2, explain: "Las revisiones viejas construyen casas equivocadas. Confirme que tiene el juego más reciente." },
      { id: "o11", q: "Un constructor le hace una pregunta en la obra. Usted debe:", choices: ["Responderla y cambiar el trabajo según lo que dijo", "Pasarla por la oficina — las preguntas del constructor nunca van de usted al constructor", "Ignorar al constructor por completo", "Darle al constructor el número personal del foreman"], answer: 1, explain: "Las preguntas del constructor van por la oficina. Su trabajo es el trabajo que tiene enfrente." },
    ],
  },
  {
    id: "roughin-2",
    number: 6,
    title: "Rough-in 2 — Cajas y alturas",
    recap: "La caja correcta a la altura correcta, puesta para la pared terminada. Los receptáculos de pared van a 18 in hasta la parte inferior de la caja (S-04), los interruptores a 48 in al centro (S-05), y las encimeras son según el plano o el foreman. Cajas clasificadas para ventilador en los ventiladores, cajas de clavar de 1 gang en los humos, y nunca fuerce una caja llena (NEC 314.16).",
    topicId: "roughin-2",
    quiz: [
      { id: "h1", q: "Las alturas se miden de dos maneras en los trabajos de Sharma:", choices: ["Todo al centro", "Los receptáculos hasta la PARTE INFERIOR de la caja, los interruptores al CENTRO", "Los receptáculos hasta arriba, los interruptores hasta abajo", "Todo desde el techo hacia abajo"], answer: 1, explain: "Inferior para receptáculos, centro para interruptores. Confundirlos es un error clásico." },
      { id: "h2", q: "Cuando el plano no dice nada, los receptáculos de pared van (S-04):", choices: ["12 pulgadas al centro", "18 pulgadas hasta la parte inferior de la caja", "24 pulgadas al centro", "Lo que se vea bien"], answer: 1, explain: "S-04: 18 in hasta la parte inferior de la caja cuando el plano no indica una altura. Cuando el plano indica una, gana el plano." },
      { id: "h3", q: "Cuando el plano no dice nada, los interruptores van (S-05):", choices: ["42 pulgadas al centro", "48 pulgadas al centro de la caja", "52 pulgadas al centro", "Igual que los receptáculos"], answer: 1, explain: "S-05: 48 in al centro. Si el plano muestra otra altura, gana el plano." },
      { id: "h4", q: "La altura de los receptáculos de encimera es:", choices: ["8 pulgadas sobre la encimera, siempre", "18 pulgadas hasta la parte inferior de la caja", "Según el plano o el foreman — no hay un número por defecto", "La misma que un interruptor"], answer: 2, explain: "Las encimeras no tienen un número estándar. No invente uno." },
      { id: "h5", q: "La altura estándar de Sharma para los receptáculos del garaje es:", choices: ["18 in hasta la parte inferior", "24 in sobre el piso", "48 in al centro", "Cualquier altura bajo el techo"], answer: 2, explain: "Los receptáculos del garaje van a 48 in al centro en los trabajos de Sharma (el Código permite hasta 5½ ft — 210.52(G)(1))." },
      { id: "h6", q: "El estándar de Sharma para los receptáculos exteriores es:", choices: ["48 in al centro", "24 in sobre el nivel del suelo", "12 in sobre el nivel del suelo", "Al ras de la losa"], answer: 1, explain: "24 in sobre el nivel del suelo (el Código permite hasta 6½ ft — 210.52(E)(1))." },
      { id: "h7", q: "En la cara interior de una pared de bloque, la caja es:", choices: ["Una caja de clavar", "Una caja de corte (cut-in)", "Una caja de bracket — una de 2 gang ahí es un bracket de 2 gang", "Una caja redonda de ventilador"], answer: 2, explain: "Las cajas de corte van en las paredes exteriores y en el garaje en las casas de bloque; las de bracket van en las caras interiores de bloque; las de clavar van en la estructura de madera." },
      { id: "h8", q: "Un ventilador de techo debe montarse en:", choices: ["Cualquier caja de techo de plástico", "Una caja clasificada para soportar ventiladores de techo", "Un anillo de yeso solo", "Una caja de clavar de 1 gang"], answer: 1, explain: "Una caja normal de techo no basta para un ventilador." },
      { id: "h9", q: "Una alarma de humo o de CO lleva:", choices: ["Una caja redonda clasificada para ventilador", "Una caja cuadrada de 4 pulgadas", "Una caja de clavar de 1 gang — no una caja redonda", "Ninguna caja hasta el trim"], answer: 2, explain: "El humo y el CO llevan una caja de clavar de 1 gang." },
      { id: "h10", q: "La capacidad de la caja (box fill, NEC 314.16) significa:", choices: ["Llene la caja hasta donde quepa", "Cada conductor, dispositivo y abrazadera ocupa espacio — si se ve llena, use una caja más grande o pregunte", "Solo cuentan los cables, los dispositivos son gratis", "Una caja llena está bien si la tapa cierra"], answer: 1, explain: "Una caja repleta es una falla y un riesgo. Nunca fuerce un dispositivo en una caja llena." },
      { id: "h11", q: "En cada caja usted deja:", choices: ["2 in de cable libre y nada del forro dentro de la caja", "Al menos 6 in de conductor libre, 3 in fuera de la cara de la caja, y el forro al menos ¼ in dentro de la caja", "Un rollo de cable de sobra en la pared", "Exactamente el cable que necesita el dispositivo, nada extra"], answer: 1, explain: "El 300.14 fija la regla de 6 in / 3 in; el 314.17 pide el forro ¼ in dentro de la caja. Y las cajas siempre se quedan accesibles (314.29) — nunca entierre una unión." },
    ],
  },
  {
    id: "roughin-3",
    number: 7,
    title: "Rough-in 3 — Perforación, grapas y protección",
    recap: "Perfore según el trazado de su líder y engrape dentro de 12 in de la caja (8 in en una caja de 1 gang sin abrazadera) y cada 4½ ft. Combine la grapa con el cable: pequeña para un 14/2 a 12/3, grande o ancha para un 10/2 a 8/2, un apilador clasificado para los manojos. Los amarres (zip ties) apoyan los manojos — Sharma guarda 2 bolsas por casa —, las placas de clavos protegen todo lo que esté a menos de 1¼ in, y la espuma sella los hoyos que usted hace.",
    topicId: "roughin-3",
    quiz: [
      { id: "d1", q: "El cable NM en la mayoría de las cajas debe asegurarse dentro de:", choices: ["3 pies", "12 pulgadas de la caja", "6 pies", "Solo a mitad del tramo"], answer: 1, explain: "NEC 334.30: dentro de 12 in de la caja, y con apoyo al menos cada 4½ ft a lo largo de la corrida." },
      { id: "d2", q: "En una caja de plástico de 1 gang sin abrazadera para cable, asegure el cable dentro de:", choices: ["12 pulgadas", "18 pulgadas", "8 pulgadas", "No necesita asegurarse"], answer: 2, explain: "La excepción del 314.17(C): 8 in cuando la caja no tiene abrazadera." },
      { id: "d3", q: "A lo largo de la corrida, el NM debe tener apoyo al menos cada:", choices: ["10 pies", "4½ pies", "8 pies", "Solo en los extremos"], answer: 1, explain: "Otra vez el 334.30: grapas dentro de 12 in de las cajas y al menos cada 4½ ft entre ellas." },
      { id: "d4", q: "Una grapa pequeña de un solo cable es del tamaño para:", choices: ["Un 10/2, 10/3 u 8/2", "Dos cables 12/2 apilados", "Un 14/2, 12/2, 14/3 o 12/3", "Cualquier cable si la pone con cuidado"], answer: 2, explain: "Grapa pequeña = un cable pequeño. Gana la clasificación impresa en la caja de las grapas." },
      { id: "d5", q: "Una grapa grande o ancha es del tamaño para:", choices: ["Un 14/2", "Un 10/2, 10/3 u 8/2", "Tres cables 12/2", "Solo cable de bajo voltaje"], answer: 1, explain: "Cable más grande, grapa más grande — un cable por grapa a menos que la grapa esté clasificada para más." },
      { id: "d6", q: "Varios home runs bajan por un mismo montante. La manera correcta es:", choices: ["Duplicarlos bajo una grapa sencilla", "Usar un apilador de cables clasificado — nunca duplique una grapa sencilla", "Engrapar un cable sí y otro no y dejar colgar el resto", "Amarrarlos al montante con zip ties cada pie"], answer: 1, explain: "Los manojos en un montante llevan un apilador clasificado. Una grapa sencilla está clasificada para lo que dice su caja — normalmente un cable." },
      { id: "d7", q: "En los rough-ins de Sharma, los amarres (zip ties) se guardan:", choices: ["Una bolsa por cuadrilla, compartida todo el año", "2 bolsas por casa", "Solo cuando el inspector lo pide", "Nunca — los amarres están prohibidos"], answer: 1, explain: "Práctica de la compañía: 2 bolsas de zip ties por casa en un rough-in. Los amarres con montaje de tornillo anclan manojos en el ático, en el área del panel y en bajo voltaje." },
      { id: "d8", q: "Colores de los amarres (zip ties):", choices: ["Rojo es interior, azul es exterior", "Negro es exterior / UV, blanco es interior", "No hay colores — todos son transparentes", "Los verdes son solo para la tierra"], answer: 1, explain: "Los amarres negros tienen clasificación UV para exterior. Los blancos son para interior. Apriete firme, nunca aplaste el forro, recorte la cola al ras." },
      { id: "d9", q: "Un amarre (zip tie) en un manojo de cables es:", choices: ["Un reemplazo de las grapas requeridas cerca de las cajas", "Un apoyo — nunca reemplaza las grapas y el apoyo que exige el Código", "Más fuerte que una grapa, así que use amarres en todo", "Solo para sostener etiquetas"], answer: 1, explain: "Un amarre es un apoyo, no un atajo para no engrapar. Las reglas de 12 in / 4½ ft siguen aplicando." },
      { id: "d10", q: "Se requiere una placa de clavos de acero cuando el borde de un hoyo o muesca está a menos de:", choices: ["3 pulgadas de la cara de la estructura", "1¼ pulgada de la cara de la estructura", "6 pulgadas de la placa de asiento", "Cada vez que perfora un montante"], answer: 1, explain: "NEC 300.4(A): las placas son de acero calibre 16, de al menos 1/16 in de grosor. Los montantes perforados al centro no necesitan placa." },
      { id: "d11", q: "Una cercha estorba en el hoyo que usted marcó. Usted debe:", choices: ["Hacerle una muesca apenas para el cable", "Perforarla en el pico, donde es más fuerte", "Detenerse y avisar al foreman — nunca corte, haga muescas ni perfore una cercha por su cuenta", "Mover la caja en su lugar"], answer: 2, explain: "Nunca altere una cercha, una viga o un bloque más allá del punto marcado. Deténgase y avise al foreman." },
      { id: "d12", q: "La espuma y el sellado en un rough-in significan:", choices: ["La espuma es solo para los plomeros", "Selle las penetraciones y los hoyos de las placas superiores que usted hace donde se requiere — el recorrido previo a la inspección verifica que los hoyos estén espumados o con fire-stop", "Llene cada bahía de montante con espuma", "La espuma reemplaza las placas de clavos"], answer: 1, explain: "Selle las penetraciones exteriores, ponga manga y selle donde el cable sale de la casa, y ponga fire-stop donde se requiere. La espuma y el sellado están en la lista de fotos por una razón." },
    ],
  },
  {
    id: "roughin-4",
    number: 8,
    title: "Rough-in 4 — Cable, CCA y home runs",
    recap: "El cobre 14 AWG va en 15A y el 12 AWG en 20A. El CCA — el forro dice CU-CLAD AL — va un tamaño más grande (S-10): 12 AWG en 15A, 10 AWG en 20A, solo en terminales de tornillo. El líder decide qué cable lleva un trabajo. Los home runs corren en diagonal por el ático y se etiquetan en el panel antes de entrar al gabinete.",
    topicId: "roughin-4",
    quiz: [
      { id: "c1", q: "El cobre 14 AWG se protege a:", choices: ["20 amperios", "15 amperios", "30 amperios", "Cualquier breaker que quepa"], answer: 1, explain: "El 14 AWG de cobre va con un breaker de 15A (NEC 240.4(D)). Nunca lo ponga en un 20A." },
      { id: "c2", q: "El cobre 12 AWG se protege a:", choices: ["15 amperios", "20 amperios", "30 amperios", "40 amperios"], answer: 1, explain: "El 12 AWG de cobre es el cable de 20A: aparatos pequeños de cocina, lavandería, baño, garaje, exterior." },
      { id: "c3", q: "En un circuito de 15A cableado en CCA, el cable es:", choices: ["14 AWG CCA", "12 AWG CCA — un tamaño más grande que el cobre", "10 AWG CCA", "El CCA no se puede usar en 15A"], answer: 1, explain: "S-10: el CCA se dimensiona un AWG más grande — 12 AWG en 15A." },
      { id: "c4", q: "En un circuito de 20A cableado en CCA, el cable es:", choices: ["12 AWG CCA", "14 AWG CCA", "10 AWG CCA — un tamaño más grande que el cobre", "8 AWG CCA"], answer: 2, explain: "S-10 otra vez: 10 AWG CCA en 20A." },
      { id: "c5", q: "El CCA se dimensiona un AWG más grande porque:", choices: ["El forro es más grueso", "La Tabla 310.16 clasifica el CCA en la columna de aluminio", "Los inspectores prefieren cable más grande", "El CCA es más barato en tamaños grandes"], answer: 1, explain: "La ampacidad del CCA viene de la columna de aluminio de la Tabla 310.16, así que el mismo breaker necesita el tamaño siguiente." },
      { id: "c6", q: "Al terminar el CCA:", choices: ["Use los hoyos de presión — agarran mejor", "Use los terminales de tornillo, nunca los hoyos de presión; las tuercas y los empalmes deben estar marcados AL-CU", "Conéctelo por detrás (backstab) como el cobre", "Solo los dispositivos CO/ALR pueden tocarlo en 15/20A"], answer: 1, explain: "CCA: solo terminales de tornillo, nunca por presión. Los terminales de tornillo normales de dispositivos de 15/20A están bien con CCA — el CO/ALR es solo para aluminio puro." },
      { id: "c7", q: "La impresión del forro «12/2 w/ground» significa:", choices: ["Doce cables, dos tierras", "Dos conductores aislados de 12 AWG (negro, blanco) más una tierra desnuda", "Un cable de 12 pies con 2 receptáculos", "12 AWG con clasificación de 2 horas"], answer: 1, explain: "Tamaño, cantidad de conductores aislados, más la tierra desnuda. Lea el forro antes de tirar." },
      { id: "c8", q: "En el ático, los home runs y las corridas de 240V deben:", choices: ["Vagar de cercha en cercha para aprovechar el cable sobrante", "Ir en diagonal — una línea limpia del panel a la bajada", "Enrollarse con cuidado junto a la escotilla", "Correr siempre sobre el cordón inferior en un rollo apretado"], answer: 1, explain: "Los home runs van en diagonal. Las demás corridas del ático siguen las cerchas, en paralelo o en perpendicular." },
      { id: "c9", q: "Los home runs se etiquetan:", choices: ["Después de que se va el inspector", "Solo en una libreta", "En el extremo del panel — número de circuito y cuarto, con marcador sobre cinta en el forro — antes de que el cable entre al gabinete", "Solo con las iniciales del ayudante"], answer: 2, explain: "Las etiquetas coinciden exactamente con el panel schedule, p. ej. «12 – Counter de cocina». Cuéntelas contra el schedule antes de darlo por terminado." },
      { id: "c10", q: "En el panel, los conectores llevan:", choices: ["Dos cables cada uno si son pequeños", "Un cable por conector — nunca meta dos a la fuerza bajo uno", "Todos los que quepan", "Solo home runs, nunca corridas de 240V"], answer: 1, explain: "Un cable por conector. Dos bajo uno es un error clásico de inspección." },
      { id: "c11", q: "El rollo en el camión no coincide con el cable que pidió el líder. Usted debe:", choices: ["Tirarlo de todos modos — cable es cable", "Cambiar cobre y CCA libremente, son intercambiables", "Detenerse y preguntar — el líder decide qué cable lleva un trabajo, y usted nunca cambia por su cuenta", "Esconder la impresión del forro para que nadie lo note"], answer: 2, explain: "Nunca sustituya el cable. Si el rollo no coincide con el schedule o con lo que pidió el líder, deténgase y pregunte." },
    ],
  },
  {
    id: "roughin-5",
    number: 9,
    title: "Rough-in 5 — Panel, acometida y tierra",
    recap: "Enmarque la pared del panel con refuerzo (backing) para que el gabinete quede sólido, y mantenga libre el espacio de trabajo de 30 in × 36 in × 6½ ft. El equipo nuevo es Siemens — el meter-main puesto por TUG es el equipo de acometida permanente final. La tierra son dos varillas, un GEC #4 y un puente de enlace (bonding bridge) — un Ufer solo si el plano o la zapata lo tiene — más un SPD en la acometida.",
    topicId: "roughin-5",
    quiz: [
      { id: "v1", q: "Enmarcar una pared de panel (framing out a panel wall) significa:", choices: ["Colgar el panel con anclas de drywall después", "Poner refuerzo/bloqueo (backing/blocking) entre los montantes donde cae el gabinete y el conduit de la acometida, para que los tornillos muerdan madera y el gabinete quede a plomo y sólido", "Dejar la pared abierta y esperar que el trim lo arregle", "Poner el panel donde la pared esté más vacía"], answer: 1, explain: "La ubicación del panel viene del plano. El refuerzo se pone al enmarcar, el meter-main y el panel caen espalda con espalda donde dice el plano, y la zona del espacio de trabajo queda fuera del trazado de los demás oficios." },
      { id: "v2", q: "El espacio de trabajo del panel (NEC 110.26(A)) es:", choices: ["24 in de ancho, 24 in de fondo, 6 ft de alto", "30 in de ancho (o el ancho del panel), 36 in de fondo, 6½ ft de alto — y se mantiene libre", "Lo que quede después del calentador de agua", "Solo se necesita en la inspección final"], answer: 1, explain: "30 × 36 × 6½, y se queda libre — nada enmarcado, entubado ni guardado en él." },
      { id: "v3", q: "El equipo de acometida nuevo estándar en una casa Sharma es:", choices: ["La marca que esté en oferta", "Un meter-main Siemens de 200A (a menudo un MM0202B1200) y un panel Siemens de 200A, según el plano", "Una caja de fusibles si la casa es pequeña", "El panel viejo, reutilizado"], answer: 1, explain: "S-02: todo el equipo nuevo es Siemens. Siga el plano para el gabinete y el panel exactos." },
      { id: "v4", q: "El equipo de medidor puesto por TUG es:", choices: ["Equipo temporal que se cambia después de la inspección", "El equipo de acometida permanente final", "Solo una comodidad de construcción", "Se quita cuando se pone el panel"], answer: 1, explain: "El equipo de medidor puesto por TUG ES el equipo de acometida permanente final — póngalo como si se quedara, porque se queda." },
      { id: "v5", q: "En un panel Square D existente, los breakers son (S-03):", choices: ["Siemens, como todo el equipo nuevo", "Breakers Square D clasificados para ese panel — combine con el panel existente", "Cualquier marca que quepa en la ranura", "Los elige el ayudante"], answer: 1, explain: "S-03: combine con el panel existente. El equipo nuevo es Siemens; los paneles existentes conservan sus breakers clasificados." },
      { id: "v6", q: "Un panel no puede instalarse:", choices: ["En una pared de garaje", "En un baño, un clóset de ropa o sobre escalones", "En un cuarto de lavandería", "En el primer piso"], answer: 1, explain: "NEC 240.24(D), (E) y (F)." },
      { id: "v7", q: "La tierra estándar de Sharma en el rough-in es:", choices: ["Una varilla y el cable que sobre", "Dos varillas de tierra de 5/8 in × 8 ft con abrazaderas acorn, un GEC de cobre desnudo #4 y un puente de enlace intersistema (bonding bridge)", "Solo una tubería de agua", "La varilla corrugada (rebar) de la losa, siempre"], answer: 1, explain: "Dos varillas, abrazaderas acorn, GEC de cobre desnudo #4, puente de enlace — según el plano. Enlace cada electrodo presente (250.50, 250.52)." },
      { id: "v8", q: "Un Ufer (electrodo empotrado en concreto) cuenta:", choices: ["En cada casa, automáticamente", "Solo cuando los planos o la zapata realmente lo tienen — se decide antes del vaciado y no se puede agregar después", "Si pica la losa y encuentra rebar", "En lugar de las varillas de tierra en cada trabajo"], answer: 1, explain: "Sin Ufer en la zapata, no hay Ufer. Nunca lo agregue a la lista por su cuenta." },
      { id: "v9", q: "La protección contra sobretensiones en la acometida es:", choices: ["Un SPD por panel, más uno por subpanel", "Un SPD Tipo 1 o Tipo 2 en la acometida — uno, en el equipo de acometida o inmediatamente junto a él (NEC 230.67)", "Opcional en casas nuevas", "Instalado en el receptáculo más lejano"], answer: 1, explain: "Un SPD en la acometida. Siga el plano para el tipo y la ubicación." },
      { id: "v10", q: "El interruptor de emergencia exterior (emergency disconnect) se etiqueta:", choices: ["«PANEL»", "«EMERGENCY DISCONNECT, SERVICE DISCONNECT» (NEC 230.85)", "Con el nombre del dueño de la casa", "No necesita etiqueta"], answer: 1, explain: "El 230.85 exige la marca. Verifíquela en el recorrido." },
      { id: "v11", q: "El trabajo de un ayudante en el panel es:", choices: ["Quitar el deadfront y conectar un breaker", "Etiquetar los home runs, mantener libre el espacio de trabajo y fotografiar un panel cerrado si se lo piden", "Apretar cualquier terminal flojo que note", "Guardar el cable sobrante dentro del gabinete"], answer: 1, explain: "Los ayudantes no trabajan en un panel energizado ni quitan un deadfront. Nunca toque las barras, los terminales ni los conductores de acometida, y nunca deje un panel abierto y se vaya." },
    ],
  },
  {
    id: "roughin-6",
    number: 10,
    title: "Rough-in 6 — Cuartos, humos y listo para inspección",
    recap: "Dos circuitos de 20A para aparatos pequeños en la cocina, y circuitos de 20A para los receptáculos del baño, la lavandería y el garaje. Los humos van en cada dormitorio, fuera de las áreas de dormir y en cada piso, interconectados con 14/3; el CO va junto a los dormitorios cuando la casa tiene combustible o un garaje adjunto. Mantenga el bajo voltaje a 2 in de la potencia — y luego recorra toda la casa como un inspector y fotografíela en la app de la cuadrilla.",
    topicId: "roughin-6",
    quiz: [
      { id: "k1", q: "¿Cuántos circuitos de 20A para aparatos pequeños de cocina necesita una casa como mínimo?", choices: ["Uno", "Dos", "Cuatro circuitos de área", "Ninguno si la nevera es de gas"], answer: 1, explain: "Al menos dos circuitos de 20A para aparatos pequeños (NEC 210.11(C)(1)), con cobre 12 AWG." },
      { id: "k2", q: "En los trabajos de Sharma, la nevera de la cocina:", choices: ["Siempre lleva su propio circuito dedicado", "Va en uno de los circuitos de 20A de aparatos pequeños a menos que el plano diga otra cosa", "Se cablea con 14 AWG en 15A", "Comparte el circuito del receptáculo exterior"], answer: 1, explain: "La nevera comparte un circuito de aparatos pequeños. Un circuito individual para la nevera se permite solo si el plano lo dice (210.52(B)(1) Excepción No. 2)." },
      { id: "k3", q: "Un circuito de aparatos pequeños de cocina nunca debe alimentar:", choices: ["El comedor", "Los receptáculos de encimera", "Los receptáculos exteriores (NEC 210.52(B)(2))", "La nevera"], answer: 2, explain: "Los circuitos de aparatos pequeños sirven los receptáculos de cocina, despensa, desayunador y comedor — y ningún otro receptáculo." },
      { id: "k4", q: "Los receptáculos del baño llevan:", choices: ["Un circuito de área de 15A", "Un circuito de 20A (210.11(C)(3)), con un receptáculo dentro de 3 ft del borde exterior de cada lavabo (210.52(D))", "El circuito de la lavandería", "Cualquier circuito sobrante"], answer: 1, explain: "20A, cobre 12 AWG. Ningún otro receptáculo en él — excepto otro equipo en el mismo baño cuando el circuito alimenta un solo baño." },
      { id: "k5", q: "Un home run de 15A debe:", choices: ["Llegar siempre a la caja del tocador del baño", "Llegar a la primera caja fuera del baño, nunca a una caja de baño", "Empalmarse al circuito de baño de 20A", "Saltarse por completo el pasillo del baño"], answer: 1, explain: "Nunca lleve un home run de 15A a una caja de baño." },
      { id: "k6", q: "El circuito de lavandería es:", choices: ["15A, compartido con el pasillo", "20A, y no debe alimentar ningún otro receptáculo (210.11(C)(2), 210.52(F))", "El mismo circuito que el baño", "Opcional en Florida"], answer: 1, explain: "20A con cobre 12 AWG, solo receptáculos de lavandería." },
      { id: "k7", q: "Los receptáculos del garaje necesitan:", choices: ["Un circuito de alumbrado de 15A", "Un circuito de 20A (210.11(C)(4)) con al menos un receptáculo por espacio de auto (car bay)", "El circuito de aparatos pequeños de la cocina", "Ningún receptáculo si hay un abre-puertas"], answer: 1, explain: "20A, mínimo uno por espacio de auto, ningún otro receptáculo excepto los exteriores de fácil acceso." },
      { id: "k8", q: "Las alarmas de humo se requieren:", choices: ["Solo en la cocina", "En cada dormitorio, fuera de cada área de dormir y en cada piso (FBC R314.3)", "Solo en el primer piso", "Donde el comprador pida"], answer: 1, explain: "Cada dormitorio, fuera de las áreas de dormir, cada piso. Manténgalas al menos a 3 ft de una puerta de baño o de una rejilla de suministro." },
      { id: "k9", q: "Sharma cablea las alarmas de humo:", choices: ["Cada una en su propio circuito de 20A", "Una alimentación de potencia a un solo detector en un circuito de área de 15A AFCI sin interruptor; las demás se encadenan con 14/3 para que si una suena, suenen todas", "Solo con batería, sin interconexión", "En un circuito de alumbrado con interruptor"], answer: 1, explain: "Una alimentación, interconexión con 14/3, circuito de área AFCI sin interruptor. La caja es de clavar de 1 gang." },
      { id: "k10", q: "Se requiere una alarma de CO, dentro de 10 ft de los dormitorios, cuando:", choices: ["Toda casa, sin excepciones", "La casa tiene un aparato que quema combustible o un garaje adjunto", "Solo si el comprador paga extra", "Solo en condominios de muchos pisos"], answer: 1, explain: "F.S. 553.885 y FBC R315: aparatos que queman combustible o un garaje adjunto." },
      { id: "k11", q: "El cable de bajo voltaje debe:", choices: ["Caer en la caja de potencia más cercana para ahorrar tiempo", "Quedarse fuera de las cajas de potencia y al menos a 2 in del cableado de potencia, a menos que se use una barrera clasificada (725.136, 800.133)", "Reemplazar al NM para el alumbrado", "Nunca llevar una placa de clavos"], answer: 1, explain: "Mantenga la separación, y las placas de clavos también aplican donde el cable de bajo voltaje pasa a menos de 1¼ in de la cara del montante." },
      { id: "k12", q: "Antes de que alguien pida la inspección, usted:", choices: ["La pide en cuanto se tira el último cable", "Recorre la lista de verificación en voz alta con el foreman y toma fotos en la app de la cuadrilla — si no puede marcar una línea, la casa no está lista", "Esconde los puntos con problemas y espera que pase", "Quita la tarjeta del permiso para que se mantenga limpia"], answer: 1, explain: "Cajas, grapas, placas, conexiones, circuitos, panel, tierra, espuma — y luego las fotos: permiso, medidor/acometida, tierra, panel etiquetado, cada ubicación de 240V, humo/CO y los puntos con problemas, todo en la app de la cuadrilla." },
    ],
  },
  {
    id: "trim",
    number: 11,
    title: "Conceptos básicos del trim-out",
    recap: "Engancha los cables en el sentido de las agujas del reloj. Latón vivo, plata neutro, verde tierra. Deja un lazo de servicio. Prueba la polaridad. Las fotos oficiales van en la app de la cuadrilla.",
    topicId: "trim",
    quiz: [
      { id: "tr1", q: "Un gancho alrededor de un terminal de tornillo debe ir:", choices: ["En sentido contrario a las agujas del reloj, para que se suelte", "En el sentido de las agujas del reloj, para que al apretar se cierre el gancho", "Recto bajo el tornillo, sin gancho", "Solo alrededor del tornillo de tierra"], answer: 1, explain: "Apretar un gancho en el sentido de las agujas del reloj jala el cable hacia adentro, no hacia afuera." },
      { id: "tr2", q: "Los tornillos de latón, plata y verde son para:", choices: ["Neutro, vivo, tierra", "Vivo, neutro, tierra", "Tierra, vivo, neutro", "Solo travelers"], answer: 1, explain: "Latón es vivo, plata es neutro, verde es tierra." },
      { id: "tr3", q: "Un lazo de servicio es:", choices: ["Un lazo de cable sobrante en el ático", "Cable extra en la caja para que el dispositivo pueda salir después", "Una etiqueta de bloqueo", "Un botón de prueba GFCI"], answer: 1, explain: "Deja suficiente holgura en la caja para servicio futuro." },
      { id: "tr4", q: "Las conexiones de presión («stab») en un dispositivo son:", choices: ["Siempre preferidas", "Están bien solo en circuitos de 20A", "Solo están bien si el dispositivo está clasificado para ellas — prefiere tornillos o abrazaderas clasificadas", "Requeridas por el Código"], answer: 2, explain: "No uses las de presión a menos que el dispositivo esté clasificado para eso." },
      { id: "tr5", q: "Después de que los dispositivos están puestos, debes:", choices: ["Irte sin probar", "Probar la polaridad y la tierra según indique el foreman", "Pintar las placas", "Poner cada breaker en disparo"], answer: 1, explain: "Prueba el trabajo. Deja la casa limpia." },
      { id: "tr6", q: "El trim-out se hace:", choices: ["Antes del drywall", "Después del drywall y la pintura", "Solo en el panel", "En la oficina de permisos"], answer: 1, explain: "Los dispositivos y las placas se ponen después de que las paredes están terminadas." },
    ],
  },
  {
    id: "gfci",
    number: 12,
    title: "Conceptos de GFCI / AFCI",
    recap: "El GFCI es protección contra choques. El AFCI es protección contra incendios por arcos. El estándar habitual de Sharma son los breakers de doble función. Nunca puentes un disparo.",
    topicId: "gfci",
    quiz: [
      { id: "g1", q: "Un GFCI está hecho para proteger:", choices: ["El transformador de la compañía eléctrica", "A las personas contra choques eléctricos", "Solo el equipo de 240V", "Las cerchas"], answer: 1, explain: "El GFCI vigila la corriente que no regresa por el neutro." },
      { id: "g2", q: "Un AFCI está hecho para proteger contra:", choices: ["Baja presión de agua", "Incendios por arcos peligrosos", "Una batería muerta en una alarma de humo", "Placas demasiado apretadas"], answer: 1, explain: "El AFCI busca arcos que pueden iniciar un incendio." },
      { id: "g3", q: "Si un GFCI o un AFCI se dispara, debes:", choices: ["Puentearlo para que la cuadrilla pueda terminar", "Reiniciarlo repetidamente hasta que se mantenga", "Avisar al foreman y no puentearlo", "Tapear el botón de prueba"], answer: 2, explain: "Un disparo es una advertencia. Nunca lo puentes." },
      { id: "g4", q: "Un breaker de doble función proporciona:", choices: ["Solo AFCI", "Solo GFCI", "AFCI y GFCI a la vez", "Solo protección contra sobretensiones para toda la casa"], answer: 2, explain: "Ambas protecciones en un solo breaker." },
      { id: "g5", q: "En las casas nuevas de Sharma, el estándar habitual es:", choices: ["Receptáculos GFCI en cada receptáculo", "Breakers de doble función, a menos que el plano o el foreman diga otra cosa", "Sin GFCI en las cocinas", "Solo receptáculos AFCI"], answer: 1, explain: "La práctica de la compañía son los breakers de doble función, no una casa llena de receptáculos GFCI, a menos que te digan otra cosa." },
      { id: "g6", q: "La protección GFCI normalmente se requiere en:", choices: ["Solo el ático", "Cocinas, baños, garajes, exteriores y lavandería, entre otras áreas mojadas o húmedas", "Solo los clósets", "Solo el circuito del timbre"], answer: 1, explain: "Sigue el NEC 210.8, el plano y al foreman." },
      { id: "g7", q: "El artículo del Código más citado para GFCI en viviendas es:", choices: ["NEC 110.26", "NEC 210.8", "Solo NEC 680", "NEC 500"], answer: 1, explain: "El 210.8 cubre la protección GFCI de los receptáculos. El 210.12 cubre el AFCI." },
    ],
  },
  {
    id: "panel",
    number: 13,
    title: "Conocimiento del panel",
    recap: "Los ayudantes no quitan un deadfront ni trabajan en un panel energizado. Nunca toques la barra. No dejes un panel abierto y te vayas.",
    topicId: "safety",
    quiz: [
      { id: "p1", q: "Un ayudante debe:", choices: ["Quitar el deadfront para mirar", "Conectar breakers solo si el principal está encendido", "No quitar el deadfront ni trabajar en un panel energizado", "Pararse sobre la caja del panel para alcanzar mejor"], answer: 2, explain: "Mantente fuera del panel a menos que el foreman tenga una tarea segura para ti." },
      { id: "p2", q: "Las barras colectoras, los terminales y los conductores de acometida son:", choices: ["Seguros de tocar si estás descalzo", "Prohibidos — nunca los toques", "Está bien apoyar herramientas en ellos", "Pintados, así que están aislados"], answer: 1, explain: "Esas partes pueden tener corriente y pueden matar." },
      { id: "p3", q: "Si un panel está abierto, debes:", choices: ["Dejarlo abierto e irte a almorzar", "Poner tu bebida sobre la caja", "No dejarlo abierto y marcharte", "Guardar cable sobrante dentro de él"], answer: 2, explain: "No dejes un panel abierto. No pongas bebidas ni herramientas sobre él." },
      { id: "p4", q: "Si no estás seguro de que una tarea del panel es para ti:", choices: ["Probar un terminal y ver", "Detenerte y preguntar al foreman", "Ver un video a mitad del trabajo y luego intentar", "Hacer que otro ayudante observe"], answer: 1, explain: "Detente y pregunta." },
      { id: "p5", q: "¿Cuál de estas es una tarea razonable para un ayudante?", choices: ["Fotografiar un panel cerrado si te lo piden, o traer herramientas", "Quitar el deadfront", "Apretar los terminales principales", "Tocar la barra con un tick tracer sostenido con ambas manos"], answer: 0, explain: "Fotos de un panel cerrado, cargar materiales y mantenerse atrás son apropiados. El trabajo en un panel vivo no lo es." },
    ],
  },
  {
    id: "jobsite",
    number: 14,
    title: "Sitio de trabajo y fotos",
    recap: "Sé respetuoso, limpia y avisa al foreman si algo se daña. Cada fase lleva fotos. Las fotos oficiales van por la app de la cuadrilla para que tengan marca de agua.",
    topicId: "trim",
    quiz: [
      { id: "j1", q: "Las fotos oficiales del trabajo deben tomarse:", choices: ["En una app de chat personal sin marca de agua", "En la app de la cuadrilla, para que lleven la marca de agua de la compañía", "Solo al final de todo el trabajo", "Nunca, por privacidad"], answer: 1, explain: "La app de la cuadrilla pone marca de agua a las fotos con la compañía, las licencias, la fecha y la hora, y la dirección." },
      { id: "j2", q: "¿Con qué frecuencia debe la cuadrilla fotografiar el trabajo?", choices: ["Nunca, a menos que haya una queja", "Solo si el constructor lo pide", "Cada fase — rough-in, inspecciones, trim y final", "Una vez al año"], answer: 2, explain: "Cada fase lleva fotos." },
      { id: "j3", q: "La marca de agua en las fotos de la app de la cuadrilla incluye:", choices: ["Precios y el número de Seguro Social del ayudante", "Nombre de la compañía, números de licencia, fecha y hora (del Este) y la dirección", "El número de teléfono del dueño de la casa", "Una foto de archivo de una casa"], answer: 1, explain: "Compañía, licencias, hora y dirección — sin precios." },
      { id: "j4", q: "Si dañas una encimera, un piso o el trabajo de otra persona:", choices: ["Esconderlo y esperar que nadie lo note", "Avisar al foreman de inmediato", "Culpar al pintor", "Publicarlo en un chat de grupo y seguir"], answer: 1, explain: "Avisa al foreman enseguida." },
      { id: "j5", q: "Los recortes de cable y los tornillos deben:", choices: ["Dejarse para el siguiente oficio", "Limpiarse — los recortes de cobre van donde indique el foreman", "Barrerse dentro de una cavidad de la pared", "Apilarse sobre el panel"], answer: 1, explain: "Deja la casa limpia. Guarda el cobre como indique el foreman." },
      { id: "j6", q: "Las fotos personales sin marca de agua del trabajo son:", choices: ["El registro oficial", "Está bien enviarlas al constructor como registro del trabajo", "No son el registro oficial del trabajo — usa la app de la cuadrilla", "Requeridas por el inspector"], answer: 2, explain: "El registro oficial son las fotos con marca de agua de la app de la cuadrilla." },
    ],
  },
  {
    id: "roughin-rooms",
    number: 15,
    title: "Rough-in residencial",
    recap: "Rough-in cuarto por cuarto: reglas de cocina de aparatos pequeños, cajas de 240V, humo y CO, recorrido por el ático, etiquetas del panel y receptáculos de servicio de HVAC.",
    topicId: "roughin",
    quiz: [
      { id: "rr1", q: "¿Cuántos circuitos de cocina de 20A para aparatos pequeños necesita una casa como mínimo?", choices: ["Uno", "Dos", "Cuatro circuitos de área", "Ninguno si la nevera es de gas"], answer: 1, explain: "Al menos dos circuitos de 20A para aparatos pequeños (NEC 210.11(C)(1)), con cobre 12 AWG." },
      { id: "rr2", q: "¿Puede un circuito de cocina de aparatos pequeños alimentar un receptáculo exterior?", choices: ["Sí, es conveniente", "Sí, si es GFCI", "No (NEC 210.52(B)(2))", "Solo en la puerta trasera"], answer: 2, explain: "Los circuitos de aparatos pequeños no deben alimentar receptáculos exteriores." },
      { id: "rr3", q: "¿Qué cargas de 240V llevan caja de receptáculo en los trabajos de Sharma?", choices: ["Calentador de agua, condensador y manejadora de aire", "La secadora, y la estufa cuando el plano usa un receptáculo (a veces de montaje superficial)", "Cada aparato de 240V", "Solo la manejadora de aire"], answer: 1, explain: "El calentador de agua, el AC y la manejadora de aire se cablean directo o se conectan en una desconexión." },
      { id: "rr4", q: "Se requiere una alarma de CO, dentro de 10 ft de las recámaras, cuando:", choices: ["Cada casa, sin excepciones", "La casa tiene un aparato que quema combustible o un garaje adjunto", "Solo si el comprador paga extra", "Solo en condominios de gran altura"], answer: 1, explain: "F.S. 553.885 y FBC R315: aparatos que queman combustible o un garaje adjunto." },
      { id: "rr5", q: "¿Cómo interconecta Sharma normalmente las alarmas de humo?", choices: ["Cada alarma en su propio circuito de 20A", "Una alimentación de energía a un solo detector en un circuito de área AFCI de 15A sin interruptor; las demás se encadenan en 14/3", "Solo batería, sin interconexión", "Solo inalámbrico, sin caja"], answer: 1, explain: "Una alimentación, interconexión en 14/3, circuito de área AFCI sin interruptor." },
      { id: "rr6", q: "En el ático, los home runs y las corridas de 240V deben:", choices: ["Serpentear de cercha en cercha para usar el cable sobrante", "Ir en diagonal, una sola línea limpia desde el panel hasta la bajada", "Correr siempre en la cuerda inferior en un rollo apretado", "Engraparse al drywall después de que esté puesto"], answer: 1, explain: "Los home runs y el 240V van en diagonal. Las demás corridas del ático siguen las cerchas." },
      { id: "rr7", q: "Un receptáculo de servicio de HVAC debe estar:", choices: ["En la calle", "Dentro de 25 ft de la unidad, en el mismo nivel (NEC 210.63)", "Dentro de la desconexión del condensador", "Omitido si la unidad tiene un látigo"], answer: 1, explain: "Receptáculo de 125V dentro de 25 ft, en el mismo nivel. Las unidades del ático también necesitan una luz con interruptor en la entrada." },
      { id: "rr8", q: "Los home runs deben etiquetarse:", choices: ["Después de que se vaya el inspector", "Solo en una libreta", "En el panel, con el número de circuito y el cuarto, antes de que el cable entre a la caja", "Solo con el primer nombre del ayudante"], answer: 2, explain: "Etiqueta para que coincida con el horario del panel, en el forro, antes de que el cable entre a la caja. Un cable por conector." },
      { id: "rr9", q: "Un panel no puede instalarse:", choices: ["En una pared del garaje", "En un baño, un clóset de ropa o sobre escalones", "En un cuarto de lavandería", "En el primer piso"], answer: 1, explain: "NEC 240.24(D), (E) y (F)." },
      { id: "rr10", q: "El cable de bajo voltaje debe:", choices: ["Meterse en la caja de potencia más cercana para ahorrar tiempo", "Mantenerse fuera de las cajas de potencia y al menos 2 in de los cables de potencia, a menos que se use una barrera clasificada", "Reemplazar el NM para la iluminación", "Nunca llevar una placa de clavos"], answer: 1, explain: "Mantén 2 pulgadas de separación (725.136, 800.133). Las placas de clavos también aplican." },
      { id: "rr11", q: "Una alimentación de cocina a una isla o bajo losa debe ser:", choices: ["NM-B normal, si la corrida es corta", "UF, o THWN-2 en conduit — nunca NM", "14/2 en un breaker de 20A", "Cualquier 12/3 sobrante"], answer: 1, explain: "Nunca NM en conduit subterráneo o bajo losa (300.9, 334.12(B)(4))." },
      { id: "rr12", q: "El breaker del condensador / AC debe ser:", choices: ["Un breaker GFCI, siempre", "Un estándar de 2 polos dimensionado al MOCP de la placa de datos — nunca GFCI", "Un 15A de un polo", "Cualquier 20A sobrante"], answer: 1, explain: "Los condensadores llevan un estándar de 2 polos hasta el MOCP, sin GFCI. El tamaño sale de la placa de datos, no de una adivinanza." },
      { id: "rr13", q: "Dentro de 6 ft de un scuttle que no tiene escaleras permanentes, ¿cómo debes correr el NM?", choices: ["Suelto sobre las partes superiores de las vigas, con tiras protectoras", "Por los lados de las vigas o la estructura, o por hoyos perforados — nunca suelto sobre las partes superiores", "Dejar una zona sin cables de 6 ft y mover los dispositivos", "Solo sobre las vigas si están marcadas"], answer: 1, explain: "NEC 320.23(A) y (B) vía 334.23: corre por los lados o por hoyos perforados. No uses tiras protectoras como método, no crees una zona sin cables y no muevas dispositivos." },
      { id: "rr14", q: "Una isla con 20 sq ft de encimera necesita al menos cuántos receptáculos bajo el NEC 2020 210.52(C)(2)?", choices: ["Uno, porque es más grande que 24 in por 12 in", "Dos — uno por los primeros 9 sq ft, y uno más por los 11 sq ft restantes (una fracción de 18 sq ft)", "Tres, uno por cada 6 sq ft", "Ninguno si las paredes ya tienen receptáculos"], answer: 1, explain: "Al menos un receptáculo por los primeros 9 sq ft o fracción, y uno más por cada 18 sq ft adicionales o fracción. 20 sq ft son 9 más 11, y 11 es una fracción de 18, así que son dos receptáculos." },
    ],
  },
];

/* --- Funciones de ayuda (usadas por app.js) --- */

export function publicModules() {
  return MODULES.map((m) => ({
    id: m.id,
    number: m.number,
    title: m.title,
    recap: m.recap,
    quiz: m.quiz.map((q) => ({ id: q.id, q: q.q, choices: q.choices.slice() })),
  }));
}

export function gradeQuiz(moduleId, answers) {
  const m = MODULES.find((x) => x.id === moduleId);
  if (!m) throw new Error("Módulo desconocido.");
  const list = Array.isArray(answers) ? answers : [];
  let correct = 0;
  const detail = m.quiz.map((q, i) => {
    const chosen = list[i];
    const ok = Number(chosen) === q.answer;
    if (ok) correct++;
    return { id: q.id, chosen: chosen === undefined ? null : Number(chosen), answer: q.answer, correct: ok, explain: q.explain };
  });
  const total = m.quiz.length;
  const pct = Math.round((correct / total) * 100);
  return { moduleId, total, correct, pct, passed: pct >= PASS_PCT, detail };
}

export function moduleById(id) {
  return MODULES.find((m) => m.id === id) || null;
}
