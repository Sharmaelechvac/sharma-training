import { ROUGHIN_PAGES, ROUGHIN_ANSWERS } from "./roughin.es.js";

/* Guía de campo del Rough-In Residencial — Sharma Electric & HVAC.
   Referencia en lenguaje simple para ayudantes en construcción nueva residencial en Florida.
   Contenido en revisión por el electricista maestro de Sharma. */

export const BANNER =
  "Contenido en revisión por el electricista maestro de Sharma; sigue a tu foreman y los planos.";

export const REVIEWED =
  "Revisado por el electricista maestro de Sharma. Sigue a tu foreman y los planos.";

export const LIC = "Sharma Electric & HVAC";

export const TOPICS = [
  {
    id: "wire",
    title: "Tamaños de cable",
    blurb: "14 con 15A, 12 con 20A, colores, y cómo leer el forro.",
    tags: ["wire", "cable", "nm-b", "nmb", "romex", "awg", "gauge", "14", "12", "10", "15a", "20a", "30a", "colors", "black", "white", "red", "neutral", "ground", "14/2", "12/2", "14/3", "12/3"],
    sections: [
      { type: "lead", text: "Lo que dice el forro del cable te dice el tamaño y cuántos cables lleva dentro. El tamaño del breaker tiene que coincidir con el tamaño del cable." },
      { type: "diagram", id: "wire-pair" },
      {
        type: "table",
        caption: "Tamaños de NM-B (Romex) que verás más seguido",
        headers: ["Cable", "Breaker", "Uso típico en nuestras casas"],
        rows: [
          ["14 AWG", "15A", "Luces, ventiladores y receptáculos generales de pared (circuitos de área)"],
          ["12 AWG", "20A", "Receptáculos de cocina para aparatos pequeños, lavandería, baños, garaje, y lavavajillas / triturador / campana"],
          ["10 AWG", "30A", "Algunos calentadores de agua, condensadores o secadoras — sigue el plano"],
          ["8 o 6 AWG", "Según el plano", "Estufas y cargas más grandes — sigue el plano y al foreman"],
        ],
      },
      {
        type: "table",
        caption: "Cómo leer el forro",
        headers: ["Lo impreso", "Significa"],
        rows: [
          ["12/2 w/ground", "Dos cables aislados (negro, blanco) más una tierra desnuda, 12 AWG"],
          ["12/3 w/ground", "Tres cables aislados (negro, rojo, blanco) más una tierra, 12 AWG"],
          ["14/2 o 14/3", "La misma idea, pero 14 AWG — úsalo solo en circuitos de 15A"],
        ],
      },
      { type: "diagram", id: "colors" },
      {
        type: "table",
        caption: "Colores del cable",
        headers: ["Color", "Normalmente"],
        rows: [
          ["Negro, rojo o azul", "Vivo (el conductor sin conexión a tierra, hot)"],
          ["Blanco o gris", "Neutro — no lo uses como vivo a menos que el foreman te haga re-identificarlo"],
          ["Desnudo o verde", "Tierra del equipo — nunca lo uses como neutro"],
        ],
      },
      {
        type: "do",
        items: [
          "Que el breaker coincida con el cable: 14 AWG con 15A, 12 AWG con 20A.",
          "Lee el forro antes de tirar o conectar un cable.",
          "Pregunta al foreman si un tamaño no está en el plano o se ve mal.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca pongas 14 AWG en un breaker de 20A.",
          "Nunca uses la tierra desnuda o verde como neutro.",
          "Nunca adivines el tamaño de un alimentador o de un aparato — revisa el plano.",
        ],
      },
      { type: "note", text: "El emparejamiento 15A / 14 AWG y 20A / 12 AWG viene de la regla de conductores pequeños del NEC 240.4(D). En los trabajos de Sharma, los circuitos de área de 15A llevan juntos las luces, los ventiladores y los receptáculos generales de un área. El 20A se usa donde el Código lo exige." },
    ],
  },
  {
    id: "heights",
    title: "Alturas de cajas",
    blurb: "Los receptáculos de pared van a 18 pulgadas hasta la parte inferior de la caja cuando los planos no dicen. Los interruptores van a 48 pulgadas al centro. Las encimeras siguen el plano.",
    tags: ["height", "heights", "box", "receptacle", "outlet", "switch", "counter", "18", "inches", "center", "kitchen", "device height"],
    sections: [
      { type: "lead", text: "Los receptáculos se miden hasta la PARTE INFERIOR de la caja. Los interruptores se miden hasta el CENTRO. Si los planos muestran una altura, usa los planos. Si no, usa las reglas de abajo y confirma con tu foreman." },
      { type: "diagram", id: "heights" },
      {
        type: "table",
        caption: "Alturas por defecto en los trabajos de Sharma",
        headers: ["Dispositivo", "Altura"],
        rows: [
          ["Receptáculos de pared", "18 pulgadas hasta la parte inferior de la caja, cuando los planos no lo especifican"],
          ["Interruptores", "48 pulgadas al centro (estándar de Sharma)"],
          ["Receptáculos de encimera", "Según el plano o el foreman"],
        ],
      },
      {
        type: "do",
        items: [
          "Usa 18 pulgadas hasta la parte inferior de la caja para los receptáculos normales de pared cuando los planos no dicen nada.",
          "Pon los interruptores a 48 pulgadas al centro, a menos que el plano muestre otra altura.",
          "Mantén una corrida de receptáculos nivelada y uniforme.",
          "Pregunta al foreman si estás midiendo desde el subpiso o desde el piso terminado.",
        ],
      },
      {
        type: "never",
        items: [
          "No inventes un número para la altura de los receptáculos de encimera. Esa es solo según el plano o el foreman.",
          "No mezcles alturas en la misma pared a menos que el plano lo pida.",
        ],
      },
    ],
  },
  {
    id: "gfci",
    title: "Dónde va GFCI / AFCI",
    blurb: "El GFCI protege contra choques eléctricos. El AFCI protege contra incendios por arcos peligrosos. Aprende dónde va cada uno.",
    tags: ["gfci", "afci", "gfi", "gfp", "arc", "fault", "dual-function", "breaker", "kitchen", "bath", "garage", "outdoor", "laundry", "reset", "trip"],
    sections: [
      { type: "lead", text: "Dos protecciones diferentes, a menudo en un solo breaker. Si un breaker se dispara, avisa a tu foreman. No lo puentes." },
      { type: "diagram", id: "gfci-afci" },
      {
        type: "table",
        caption: "Qué hace cada uno",
        headers: ["Dispositivo", "Protege contra", "En palabras simples"],
        rows: [
          ["GFCI", "Fallas a tierra (choque eléctrico)", "La corriente sale por el vivo y no regresa por el neutro — por ejemplo, a través de una persona o del agua."],
          ["AFCI", "Arcos peligrosos (incendio)", "Un cable dañado o aplastado, o una conexión floja, empieza a hacer arco dentro de una pared o un cordón."],
          ["Breaker de doble función", "Ambos", "Un solo breaker en el panel que hace GFCI y AFCI a la vez."],
        ],
      },
      {
        type: "table",
        caption: "Dónde lo verás normalmente",
        headers: ["Protección", "Lugares típicos (sigue el plano y el código vigente)"],
        rows: [
          ["GFCI", "Cocinas, baños, garajes, exteriores, lavandería y otras áreas mojadas o húmedas (NEC 210.8)."],
          ["AFCI", "Muchos de los circuitos de la vivienda en una casa (NEC 210.12)."],
        ],
      },
      {
        type: "do",
        items: [
          "En las casas nuevas de Sharma el estándar son los breakers de doble función AFCI/GFCI, no los receptáculos GFCI, a menos que el plano o el foreman diga otra cosa.",
          "Si un breaker o un GFCI se dispara, detente y avisa al foreman.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca puentes, tapes ni «arregles» un GFCI o AFCI que se dispara.",
          "Nunca reinicies un breaker una y otra vez para seguir trabajando. Algo está mal.",
          "No cambies por tu cuenta a un receptáculo GFCI. En los trabajos de Sharma, la protección GFCI viene del breaker en el panel — si la protección se ve mal, avisa al foreman.",
        ],
      },
    ],
  },
  {
    id: "tools",
    title: "Herramientas",
    blurb: "Herramientas de mano de todos los días, probadores, y cómo usar un medidor sin adivinar.",
    tags: ["tools", "meter", "multimeter", "tester", "pliers", "strippers", "lineman", "voltage", "continuity", "leads", "com"],
    sections: [
      { type: "lead", text: "Usa la herramienta correcta, mantenla en buen estado, y nunca confíes en un probador que no acabas de comprobar." },
      { type: "diagram", id: "meter" },
      {
        type: "table",
        caption: "Herramientas de mano que llevarás",
        headers: ["Herramienta", "Se usa para"],
        rows: [
          ["Pinzas de electricista (lineman's)", "Torcer, cortar y jalar"],
          ["Pinzas de corte diagonal (dikes)", "Cortes limpios en los conductores"],
          ["Pinzas de punta (needle-nose)", "Cajas apretadas y formar ganchos"],
          ["Pelacables", "Quitar el aislamiento sin morder el cobre"],
          ["Destornilladores y desarmadores de tuercas", "Dispositivos, placas y terminales — usa herramientas aisladas cerca de partes vivas"],
          ["Cinta métrica y nivel", "Alturas de cajas y filas de dispositivos rectas"],
          ["Guía pasacables (fish tape)", "Pasar cable por paredes o conduit, según te indiquen"],
        ],
      },
      {
        type: "table",
        caption: "Probadores",
        headers: ["Probador", "Qué es"],
        rows: [
          ["Probador de voltaje sin contacto (tick tracer)", "Solo una primera revisión — no es la última palabra"],
          ["Multímetro", "Mide voltaje, y a menudo continuidad o resistencia"],
          ["Probador de receptáculos", "Revisa la polaridad y la tierra en un receptáculo conectado"],
        ],
      },
      {
        type: "do",
        items: [
          "Comprueba tu probador en una fuente viva conocida, prueba el circuito, y vuelve a comprobar el probador.",
          "Cable negro en COM, cable rojo en V cuando midas voltaje.",
          "Empieza en un rango alto si el medidor no es de rango automático.",
        ],
      },
      {
        type: "never",
        items: [
          "No midas continuidad ni resistencia en un circuito con corriente.",
          "No trates un probador muerto como si fuera un circuito muerto.",
          "Si no sabes cómo tomar una lectura, pregunta. No adivines.",
        ],
      },
    ],
  },
  {
    id: "safety",
    title: "Seguridad",
    blurb: "Bloqueo y etiquetado, EPP, escaleras, probar antes de tocar, el calor, y mantenerte fuera del panel.",
    tags: ["safety", "loto", "lockout", "tagout", "ppe", "glasses", "ladder", "fiberglass", "heat", "attic", "test", "touch", "panel", "deadfront", "shock"],
    sections: [
      { type: "lead", text: "Nada en el trabajo vale un choque eléctrico, una caída o una enfermedad por calor. Si no estás seguro, detente y pregunta al foreman." },
      { type: "diagram", id: "prove" },
      {
        type: "table",
        caption: "Las reglas que te mantienen seguro",
        headers: ["Tema", "Recuerda"],
        rows: [
          ["Bloqueo / etiquetado (LOTO)", "Bloquéalo, etiquétalo y luego pruébalo. Solo la persona que puso el candado puede quitarlo."],
          ["EPP (PPE)", "Lentes de seguridad todo el día. Botas de trabajo, no tenis. Guantes para jalar o para bordes filosos. Casco cuando otros trabajan arriba de ti."],
          ["Escaleras", "Usa fibra de vidrio cerca del trabajo eléctrico, no aluminio. Ángulo de 4 a 1. Tres puntos de contacto. No te pares en la tapa superior."],
          ["Probar antes de tocar", "Comprueba el probador, prueba el circuito, comprueba el probador otra vez. Nunca confíes en una etiqueta ni en que «alguien dijo que está apagado»."],
          ["Calor", "Los áticos de Florida se ponen peligrosos. Toma agua, descansa a la sombra y avisa al foreman a la primera señal de mareo, náusea o confusión."],
          ["El panel", "Los ayudantes no quitan un deadfront ni trabajan en un panel energizado. Mantente atrás cuando esté abierto."],
        ],
      },
      { type: "diagram", id: "panel" },
      {
        type: "do",
        items: [
          "Trata cada circuito como si tuviera corriente hasta que lo hayas probado.",
          "En construcción nueva, nunca asumas que el panel está muerto.",
          "Sostén una lámpara, trae herramientas o fotografía un panel cerrado si te lo piden.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca toques las barras colectoras, los terminales (lugs) ni los conductores de acometida.",
          "Nunca dejes un panel abierto y te vayas.",
          "Nunca trabajes en un panel con las manos mojadas o parado en agua.",
          "Nunca subas una escalera dañada ni te estires de más — mueve la escalera.",
        ],
      },
    ],
  },
  {
    id: "roughin",
    title: "Rough-in",
    blurb: "Engrapado, perforación, placas de clavos, cajas, y qué fotografiar antes del drywall.",
    tags: ["rough", "rough-in", "roughin", "staple", "securing", "support", "drill", "stud", "nail plate", "kick plate", "truss", "box fill", "fan box", "12 inches", "4.5", "8 inches"],
    sections: [
      { type: "lead", text: "El rough-in es después de la estructura y antes del aislamiento y el drywall. Aquí es cuando se ponen las cajas, se tira y se engrapa el cable, y el inspector revisa. Las fotos de ahora evitan una demolición después." },
      { type: "diagram", id: "staple" },
      {
        type: "table",
        caption: "Engrapado y sujeción del cable NM (NEC 334.30)",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["La mayoría de las cajas", "Asegura el cable dentro de las 12 pulgadas de la caja"],
          ["A lo largo de la corrida", "Apoyo al menos cada 4½ pies"],
          ["Caja de plástico sin abrazadera para cable", "Asegura dentro de las 8 pulgadas de la caja"],
          ["Qué tan apretado", "Firme — no tan apretado que la grapa corte el forro"],
        ],
      },
      { type: "diagram", id: "nailplate" },
      {
        type: "table",
        caption: "Perforación y protección",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["Dónde perforar", "Al centro del montante cuando puedas"],
          ["Placas de clavos (kick plates)", "Se requieren cuando el borde de un hoyo o muesca está a menos de 1¼ pulgada de la cara de la estructura (NEC 300.4)"],
          ["Cerchas", "Nunca cortes ni hagas muescas en una cercha. Detente y avisa al foreman."],
        ],
      },
      {
        type: "table",
        caption: "Cajas",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["Que queden accesibles", "Nunca entierres una unión en una pared o techo (NEC 314.29)"],
          ["Ventiladores de techo", "Un ventilador necesita una caja clasificada para ventilador — una caja normal de techo no basta"],
          ["Capacidad de la caja", "Cada cable, dispositivo y abrazadera ocupa espacio (NEC 314.16). Si se ve llena, usa una caja más grande o pregunta."],
        ],
      },
      {
        type: "do",
        items: [
          "Toma fotos claras de las cajas, las corridas y las áreas con problemas antes del drywall. Usa la app de la cuadrilla para que tengan marca de agua.",
          "Usa la grapa del tamaño correcto para el cable. No apiles cables bajo una sola grapa a menos que esa grapa esté clasificada para eso.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca entierres un empalme ni una caja.",
          "Nunca cortes una cercha ni un elemento estructural por tu cuenta.",
          "Nunca fuerces un dispositivo en una caja llena.",
        ],
      },
    ],
  },
  {
    id: "roughin-1",
    title: "Rough-in 1 — Orden del trabajo y el plano",
    blurb: "Trabaje la casa en orden: recórrala con el plano más reciente, marque todo y luego construya. El plano siempre gana.",
    tags: ["orden", "secuencia", "plano", "dibujo", "leyenda", "recorrer la casa", "revisión", "ayudante", "primer día", "inicio"],
    sections: [
      { type: "lead", text: "El rough-in es cómo un dibujo se convierte en una casa cableada: cajas, cable y un panel, instalados después de la estructura y antes del aislamiento y el drywall. Todavía nada está energizado. Trabaje la casa en un solo orden, desde la revisión más reciente del plano — y cuando esta guía y el plano no concuerden, gana el plano y usted pregunta al foreman." },
      { type: "diagram", id: "ri-order" },
      {
        type: "table",
        caption: "Trabaje la casa en este orden",
        headers: ["Paso", "Haga esto"],
        rows: [
          ["1", "Recorra la casa — foreman + plano más reciente. Marque el panel, el medidor y cada caja."],
          ["2", "Ponga los gabinetes del meter-main y del panel."],
          ["3", "Ponga las cajas — el tipo correcto, en el lugar correcto."],
          ["4", "Ponga las cajas de la barra de luz del tocador y de humo / CO."],
          ["5", "Perfore las placas superiores y los montantes según el trazado."],
          ["6", "Tire los home runs y los circuitos según el plano."],
          ["7", "Tire las corridas de 240V: estufa, secadora, calentador de agua, condensador, manejadora de aire."],
          ["8", "Engrape y apoye cada cable. Placas de clavos donde se necesiten."],
          ["9", "Haga las tierras y los empalmes. Doble el cable con cuidado."],
          ["10", "Etiquete cada home run en el panel."],
          ["11", "Tierra y enlace (bonding): varillas, GEC, puente de enlace. Ufer solo si el plano o la zapata lo tiene."],
          ["12", "Tienda la acometida según el plano (a menudo PVC de 2 in, curvas, correas)."],
          ["13", "Recorra la lista de verificación con el foreman, tome fotos en la app de la cuadrilla y pida la inspección."],
        ],
      },
      {
        type: "table",
        caption: "Cómo leer el dibujo",
        headers: ["Hoja", "Qué es"],
        rows: [
          ["Leyenda y notas (a menudo E-0)", "Léala primero — define cada símbolo en ese trabajo."],
          ["Plano de planta (a menudo E-1)", "Cada caja, luz, interruptor y corrida."],
          ["Panel schedule y cálculo de carga (a menudo E-2)", "Cada breaker: qué alimenta, tamaño del cable y tamaño del breaker."],
          ["Hojas de circuitos (a menudo E-3)", "Un circuito a la vez, y su camino de vuelta al panel."],
        ],
      },
      {
        type: "table",
        caption: "Lo que un ayudante nuevo puede hacer — y lo que debe esperar",
        headers: ["Usted puede hacer esto", "No haga esto solo"],
        rows: [
          ["Preparar el material, poner las cajas según las marcas; el foreman las revisa", "Trabajar en el panel o el medidor, o cerca de ellos"],
          ["Perforar los hoyos exactamente donde están marcados", "Tocar cualquier cosa energizada, o un poste de energía temporal"],
          ["Tirar el cable suave desde el rollo — sin torceduras ni dobleces", "Usar una escalera de más de 6 ft, o entrar solo al ático"],
          ["Engrapar el cable, poner las placas de clavos, etiquetar los extremos con claridad", "Cortar un bloque o una cercha, o perforar más allá del punto marcado"],
          ["Barrer sobre la marcha", "Hacer una corrida de 240V, o mover una caja fuera del plano"],
        ],
      },
      { type: "note", text: "Trabaje solo desde la revisión más reciente. Una etiqueta junto a un dispositivo es su número de circuito — debe coincidir con el panel schedule. Si el rollo no coincide con el schedule, deténgase y pregunte. No sustituya." },
      {
        type: "do",
        items: [
          "Trace un circuito en papel, luego recorra ese camino en la casa, antes de tirar el cable.",
          "Trate cada cable como si estuviera vivo hasta que el foreman lo pruebe. Gafas todo el día. Botas, no tenis. Tome agua antes de tener sed.",
          "Las preguntas del constructor van por la oficina — nunca de usted al constructor.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca trabaje en nada energizado.",
          "Nunca mueva, se salte ni agregue una caja por su cuenta. Nunca cambie un tamaño de cable o de breaker.",
          "Nunca corte ni perfore una cercha, una viga o un bloque para que un dibujo encaje. Nunca redirija un home run a otro circuito para «ahorrar cable».",
          "¿La casa y el dibujo no coinciden? Deténgase, avise al foreman, marque el punto y pase a otro circuito.",
        ],
      },
    ],
  },
  {
    id: "roughin-2",
    title: "Rough-in 2 — Cajas y alturas",
    blurb: "La caja correcta en el lugar correcto: alturas S-04 y S-05, cajas de ventilador, cajas de humo y capacidad de caja.",
    tags: ["caja", "cajas", "altura", "alturas", "18", "48", "caja de ventilador", "bracket", "cut-in", "de clavar", "capacidad de caja", "caja de humo", "S-04", "S-05"],
    sections: [
      { type: "lead", text: "La caja correcta, a la altura correcta, puesta para la pared terminada. Los receptáculos se miden hasta la PARTE INFERIOR de la caja; los interruptores se miden al CENTRO. Si los planos muestran una altura, ganan los planos." },
      { type: "diagram", id: "heights" },
      {
        type: "table",
        caption: "Alturas por defecto en los trabajos de Sharma",
        headers: ["Dispositivo", "Altura"],
        rows: [
          ["Receptáculos de pared", "18 pulgadas hasta la parte inferior de la caja, cuando los planos no especifican (S-04)"],
          ["Interruptores", "48 pulgadas al centro, cuando los planos no especifican (S-05)"],
          ["Receptáculos de encimera", "Según el plano o el foreman — no hay un número por defecto"],
          ["Receptáculos del garaje", "48 pulgadas al centro (estándar Sharma; el Código permite hasta 5½ ft — 210.52(G)(1))"],
          ["Receptáculos exteriores", "24 pulgadas sobre el nivel del suelo (estándar Sharma; el Código permite hasta 6½ ft — 210.52(E)(1))"],
        ],
      },
      {
        type: "table",
        caption: "Qué caja va dónde",
        headers: ["Dónde", "Caja"],
        rows: [
          ["Estructura de madera", "Cajas de clavar (una típica de 1 gang es de unas 22 cu in, o el tamaño que le entregue el foreman)"],
          ["Paredes exteriores y garaje (casas de bloque)", "Cajas de corte (cut-in)"],
          ["Cara interior de una pared de bloque", "Cajas de bracket. Una de 2 gang ahí es un bracket de 2 gang."],
          ["Ventiladores de techo", "Solo una caja clasificada para ventilador"],
          ["Humo / CO", "Una caja de clavar de 1 gang — no una caja redonda"],
          ["Solo luces de tocador", "Cajas para barra de luz"],
          ["Junto al panel, en la estructura", "De clavar"],
        ],
      },
      {
        type: "table",
        caption: "Capacidad de caja y básicos de conexión",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["Capacidad de caja (NEC 314.16)", "Cada conductor, dispositivo y abrazadera ocupa espacio. ¿Se ve llena? Use una caja más grande o pregunte — nunca fuerce un dispositivo."],
          ["Conductor libre (300.14)", "Al menos 6 in de cable libre en la caja, con 3 in fuera de la cara de la caja."],
          ["Forro (314.17)", "El forro del cable entra al menos ¼ in en la caja."],
          ["Profundidad", "Ponga la caja según el grosor del drywall para que el dispositivo quede al ras de la pared terminada."],
          ["Accesible (314.29)", "Las cajas y los empalmes se quedan accesibles. Nunca entierre una unión en una pared o un techo."],
        ],
      },
      { type: "note", text: "S-04 y S-05 son reglas de Sharma: cuando el plano indica una altura, gana el plano. Cuando no dice nada, los receptáculos van a 18 in hasta la parte inferior de la caja y los interruptores a 48 in al centro." },
      {
        type: "do",
        items: [
          "Pregunte si está midiendo desde el subpiso o desde el piso terminado.",
          "Mantenga una serie de receptáculos nivelada y consistente.",
          "Ponga una caja clasificada para ventilador en cada ubicación de ventilador, aunque el ventilador aún no se haya escogido.",
        ],
      },
      {
        type: "never",
        items: [
          "No invente un número para la altura de los receptáculos de encimera. Esa es solo según el plano o el foreman.",
          "No use una caja normal de techo para un ventilador, ni una caja redonda para una alarma de humo.",
          "No fuerce un dispositivo en una caja llena, y no mezcle alturas en la misma pared a menos que el plano lo pida.",
        ],
      },
    ],
  },
  {
    id: "roughin-3",
    title: "Rough-in 3 — Perforación, grapas y protección",
    blurb: "Hoyos según el trazado, grapas dentro de 12 in, el tamaño correcto de grapa, amarres (zip ties), placas de clavos y espuma.",
    tags: ["perforar", "hoyo", "hoyos", "grapa", "grapas", "tamaño de grapa", "apilador", "amarre", "zip ties", "placa de clavos", "espuma", "sellado", "fire-stop", "334.30", "300.4", "cercha"],
    sections: [
      { type: "lead", text: "Perfore según el trazado de su líder, engrape cada cable como lo revisan los inspectores, protéjalo donde la estructura se acerca, y selle los hoyos que usted hace. Esta es la parte del rough-in que reprueba casas cuando se hace con descuido." },
      { type: "diagram", id: "staple" },
      {
        type: "table",
        caption: "Perforación de hoyos",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["Según el trazado", "Perfore los hoyos exactamente donde los marcó su líder — placas superiores y montantes, según el trazado."],
          ["Posición", "El centro del montante cuando pueda. Mantenga los hoyos en línea para que la tirada corra recta."],
          ["Miembros estructurales", "Nunca corte, haga muescas ni perfore una cercha, una viga o un bloque más allá del punto marcado. Deténgase y avise al foreman."],
          ["Casas de bloque", "Donde el cable cruza una tira de enrasado (furring strip) cerca de la cara, ese punto lleva protección — vea las placas de clavos abajo."],
        ],
      },
      {
        type: "table",
        caption: "Grapas y apoyo (NEC 334.30)",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["La mayoría de las cajas", "Asegure el cable dentro de 12 pulgadas de la caja"],
          ["A lo largo de la corrida", "Apoyo al menos cada 4½ pies"],
          ["Caja de 1 gang sin abrazadera para cable", "Asegure dentro de 8 pulgadas (excepción del 314.17(C))"],
          ["Qué tan apretado", "Firme, clavada recta — nunca tan apretada que la grapa corte el forro"],
        ],
      },
      {
        type: "table",
        caption: "Tamaños de grapa — típicos; gana la clasificación en la caja",
        headers: ["Grapa", "Sirve para"],
        rows: [
          ["Grapa pequeña de un solo cable", "Un 14/2, 12/2, 14/3 o 12/3"],
          ["Grapa grande o ancha", "Un 10/2, 10/3 u 8/2"],
          ["Apilador de cables clasificado", "Varios home runs en un montante — nunca duplique una grapa sencilla"],
        ],
      },
      { type: "diagram", id: "nailplate" },
      {
        type: "table",
        caption: "Placas de clavos y amarres (zip ties)",
        headers: ["Artículo", "Qué hacer"],
        rows: [
          ["Placas de clavos", "Acero calibre 16, de al menos 1/16 in de grosor, donde el borde de un hoyo o muesca está a menos de 1¼ in de la cara de la estructura (NEC 300.4(A)). Los montantes perforados al centro no necesitan placa."],
          ["Amarres — dónde", "Los amarres con montaje de tornillo anclan manojos: home runs del ático, manojos del área del panel, bajo voltaje. Atornille por el hoyo a la madera — montante, placa superior o bloqueo."],
          ["Amarres — cuántos", "Sharma guarda 2 bolsas de zip ties por casa en un rough-in."],
          ["Amarres — cómo", "Apriete firme, nunca aplaste el forro, recorte la cola al ras. Negro es exterior / UV, blanco es interior."],
          ["Amarres — el límite", "Un amarre es un apoyo, no un atajo para no poner las grapas requeridas. Las reglas de 12 in / 4½ ft siguen aplicando en las cajas y a lo largo de las corridas."],
        ],
      },
      {
        type: "table",
        caption: "Espuma y sellado",
        headers: ["Dónde", "Qué hacer"],
        rows: [
          ["Penetraciones y placas superiores", "Espume o selle los hoyos que usted hace donde se requiere, para que el aire y el fuego no puedan seguir el camino del cable entre pisos y hacia el ático."],
          ["Paredes exteriores", "Ponga manga y selle el cable de potencia y de bajo voltaje donde sale de la casa."],
          ["Fire-stop", "Ponga fire-stop donde se requiere — el recorrido previo a la inspección verifica que los hoyos estén espumados o con fire-stop."],
          ["Fotos", "La espuma / el sellado donde se requiere está en la lista de fotos del rough-in, junto con las placas de clavos."],
        ],
      },
      {
        type: "do",
        items: [
          "Engrape en línea — la misma altura, los cables planos y uno junto al otro, nunca aplastados.",
          "Use el tamaño correcto de grapa para el cable, y un apilador cuando los home runs comparten un montante.",
          "Fotografíe la espuma, el sellado y las placas de clavos antes de que queden cubiertos.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca corte ni haga muescas en una cercha, ni perfore un miembro estructural más allá del punto marcado.",
          "Nunca engrape tan apretado que corte el forro, y nunca duplique una grapa sencilla.",
          "Nunca se salte una placa de clavos que exige el 300.4, y nunca deje sin sellar una penetración requerida.",
        ],
      },
    ],
  },
  {
    id: "roughin-4",
    title: "Rough-in 4 — Cable, CCA y home runs",
    blurb: "Cobre 14/15 y 12/20, CCA un tamaño más grande (S-10), lectura del forro y etiquetado de cada home run.",
    tags: ["cable", "cca", "cu-clad", "cobre", "awg", "forro", "home run", "etiqueta", "ático", "diagonal", "backstab", "S-10"],
    sections: [
      { type: "lead", text: "Esta guía enseña los dos cables que corre Sharma. NM-B de cobre: 14 AWG en un breaker de 15A, 12 AWG en un breaker de 20A. CCA (el forro dice CU-CLAD AL): un tamaño más grande — 12 AWG en 15A, 10 AWG en 20A. Con CCA, use los terminales de tornillo, nunca los hoyos de presión, y las tuercas para cable deben decir AL-CU. El líder decide qué cable lleva un trabajo — nunca cambie por su cuenta, y nunca conecte por detrás (backstab)." },
      { type: "diagram", id: "wire-pair" },
      {
        type: "table",
        caption: "NM-B de cobre — combine el cable con el breaker",
        headers: ["Cable de cobre", "Breaker", "Uso típico en Sharma"],
        rows: [
          ["14 AWG (14/2, 14/3)", "15A", "Circuitos de área: luces, ventiladores y receptáculos generales"],
          ["12 AWG (12/2, 12/3)", "20A", "Aparatos pequeños de cocina, lavandería, receptáculos de baño, garaje, exterior, y lavavajillas / triturador / campana"],
          ["10 AWG de cobre", "30A, o según el plano", "Secadora eléctrica (a menudo 10/3) y algunos calentadores de agua — siga el plano"],
          ["8 o 6 AWG de cobre", "Según el plano y la placa", "Estufa y cargas mayores"],
        ],
      },
      {
        type: "table",
        caption: "CCA — un tamaño más grande (S-10)",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["Circuito de 15A", "12 AWG CCA"],
          ["Circuito de 20A", "10 AWG CCA"],
          ["Por qué más grande", "La Tabla 310.16 clasifica el CCA en la columna de aluminio, así que el mismo breaker lleva el tamaño AWG siguiente."],
          ["Terminaciones", "Solo terminales de tornillo — nunca los hoyos de presión. Los conectores de empalme deben estar marcados AL-CU. Los terminales de tornillo normales de dispositivos de 15/20A están bien con CCA; el CO/ALR es solo para aluminio puro."],
          ["Cómo leerlo", "La impresión del forro dice CU-CLAD AL. Si el rollo no coincide con lo que pidió el líder, deténgase y pregunte."],
        ],
      },
      {
        type: "table",
        caption: "Cómo leer el forro",
        headers: ["Impreso", "Significa"],
        rows: [
          ["12/2 w/ground", "Dos cables aislados (negro, blanco) más una tierra desnuda, 12 AWG"],
          ["12/3 w/ground", "Tres cables aislados (negro, rojo, blanco) más una tierra, 12 AWG"],
          ["Colores", "Negro, rojo o azul es vivo (hot). Blanco o gris es el neutro. Desnudo o verde es la tierra del equipo — nunca lo use como neutro."],
        ],
      },
      { type: "diagram", id: "ri-attic" },
      {
        type: "table",
        caption: "Home runs",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["Camino", "Los home runs y las corridas de 240V van en diagonal por el ático — una línea limpia del panel a la bajada. Trace cada home run de vuelta al panel en el plano antes de tirar."],
          ["Etiquetas", "Etiquete cada home run en el extremo del panel con el número de circuito y el cuarto, exactamente como dice el panel schedule — p. ej. «12 – Counter de cocina». Marcador sobre cinta en el forro, claro para leerse en una foto. Las etiquetas se ponen antes de que el cable entre al gabinete."],
          ["Conectores", "Un cable por conector. Nunca meta dos a la fuerza bajo uno."],
          ["Números", "No renumere circuitos ni cambie breakers. Un cambio de campo aprobado por el foreman se marca en rojo en el juego de campo."],
          ["Bajadas", "Hacia abajo por las placas superiores a las bahías de los montantes. Encadene los receptáculos de caja en caja por los montantes perforados — prefiera una cadena por la pared antes que un salto por el ático."],
        ],
      },
      { type: "note", text: "Deje al menos 6 in de conductor libre en cada caja, 3 in fuera de la cara de la caja (300.14), y el forro al menos ¼ in dentro de la caja (314.17). El cable de sobra vive en la caja — nunca deje rollos de cable de sobra en la pared ni en el ático." },
      {
        type: "do",
        items: [
          "Lea la impresión del forro antes de tirar. Cobre 14 con 15A, cobre 12 con 20A (NEC 240.4(D)).",
          "Cuente los home runs etiquetados contra el panel schedule antes de darlo por terminado.",
          "Escoja la línea antes de tirar: inicio, camino, bajada. Si la corrida no se lee como una línea limpia, arréglela antes de cubrir.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca ponga 14 AWG en un breaker de 20A.",
          "Nunca cambie cobre y CCA por su cuenta, y nunca conecte por detrás (backstab).",
          "Nunca redirija un home run a otro circuito para «ahorrar cable», y nunca ponga dos cables bajo un conector.",
        ],
      },
    ],
  },
  {
    id: "roughin-5",
    title: "Rough-in 5 — Panel, acometida y tierra",
    blurb: "Enmarque la pared del panel, mantenga el espacio de trabajo, el meter-main de TUG es la acometida, tierra y un SPD.",
    tags: ["panel", "pared del panel", "enmarcar", "refuerzo", "backing", "blocking", "meter-main", "tug", "acometida", "tierra", "varilla de tierra", "gec", "ufer", "spd", "espacio de trabajo", "110.26", "230.67", "230.85"],
    sections: [
      { type: "lead", text: "El área del panel se define en el rough-in: la pared que lo sostiene, el gabinete, el espacio de trabajo frente a él y la tierra. Los ayudantes no trabajan en un panel energizado ni quitan un deadfront — sus trabajos son la pared, las etiquetas y mantener libre el espacio." },
      { type: "diagram", id: "panel" },
      {
        type: "table",
        caption: "Enmarcar una pared de panel (framing out a panel wall)",
        headers: ["Paso", "Qué hacer"],
        rows: [
          ["Ubicación", "Las ubicaciones del panel y del medidor vienen del plano — el meter-main afuera y el panel adentro caen espalda con espalda donde dice el plano, para que la corrida de la acometida quede corta."],
          ["Refuerzo / bloqueo (backing/blocking)", "Ponga refuerzo o bloqueo entre los montantes donde cae el gabinete y el conduit de la acometida, para que cada tornillo muerda madera — nunca aire, nunca solo drywall. La pared debe sostener el gabinete a plomo y sólido."],
          ["Trazado", "Trace la pared antes de que los demás oficios la llenen: mantenga las tuberías, los ductos y el trabajo de otros oficios fuera de la zona del espacio de trabajo del panel."],
          ["El espacio de trabajo empieza ahora", "El espacio de 30 in × 36 in × 6½ ft frente al panel se protege desde el primer día del enmarcado — nada se enmarca, se entuba ni se guarda en él."],
        ],
      },
      {
        type: "table",
        caption: "Panel y equipo de acometida",
        headers: ["Artículo", "Qué verificar"],
        rows: [
          ["Equipo nuevo", "Un meter-main Siemens de 200A (a menudo un MM0202B1200) y un panel Siemens de 200A y 30 espacios, según el plano (S-02: el equipo nuevo es Siemens). Los paneles Square D existentes llevan breakers Square D (S-03)."],
          ["Equipo de medidor TUG", "El equipo de medidor puesto por TUG ES el equipo de acometida permanente final — póngalo como si se quedara, porque se queda."],
          ["Espacio de trabajo", "30 in de ancho (o el ancho del panel), 36 in de fondo y 6½ ft de alto, mantenido libre (110.26(A))."],
          ["Dónde no puede ir el panel", "No en un baño, un clóset de ropa ni sobre escalones (240.24(D), (E) y (F))."],
          ["Interruptor de emergencia", "Un interruptor de emergencia exterior, etiquetado «EMERGENCY DISCONNECT, SERVICE DISCONNECT» (NEC 230.85)."],
          ["Acometida", "Tienda la acometida según el plano (a menudo PVC de 2 in, curvas, correas)."],
        ],
      },
      {
        type: "table",
        caption: "Tierra — estándar Sharma, según el plano",
        headers: ["Artículo", "Qué hacer"],
        rows: [
          ["Varillas", "Dos varillas de tierra de 5/8 in × 8 ft, abrazaderas acorn."],
          ["GEC", "Conductor del electrodo de tierra (GEC) de cobre desnudo #4, con un puente de enlace intersistema (bonding bridge)."],
          ["Ufer", "Un electrodo empotrado en concreto cuenta solo cuando los planos o la zapata realmente lo tienen. Se decide antes del vaciado y no se puede agregar después."],
          ["Enlace (bonding)", "Enlace cada electrodo presente (250.50, 250.52). La tubería de agua metálica se enlaza dentro de 5 ft de la entrada donde aplica el 250.68(C)."],
          ["Protección contra sobretensiones", "Un SPD Tipo 1 o Tipo 2 en la acometida — integrado al equipo de acometida o inmediatamente junto a él (NEC 230.67). Nunca uno por panel."],
        ],
      },
      {
        type: "do",
        items: [
          "Cuente los home runs etiquetados contra el panel schedule antes de dar por terminada el área del panel.",
          "Mantenga las bebidas, los recortes y el cable sobrante fuera del panel, y mantenga libre el espacio de trabajo.",
          "Fotografíe un panel cerrado si se lo piden.",
        ],
      },
      {
        type: "never",
        items: [
          "Nunca trabaje en un panel energizado abierto. Nunca toque las barras, los terminales ni los conductores de acometida.",
          "Nunca deje un panel abierto y se vaya.",
          "Nunca guarde material en el espacio de trabajo, y nunca lleve un home run de 15A a una caja de baño.",
        ],
      },
    ],
  },
  {
    id: "roughin-6",
    title: "Rough-in 6 — Cuartos, humos y listo para inspección",
    blurb: "Los circuitos que necesita cada cuarto, ubicación de humo y CO, separación de bajo voltaje y el recorrido que aprueba.",
    tags: ["cocina", "baño", "lavandería", "garaje", "aparatos pequeños", "humo", "co", "bajo voltaje", "inspección", "lista de verificación", "fotos", "listo"],
    sections: [
      { type: "lead", text: "Termine la casa cuarto por cuarto, ponga las cajas de seguridad de vida donde las quiere el Código, y luego recorra toda la casa como un inspector antes de que alguien pida la inspección." },
      { type: "diagram", id: "ri-smoke" },
      {
        type: "table",
        caption: "Los circuitos que necesitan los cuartos",
        headers: ["Cuarto", "Reglas de circuitos"],
        rows: [
          ["Cocina", "Al menos dos circuitos de 20A para aparatos pequeños (210.11(C)(1)), cobre 12 AWG. Sirven los receptáculos de cocina, despensa, desayunador y comedor, más la nevera (210.52(B)). Divida los receptáculos de encimera entre los dos circuitos. Ningún otro receptáculo — y nunca receptáculos exteriores (210.52(B)(2))."],
          ["Baño", "Un circuito de 20A para los receptáculos del baño (210.11(C)(3)), un receptáculo dentro de 3 ft del borde exterior de cada lavabo (210.52(D)). Nunca lleve un home run de 15A a una caja de baño."],
          ["Lavandería", "Un circuito de 20A (210.11(C)(2)) y un receptáculo de lavandería requerido (210.52(F)). No debe alimentar ningún otro receptáculo."],
          ["Garaje", "Un circuito de 20A (210.11(C)(4)), al menos un receptáculo por espacio de auto (210.52(G)). Ningún otro receptáculo excepto los exteriores de fácil acceso."],
          ["Sala, comedor, pasillos", "Los circuitos de área de 15A llevan luces, ventiladores y receptáculos generales — pero los receptáculos del comedor van en los circuitos de aparatos pequeños, no en un circuito de área. Los pasillos de 10 ft o más necesitan un receptáculo (210.52(H))."],
        ],
      },
      {
        type: "table",
        caption: "Humo y CO",
        headers: ["Alarma", "Dónde y cómo"],
        rows: [
          ["Ubicaciones de humo", "En cada dormitorio, fuera de cada área de dormir y en cada piso (FBC R314.3). Al menos a 3 ft de una puerta de baño o de una rejilla de suministro."],
          ["Caja de humo", "Una caja de clavar de 1 gang — no una caja redonda."],
          ["Cableado de humo", "Un circuito de área de 15A (sin interruptor, AFCI en el breaker). Una alimentación de potencia a un solo detector; las demás se encadenan con 14/3 para que si una suena, suenen todas."],
          ["CO", "Dentro de 10 ft de cada dormitorio cuando la casa tiene un aparato que quema combustible o un garaje adjunto (F.S. 553.885, FBC R315)."],
        ],
      },
      {
        type: "table",
        caption: "Bajo voltaje",
        headers: ["Regla", "Qué hacer"],
        rows: [
          ["Separación", "Mantenga el cable de bajo voltaje fuera de las cajas y canalizaciones de potencia a menos que se use una barrera clasificada. Manténgalo a 2 in del cableado de potencia (725.136, 800.133)."],
          ["Protección", "Apóyelo y protéjalo. Las placas de clavos van donde el cable esté a menos de 1¼ in de la cara del montante."],
          ["Alcance", "Tire bajo voltaje solo donde esté en el alcance y en el plano. El cable de termostato no está incluido a menos que alguien lo haya agregado."],
        ],
      },
      { type: "diagram", id: "photos" },
      {
        type: "table",
        caption: "El recorrido de listo para inspección",
        headers: ["Revise", "Busque"],
        rows: [
          ["Cajas", "Coinciden con los planos. Cajas clasificadas para ventilador en cada ventilador. La profundidad encaja con el drywall. Alturas correctas: 18 in hasta abajo, 48 in al centro, encimeras según el plano."],
          ["Grapas y placas", "NM dentro de 12 in de cada caja y cada 4½ ft (8 in en una caja de 1 gang sin abrazadera). Placas de clavos donde los hoyos estén a menos de 1¼ in de la cara. Hoyos espumados o con fire-stop."],
          ["Conexiones", "6 in libres, 3 in fuera de la cara, forro ¼ in dentro de la caja. Tierras empalmadas y conectadas. Neutros en las ubicaciones de interruptor. Capacidad de caja correcta."],
          ["Circuitos", "Dos circuitos de 20A para aparatos pequeños; lavandería de 20A; baño de 20A; garaje de 20A. Llegadas de 240V tiradas. Nada de NM bajo una losa."],
          ["Ático", "Dentro de 6 ft de una escotilla sin escaleras permanentes: el NM va por los lados de las viguetas o la estructura, o por hoyos perforados — nunca suelto sobre las partes superiores. Luz del ático junto a la escotilla, con interruptor en la entrada."],
          ["Panel y acometida", "Espacio de trabajo libre. Nada de panel en un baño, clóset o sobre escalones. Home runs etiquetados. Tierra puesta. Interruptor de emergencia etiquetado. Un SPD en la acometida."],
          ["Cierre", "Cajas exteriores y de garaje listas para el clima. Obra limpia. Recorrido del foreman hecho. Tarjeta del permiso y planos en la obra."],
        ],
      },
      {
        type: "table",
        caption: "Fotos — cada fase, por la app de la cuadrilla",
        headers: ["Fotografíe", "Qué capturar"],
        rows: [
          ["Permiso y acometida", "Tarjeta del permiso publicada; medidor y acometida; tierra (varillas, GEC, puente de enlace); panel interior con los home runs etiquetados"],
          ["Protección", "Espuma o sellado, placas de clavos y enrasado, alimentaciones de isla o UF"],
          ["Equipo y seguridad de vida", "Cada ubicación de 240V, conexiones ordenadas de cajas de interruptores, ubicaciones de humo / CO"],
          ["Problemas", "Puntos con problemas, marcados con cinta y anotados, antes de que queden cubiertos"],
        ],
      },
      {
        type: "do",
        items: [
          "Recorra la lista en voz alta con el foreman. ¿No puede marcar una línea? No está listo.",
          "Suba las fotos en la app de la cuadrilla — con marca de agua de la compañía, licencias, fecha/hora (hora del Este) y dirección.",
        ],
      },
      {
        type: "never",
        items: [
          "No pida la inspección con etiquetas faltantes, placas faltantes o una casa sucia.",
          "No omita una caja de humo de dormitorio, y no use fotos personales sin marca de agua como el registro del trabajo.",
        ],
      },
    ],
  },
  {
    id: "trim",
    title: "Trim (acabado)",
    blurb: "Dispositivos, colores de tornillos, lazos de servicio, pruebas y listas de fotos.",
    tags: ["trim", "trim-out", "device", "receptacle", "switch", "plate", "brass", "silver", "pigtail", "service loop", "photo", "watermark", "crew app"],
    sections: [
      { type: "lead", text: "El trim-out es después del drywall y la pintura. Se ponen los dispositivos, van las placas y todo se prueba. La casa debe verse limpia cuando te vayas." },
      { type: "diagram", id: "device" },
      {
        type: "table",
        caption: "Colores de tornillos en un receptáculo o interruptor",
        headers: ["Tornillo", "Recibe"],
        rows: [
          ["Latón", "Vivo"],
          ["Plata", "Neutro"],
          ["Verde", "Tierra"],
        ],
      },
      {
        type: "table",
        caption: "Cómo armar un dispositivo",
        headers: ["Paso", "Cómo"],
        rows: [
          ["Ganchos", "Envuelve el cable en el sentido de las agujas del reloj alrededor del tornillo para que al apretar se cierre el gancho"],
          ["Tierras", "Haz pigtails con las tierras"],
          ["En la caja", "Deja un lazo de servicio para que el dispositivo pueda salir después sin quedar tenso"],
          ["Placas", "Dispositivo a ras y derecho para que la placa asiente plana y no se mueva"],
          ["Prueba", "Revisa la polaridad y la tierra en cada receptáculo, según indique el foreman"],
        ],
      },
      { type: "diagram", id: "photos" },
      {
        type: "table",
        caption: "Lista de fotos — cada fase lleva fotos",
        headers: ["Cuándo", "Qué fotografiar"],
        rows: [
          ["Rough-in", "Cajas, corridas de cable, placas de clavos, el área del panel y cualquier cosa inusual"],
          ["Inspecciones", "Lo que verá el inspector, más cualquier corrección"],
          ["Trim y final", "Dispositivos terminados, placas y el trabajo completo"],
        ],
      },
      {
        type: "do",
        items: [
          "Usa la app de la cuadrilla para las fotos oficiales del trabajo. Les pone marca de agua con el nombre de la compañía, los números de licencia, la fecha y la hora (del Este) y la dirección.",
          "Toma fotos claras y bien iluminadas. Toma más, no menos.",
          "Avisa al foreman de inmediato si muerdes un cable, rompes una placa o dañas una superficie.",
        ],
      },
      {
        type: "never",
        items: [
          "No uses las conexiones de presión traseras («stab») a menos que el dispositivo esté clasificado para ese uso. Prefiere los tornillos o las abrazaderas clasificadas.",
          "No envíes fotos no oficiales y sin marca de agua como registro del trabajo.",
          "No dejes recortes, tornillos ni pedazos de cable en el piso.",
        ],
      },
    ],
  },
  {
    id: "glossary",
    title: "Glosario",
    blurb: "Significados simples de las palabras que escucharás en el trabajo.",
    tags: ["glossary", "terms", "definitions", "words", "dictionary"],
    sections: [
      { type: "lead", text: "Toca una palabra en la búsqueda principal, o revisa la lista de abajo. Si un término se usa diferente en tu trabajo, sigue a tu foreman." },
    ],
  },
];

export const ANSWERS = [
  { id: "14-15", title: "El 14 AWG va en un breaker de 15A", answer: "El cable calibre 14 se protege a 15 amperios. Úsalo en circuitos de área de 15A (luces, ventiladores, receptáculos generales). Nunca pongas 14 AWG en un breaker de 20A.", topic: "wire", tags: ["14", "15a", "15 amp", "awg", "breaker", "wire size"] },
  { id: "12-20", title: "El 12 AWG va en un breaker de 20A", answer: "El cable calibre 12 se protege a 20 amperios. Usos típicos: circuitos de cocina para aparatos pequeños, lavandería, receptáculos de baño, garaje, y lavavajillas / triturador / campana.", topic: "wire", tags: ["12", "20a", "20 amp", "kitchen", "laundry"] },
  { id: "no-14-on-20", title: "Nunca pongas 14 AWG en un breaker de 20A", answer: "El breaker tiene que coincidir con el cable. El 14 AWG solo se puede proteger a 15 amperios (NEC 240.4(D)). Si el circuito es de 20A, tiene que ser 12 AWG o más grande.", topic: "wire", tags: ["14", "20a", "mismatch", "too small", "overfuse"] },
  { id: "read-jacket", title: "Cómo leer 12/2 w/ground", answer: "El 12 es el tamaño del cable (AWG). El 2 significa dos conductores aislados (normalmente negro y blanco). «W/ground» significa que también lleva una tierra desnuda del equipo. El 12/3 agrega un cable rojo, que se usa a menudo para interruptores de 3 vías (3-way).", topic: "wire", tags: ["12/2", "14/2", "12/3", "14/3", "romex", "jacket", "nm-b"] },
  { id: "colors", title: "Colores del cable: vivo, neutro, tierra", answer: "Negro, rojo o azul normalmente es el vivo. Blanco o gris es el neutro. Desnudo o verde es la tierra del equipo. Nunca uses la tierra como neutro.", topic: "wire", tags: ["color", "black", "white", "green", "bare", "hot", "neutral", "ground"] },
  { id: "rec-height", title: "La altura de los receptáculos de pared es 18 pulgadas hasta la parte inferior de la caja cuando los planos no lo especifican", answer: "Cuando los planos no especifican una altura, los receptáculos de pared van a 18 pulgadas hasta la parte inferior de la caja. Confirma si estás midiendo desde el subpiso o desde el piso terminado.", topic: "heights", tags: ["18", "outlet height", "receptacle height", "box height", "bottom"] },
  { id: "switch-height", title: "Los interruptores van a 48 pulgadas al centro", answer: "Estándar de Sharma: los interruptores quedan a 48 pulgadas al centro de la caja. Si el plano muestra otra altura, gana el plano.", topic: "heights", tags: ["switch height", "switch box", "48"] },
  { id: "counter-height", title: "Los receptáculos de encimera son según el plano o el foreman", answer: "Los receptáculos de cocina y de otras encimeras no tienen una altura por defecto en esta guía. Usa el plano o pregunta al foreman.", topic: "heights", tags: ["counter", "kitchen outlet", "backsplash"] },
  { id: "gfci-is", title: "El GFCI protege a las personas contra choques eléctricos", answer: "Un GFCI vigila si la corriente sale por el vivo y no regresa por el neutro. Se dispara para proteger a una persona. Áreas típicas: cocinas, baños, garajes, exteriores y lavandería. Ve el NEC 210.8 y sigue el plano.", topic: "gfci", tags: ["gfci", "gfi", "shock", "ground fault"] },
  { id: "afci-is", title: "El AFCI protege contra incendios por arcos", answer: "Un AFCI busca arcos peligrosos de cables dañados o conexiones flojas que pueden iniciar un incendio. Muchos circuitos de la casa lo necesitan. Ve el NEC 210.12.", topic: "gfci", tags: ["afci", "arc", "fire"] },
  { id: "dual-function", title: "Sharma usa breakers de doble función", answer: "En las casas nuevas de Sharma el estándar son los breakers de doble función AFCI/GFCI en el panel, no los receptáculos GFCI, a menos que el plano o el foreman diga otra cosa.", topic: "gfci", tags: ["dual", "breaker", "company", "receptacle"] },
  { id: "no-bypass", title: "Nunca puentes un GFCI o un AFCI", answer: "Un disparo es una advertencia. Avisa al foreman. No lo reinicies una y otra vez, no lo tapes ni lo puentes para poder seguir trabajando.", topic: "gfci", tags: ["bypass", "trip", "reset"] },
  { id: "test-touch", title: "Prueba antes de tocar", answer: "Comprueba tu probador en una fuente viva conocida, prueba el circuito y vuelve a comprobar el probador. Un probador muerto se ve igual que un circuito muerto. No confíes solo en la etiqueta de un breaker.", topic: "safety", tags: ["test", "touch", "prove", "meter", "live"] },
  { id: "loto", title: "Solo tú puedes quitar tu candado", answer: "La persona que pone un candado de bloqueo es la única que puede quitarlo. Bloquéalo, etiquétalo y luego pruébalo antes de trabajar.", topic: "safety", tags: ["lockout", "tagout", "loto", "lock"] },
  { id: "ladder", title: "Usa una escalera de fibra de vidrio cerca del trabajo eléctrico", answer: "No uses aluminio cerca del trabajo eléctrico. Pon una escalera de extensión en un ángulo de 4 a 1 (1 pie hacia afuera por cada 4 pies de altura). Mantén tres puntos de contacto. No te pares en la tapa superior.", topic: "safety", tags: ["ladder", "fiberglass", "aluminum", "4-to-1"] },
  { id: "heat", title: "Enfermedad por calor: detente y avisa al foreman", answer: "Los áticos de Florida se calientan peligrosamente. Toma agua antes de tener sed. Mareo, náusea, dolor de cabeza o confusión significa detenerte de inmediato y avisar a tu foreman. No te aguantes.", topic: "safety", tags: ["heat", "attic", "water", "hot", "heat stroke"] },
  { id: "panel", title: "Los ayudantes se mantienen fuera del panel", answer: "No quites un deadfront ni trabajes en un panel energizado. Nunca toques las barras colectoras, los terminales ni los conductores de acometida. Mantente atrás cuando el panel esté abierto, a menos que el foreman te llame y sea seguro.", topic: "safety", tags: ["panel", "deadfront", "bus", "breaker box", "service"] },
  { id: "staple-12", title: "Engrapa el NM dentro de 12 pulgadas de la mayoría de las cajas", answer: "Asegura el cable NM dentro de 12 pulgadas de la mayoría de las cajas y al menos cada 4½ pies a lo largo de la corrida (NEC 334.30). Si una caja de plástico no tiene abrazadera para cable, asegura dentro de 8 pulgadas. No engrapes tan apretado que cortes el forro.", topic: "roughin", tags: ["staple", "12", "4.5", "8 inch", "support", "secure"] },
  { id: "nail-plate", title: "Placa de clavos si está a menos de 1¼ pulgada", answer: "Si el borde de un hoyo perforado o una muesca está a menos de 1¼ pulgada de la cara del montante o la placa, agrega una placa de clavos de acero (kick plate). Eso es el NEC 300.4.", topic: "roughin", tags: ["nail plate", "kick plate", "1.25", "1 1/4", "drill", "300.4"] },
  { id: "no-truss", title: "Nunca cortes una cercha", answer: "No cortes, hagas muescas ni perfores una cercha u otro elemento estructural por tu cuenta. Detente y avisa al foreman. El constructor tiene que aprobar cualquier modificación.", topic: "roughin", tags: ["truss", "cut", "structural", "attic"] },
  { id: "no-bury", title: "Nunca entierres una unión", answer: "Cada empalme tiene que quedar en una caja accesible con tapa. No escondas una unión en una pared, un techo o el aislamiento del ático (NEC 314.29).", topic: "roughin", tags: ["junction", "splice", "bury", "accessible", "box"] },
  { id: "fan-box", title: "Un ventilador de techo necesita una caja clasificada para ventilador", answer: "Una caja normal de techo no basta para un ventilador. Usa una caja clasificada para soportar ventiladores de techo.", topic: "roughin", tags: ["fan", "ceiling box", "listed"] },
  { id: "screws", title: "Latón es vivo, plata es neutro, verde es tierra", answer: "En un receptáculo o interruptor, el tornillo de latón recibe el vivo, el de plata recibe el neutro y el verde recibe la tierra. Engancha el cable en el sentido de las agujas del reloj alrededor del tornillo.", topic: "trim", tags: ["brass", "silver", "green", "screw", "hot", "neutral", "polarity"] },
  { id: "service-loop", title: "Deja un lazo de servicio en la caja", answer: "Deja un lazo extra y ordenado de cable en la caja para que el dispositivo pueda salir después para servicio sin quedar tenso ni arrancar un empalme.", topic: "trim", tags: ["service loop", "extra wire", "make up"] },
  { id: "photos", title: "Cada fase lleva fotos en la app de la cuadrilla", answer: "Toma fotos en el rough-in, las inspecciones, el trim y el final. Las fotos oficiales del trabajo van por la app de la cuadrilla, que les pone marca de agua con el nombre de la compañía, los números de licencia, la fecha y la hora (del Este) y la dirección.", topic: "trim", tags: ["photo", "pictures", "watermark", "crew app", "camera"] },
  { id: "tick-tracer", title: "Un tick tracer es solo una primera revisión", answer: "Un probador de voltaje sin contacto puede sugerir que algo tiene corriente, pero no es la última palabra. Confirma con un medidor y el método comprobar–probar–comprobar.", topic: "tools", tags: ["tick", "non-contact", "ncvt", "tester"] },
  { id: "com-lead", title: "El cable negro del medidor va en COM", answer: "Para voltaje, el cable negro va en COM y el cable rojo va en la entrada V. No midas continuidad en un circuito con corriente.", topic: "tools", tags: ["com", "leads", "meter", "multimeter"] },
  { id: "glasses", title: "Los lentes de seguridad se quedan puestos todo el día", answer: "Usa lentes de seguridad todo el día, no solo cuando estás cortando o perforando. Agrega un casco cuando otros oficios trabajen arriba de ti.", topic: "safety", tags: ["ppe", "glasses", "eye", "hard hat"] },
];

export const GLOSSARY = [
  { term: "AFCI", def: "Interruptor de circuito por falla de arco. Un dispositivo que se dispara cuando detecta arcos peligrosos que pueden iniciar un incendio." },
  { term: "Circuito de área", def: "En los trabajos de Sharma, un circuito de 15A que lleva juntos las luces, los ventiladores y los receptáculos generales de un área." },
  { term: "AWG", def: "American Wire Gauge. El tamaño del cable. Un número más pequeño es un cable más grueso (el 12 es más grueso que el 14)." },
  { term: "Capacidad de la caja (box fill)", def: "El espacio que ocupan los cables, los dispositivos y las abrazaderas en una caja. Una caja llena a reventar es una falla y un peligro (NEC 314.16)." },
  { term: "Barra colectora (bus bar)", def: "Las barras metálicas vivas dentro de un panel que alimentan los breakers. Los ayudantes no las tocan." },
  { term: "Deadfront", def: "La tapa de un panel que esconde las partes vivas. Los ayudantes no la quitan." },
  { term: "Dispositivo", def: "Un interruptor, receptáculo, dimmer o artículo similar que se monta en una caja." },
  { term: "Breaker de doble función", def: "Un breaker de panel que da protección AFCI y GFCI a la vez. El estándar habitual de Sharma en casas nuevas." },
  { term: "Tierra del equipo", def: "El cable desnudo o verde que une el metal y los dispositivos de regreso al panel para la corriente de falla. No es un neutro." },
  { term: "GFCI", def: "Interruptor de circuito por falla a tierra. Un dispositivo que se dispara para proteger a las personas contra choques eléctricos." },
  { term: "Home run", def: "El cable que corre desde el panel (o un punto de alimentación) hasta la primera caja de un circuito." },
  { term: "Vivo (hot)", def: "El conductor sin conexión a tierra. Normalmente negro, rojo o azul. Es el cable que tiene corriente cuando el circuito está encendido." },
  { term: "Placa de clavos (kick plate / nail plate)", def: "Una placa de acero que protege el cable donde un hoyo o una muesca está demasiado cerca de la cara de la estructura." },
  { term: "LOTO", def: "Bloqueo / etiquetado (lockout / tagout). Bloquea y etiqueta un circuito como apagado, luego pruébalo, antes de trabajar. Solo tú quitas tu candado." },
  { term: "Anillo de yeso (mud ring)", def: "Un anillo sobre una caja cuadrada que deja el dispositivo al ras de la superficie terminada de la pared." },
  { term: "Neutro", def: "El conductor conectado a tierra. Normalmente blanco o gris. Lleva la corriente de regreso a la fuente en operación normal." },
  { term: "Caja de obra nueva (new-work box)", def: "Una caja de clavar que se usa cuando las paredes aún están abiertas, antes del drywall." },
  { term: "NM-B (Romex)", def: "Cable con forro no metálico que se usa en trabajo residencial seco. El forro está marcado con el tamaño y la cantidad de cables." },
  { term: "Caja de corte (old-work box)", def: "Una caja que se instala después de cerrar la pared, con orejas o abrazaderas que agarran el drywall." },
  { term: "Pigtail", def: "Un cable puente corto que conecta varios cables a un solo tornillo; se usa a menudo en las tierras o en una caja llena." },
  { term: "Polaridad", def: "Vivo en el latón, neutro en la plata, tierra en el verde. La polaridad invertida es una falla." },
  { term: "Receptáculo", def: "Un enchufe de pared (outlet). El dispositivo donde conectas aparatos." },
  { term: "Rough-in", def: "La etapa después de la estructura y antes del drywall, cuando se instalan y se inspeccionan las cajas y el cable." },
  { term: "Lazo de servicio", def: "Cable extra que se deja en una caja para que un dispositivo pueda salir después para servicio." },
  { term: "Circuito de aparatos pequeños", def: "Un circuito de 20A que sirve los receptáculos de la cocina, la despensa, el área de desayuno y el comedor, incluidos los receptáculos de encimera. En los trabajos de Sharma, la nevera va en uno de estos. Estos circuitos no deben alimentar ningún otro receptáculo y no deben alimentar receptáculos exteriores (NEC 210.52(B)). Una vivienda necesita al menos dos de ellos (210.11(C)(1))." },
  { term: "Stab-back", def: "Conexiones de presión en la parte trasera de un dispositivo. No las uses a menos que el dispositivo esté clasificado para eso. Prefiere tornillos o abrazaderas clasificadas." },
  { term: "Tick tracer", def: "Un probador de voltaje sin contacto. Útil como primera revisión, no como la última palabra." },
  { term: "Traveler", def: "Los cables que corren entre interruptores de 3 vías o 4 vías, a menudo en 14/3 o 12/3." },
  { term: "Trim-out", def: "La etapa después del drywall y la pintura, cuando se hacen los dispositivos, las placas y las pruebas finales." },
  { term: "Ufer", def: "Un electrodo de tierra encerrado en concreto en la zapata. Úsalo solo cuando los planos o la zapata realmente tengan uno." },
  { term: "Scuttle", def: "La abertura de acceso al ático. Dentro de 6 ft de un scuttle que no tiene escaleras permanentes, corre el NM por los lados de las vigas o la estructura, o por hoyos perforados — nunca suelto sobre las partes superiores (NEC 320.23(A) y (B) vía 334.23). No uses tiras protectoras (guard strips), no crees una zona sin cables y no muevas dispositivos." },
  { term: "Meter-main", def: "La combinación exterior de medidor y desconexión de acometida, normalmente una caja Siemens de 200A en una casa nueva de Sharma." },
  { term: "Interruptor de 3 vías (3-way switch)", def: "Un interruptor que controla una luz desde dos lugares. Normalmente se cablea con 14/3 o 12/3." },
];

export function searchGuide(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return { answers: [], topics: [], terms: [], query: "" };
  const tokens = q.split(/\s+/).filter(Boolean);
  const scoreParts = (parts) => {
    const bags = parts.map((p) => String(p || "").toLowerCase());
    let s = 0;
    for (const tok of tokens) {
      const hits = bags.map((b) => b.includes(tok));
      if (!hits.some(Boolean)) return 0;
      if (hits[0]) s += 5;
      else if (hits[1]) s += 3;
      else s += 2;
    }
    return s;
  };

  const answers = ANSWERS.concat(ROUGHIN_ANSWERS).map((a) => {
    const s = scoreParts([a.title, a.answer, (a.tags || []).join(" "), a.id]);
    return { kind: "answer", item: a, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  const topics = TOPICS.filter((tp) => tp.id !== "roughin").map((tp) => {
    const s = scoreParts([tp.title, tp.blurb, (tp.tags || []).join(" ")]);
    return { kind: "topic", item: tp, s };
  }).concat(ROUGHIN_PAGES.map((pg) => {
    const s = scoreParts([pg.title, pg.blurb, (pg.tags || []).join(" ") + " residential rough-in"]);
    return { kind: "rpage", item: pg, s };
  }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  const terms = GLOSSARY.map((g) => {
    const s = scoreParts([g.term, g.def]);
    return { kind: "term", item: g, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  return { answers, topics, terms, query: q };
}

export function topicById(id) {
  return TOPICS.find((t) => t.id === id) || null;
}

export function answerById(id) {
  return ANSWERS.concat(ROUGHIN_ANSWERS).find((a) => a.id === id) || null;
}

export function answersForTopic(id) {
  return ANSWERS.concat(ROUGHIN_ANSWERS).filter((a) => a.topic === id);
}
