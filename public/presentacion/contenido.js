/* ==========================================================================
   TEXTOS DEL PUESTO
   Todo lo que se ve en pantalla, en la chuleta y en la vista de presentador
   sale de aquí. Para cambiar un texto, cámbialo solo en este archivo.
   ========================================================================== */
window.CONTENIDO = {

  /* Huecos pendientes (tema 8). Sustituye el texto entre corchetes. */
  pendientes: {
    mensaje: '[MENSAJE APROBADO SOBRE LO QUE ESTAMOS HACIENDO]',
    contacto: '[CONTACTO]'
  },

  letraPequena: 'Resultados comunicados por los socios del piloto de Anthropic. Datos no verificados de forma independiente.',

  /* ------------------------------------------------------------------ */
  /* PRESENTACIÓN INICIAL (escaparate): seis diapositivas en bucle.
     → / ← pasan de una a otra a mano. Sustituye cada 'PLACEHOLDER'.
     Los textos se encogen solos si no caben, pero cuanto más cortos, mejor. */
  escaparate: {
    /* Diapositiva 1 · máquinas con bocadillos */
    gancho: 'Imagina descubrir fármacos 3 veces más rápido',
    ganchoMorado: [3, 4, 5, 6],  /* posiciones (desde 0) de las palabras que van en morado: «3 veces más rápido» */

    /* Diapositiva 2 · el problema: línea de tiempo de un fármaco */
    problema: {
      texto: 'Hoy, un fármaco tarda de 10 a 15 años en llegar a los pacientes.',
      morado: [5, 6, 7, 8],          /* «10 a 15 años» */
      /* fases aproximadas [nombre, años]; la línea dura la suma */
      fases: [['Descubrimiento', 4], ['Preclínica', 2], ['Ensayos clínicos', 7], ['Aprobación', 2]],
      rango: [10, 15], rangoTexto: 'de 10 a 15 años',
      meta: 'Pacientes'
    },

    /* Diapositiva 3 · laboratorio visto desde arriba: la IA maneja las máquinas */
    fronteras: {
      titulo: 'La IA cada vez tiene menos fronteras',
      morado: [5, 6],                 /* «menos fronteras» */
      sub: 'Ahora puede manejar microscopios, robots y brazos mecánicos.',
      puestos: [
        { k: 'microscopio', nombre: 'Microscopio' },
        { k: 'pipeteador', nombre: 'Robot de pipeteo' },
        { k: 'brazo', nombre: 'Brazo mecánico' },
        { k: 'centrifuga', nombre: 'Centrífuga' },
        { k: 'lector', nombre: 'Lector de placas' }
      ]
    },

    /* Diapositiva 4 · MHS: la IA se enchufa a las máquinas */
    mhs: {
      titulo: 'MHS: el enchufe universal entre la IA y el laboratorio.',
      morado: [0],                    /* «MHS:» */
      letra: 'Model Hardware Standard, un lenguaje común entre la IA y los aparatos.'
    },

    /* Diapositiva 5 · datos reales (sobre la escena 3D del laboratorio).
       antes: se tacha · despues: la cifra grande · desde/hasta: cuenta animada · socio: la fuente */
    cifras: {
      titulo: 'La IA ya está cambiando la ciencia',
      subtitulo: 'Datos publicados',
      golpes: [
        { desde: 0, hasta: 90, etiqueta: 'de los fármacos que llegan a ensayos clínicos nunca se aprueban', socio: 'Sun et al., Acta Pharmaceutica Sinica B (2022)' },
        { antes: '4–5 años', despues: '18 meses', etiqueta: 'para dar con un candidato a fármaco diseñado con IA', socio: 'Insilico Medicine · Nature Biotechnology (2024)' },
        { antes: '', despues: '200 millones', etiqueta: 'de estructuras de proteínas predichas por AlphaFold, Nobel de Química 2024', socio: 'AlphaFold Protein Structure Database · EMBL-EBI' }
      ],
      letraPequena: ''
    },

    /* Diapositiva 6 · cierre */
    accenture: { marca: 'Accenture', linea: 'implementa el MHS a sus clientes', invitacion: 'PREGÚNTANOS' }
  },

  menu: { titulo: '¿Qué te interesa?', sub: 'Señala un tema y te lo cuento' },

  /* QR del menú: lleva a la versión para móvil (movil.html publicada en GitHub Pages) */
  qr: {
    url: 'https://m-carreno-herraez.github.io/open-day/movil.html',
    imagen: 'qr-movil.svg',
    texto: 'Más aquí',
    sub: 'Escanea con la cámara'
  },

  /* Versión para móvil (movil.html) */
  movil: {
    titulo: '¿Qué te interesa?',
    sub: 'Toca un tema',
    gira: 'Gira el móvil para verlo en grande',
    volver: 'Temas'
  },

  /* ------------------------------------------------------------------ */
  temas: [
    {
      tecla: '1', titulo: '¿Qué es un agente de IA?', corto: '¿Qué es un agente de IA?', icono: 'agente', dur: '45 s',
      pasos: [
        'Entiende lo que le pides.',
        'Planifica los pasos.',
        'Actúa: da órdenes a las máquinas.',
        'Comprueba el resultado y, si algo falla, lo corrige.',
        'Entiende, planifica, actúa y comprueba. Una y otra vez.'
      ],
      notas: [
        'Un agente no solo contesta: recibe un encargo y lo lleva a cabo.',
        'Trabaja en cuatro pasos: entiende, planifica, actúa sobre las máquinas y comprueba el resultado.',
        'Si algo sale mal, lo detecta y lo corrige. Lo importante lo sigue decidiendo una persona.'
      ],
      preguntas: [
        { p: '¿Es lo mismo que un chatbot?', r: 'No. Un chatbot conversa; un agente además actúa: da órdenes a otros sistemas o máquinas y comprueba lo que pasa.' },
        { p: '¿Piensa por sí mismo?', r: 'Decide los pasos para cumplir tu encargo, pero dentro de los límites que le pones y con una persona al mando.' },
        { p: '¿Se puede equivocar?', r: 'Sí. Por eso comprueba cada resultado, las paradas de emergencia mandan sobre él y una persona aprueba lo importante.' }
      ]
    },
    {
      tecla: '2', titulo: 'El problema', corto: 'El problema', icono: 'problema', dur: '35 s',
      pasos: [
        'Cada máquina habla su propio idioma.',
        'Conectarlas cuesta semanas o meses de ingeniería.',
        'Y con cada máquina nueva, vuelta a empezar.'
      ],
      notas: [
        'Cada máquina, de cada fabricante, habla su propio idioma.',
        'Conectarlas entre sí cuesta semanas o meses de trabajo de ingeniería.',
        'Y cada máquina nueva obliga a empezar otra vez.'
      ],
      preguntas: [
        { p: '¿No existen ya estándares?', r: 'Sí, como SiLA 2 u OPC UA, y muchos laboratorios los usan. Lo nuevo es un idioma común pensado para que un agente de IA descubra y maneje las máquinas.' },
        { p: '¿Por qué cuesta tanto?', r: 'Porque hay que escribir y probar a mano un «traductor» para cada máquina, y en un laboratorio regulado, además, validarlo.' }
      ]
    },
    {
      tecla: '3', titulo: 'La idea', corto: 'La idea', icono: 'idea', dur: '40 s',
      pasos: [
        'Un idioma común entre la IA y las máquinas.',
        'El agente descubre qué máquinas hay y qué saben hacer.',
        'Y las maneja: da órdenes y lee respuestas.',
        'Lo presentó Anthropic en agosto de 2026. Está en fase de prueba.'
      ],
      notas: [
        'El MHS (Model Hardware Standard) es un idioma común entre los agentes de IA y las máquinas físicas.',
        'Con él, el agente descubre qué máquinas hay y qué saben hacer, y las maneja.',
        'Lo presentó Anthropic en agosto de 2026 y está en fase de prueba (research preview).'
      ],
      preguntas: [
        { p: '¿Qué significa MHS?', r: 'Model Hardware Standard: un estándar para que los modelos de IA trabajen con máquinas físicas.' },
        { p: '¿Ya se puede usar?', r: 'Está en fase de prueba (research preview). Si te interesa, te dejo el contacto y lo vemos.' },
        { p: '¿Qué es Anthropic?', r: 'La empresa que ha presentado el MHS. Accenture tiene una alianza con ella: el Accenture Anthropic Business Group.' }
      ]
    },
    {
      tecla: '4', titulo: 'El caso real', corto: 'El caso real', icono: 'caso', dur: '90 s', destacado: true, letraPequena: true,
      pasos: [
        'Un experimento real en Carnegie Mellon.',
        'Cuatro instrumentos funcionando en unas 8 horas, no en semanas.',
        'Le provocaron fallos a propósito. El agente los gestionó.',
        'Integrar una cámara nueva: de días a minutos.',
        'Recuperación automática de un láser: del 58 % al 99,3 %.',
        'Seis instrumentos conectados en menos de una semana.',
        ''
      ],
      notas: [
        'En Carnegie Mellon conectaron un robot de pipeteo, un lector de placas, un brazo robótico y cámaras, y lo tuvieron funcionando en unas 8 horas, frente a semanas.',
        'Le provocaron fallos a propósito (placa ausente, placa girada, cámara desconectada, parada de emergencia) y el agente los gestionó.',
        'Otros socios: Janelia integró una cámara en minutos; QuEra pasó del 58 % al 99,3 % en 700 pruebas; la Universidad de Washington conectó seis instrumentos en menos de una semana.'
      ],
      preguntas: [
        { p: '¿Qué experimento hacían en Carnegie Mellon?', r: 'Curvas dosis-respuesta: diluir un compuesto paso a paso y medir el efecto de cada concentración.' },
        { p: '¿Son datos fiables?', r: 'Los han comunicado los propios socios del piloto de Anthropic. No están verificados de forma independiente.' },
        { p: '¿Qué es una placa?', r: 'Una bandeja de plástico con muchos pocillos pequeños (por ejemplo, 96) donde se ponen las muestras.' }
      ]
    },
    {
      tecla: '5', titulo: 'Un laboratorio farmacéutico en acción', corto: 'Un laboratorio en acción', icono: 'laboratorio', dur: '60-90 s', lab: true,
      pasos: ['Clic en una máquina: provoca un fallo.'],
      pasosMovil: ['Toca una máquina para provocar un fallo.'],
      notas: [
        'Es una simulación con datos ficticios: un laboratorio de control de calidad comprobando un lote de paracetamol.',
        'El agente coordina siete equipos: pesa, disuelve, centrifuga y mide en el HPLC.',
        'Ahora provoco un fallo: mirad cómo lo detecta y lo corrige. La parada de emergencia solo la libera una persona.'
      ],
      preguntas: [
        { p: '¿Esto es real?', r: 'Es una simulación ilustrativa con datos ficticios. Los casos reales son los del tema 4.' },
        { p: '¿Qué es un HPLC?', r: 'Una máquina que separa los componentes de una muestra y mide cuánto hay de cada uno.' },
        { p: '¿Y si pasa algo que el agente no conoce?', r: 'Lo sensato es que pare y avise a una persona: por eso las paradas de seguridad mandan y alguien aprueba lo importante.' }
      ]
    },
    {
      tecla: '6', titulo: '¿Y la seguridad?', corto: '¿Y la seguridad?', icono: 'seguridad', dur: '45 s',
      pasos: [
        'La persona sigue al mando.',
        'Las paradas de emergencia mandan sobre la IA.',
        'Los resultados importantes los aprueba una persona.',
        'Todo queda registrado.',
        'Cada máquina solo hace lo que físicamente tiene permitido.'
      ],
      notas: [
        'La persona sigue al mando: el agente propone y ejecuta, pero no tiene la última palabra.',
        'Las paradas de emergencia mandan sobre la IA, y cada máquina solo puede hacer lo que físicamente tiene permitido.',
        'Los resultados importantes los aprueba alguien, y todo queda registrado.'
      ],
      preguntas: [
        { p: '¿Y si la IA se equivoca o hace algo raro?', r: 'No puede saltarse los límites físicos de cada máquina ni las paradas de emergencia, que mandan sobre ella.' },
        { p: '¿Quién responde del resultado?', r: 'La persona que lo aprueba, como hoy. Y queda registrado quién aprobó qué.' },
        { p: '¿Sirve en un entorno regulado?', r: 'Para eso hacen falta gobierno, validación y seguridad: es justo una de las cosas que aporta Accenture.' }
      ]
    },
    {
      tecla: '7', titulo: 'Por qué Accenture', corto: 'Por qué Accenture', icono: 'accenture', dur: '40 s',
      pasos: [
        'Conocemos los laboratorios y la calidad en ciencias de la vida.',
        'Alianza con Anthropic: el Accenture Anthropic Business Group, desde diciembre de 2025.',
        'Nos integramos con lo que ya tienes, sin atarte a una tecnología.',
        'Gobierno, validación y seguridad para entornos regulados. De uno a muchos laboratorios.',
        ''
      ],
      pilares: ['Laboratorios y calidad', 'Alianza con Anthropic', 'Integración', 'Gobierno y escala'],
      notas: [
        'Conocemos los laboratorios y la calidad en ciencias de la vida.',
        'Tenemos una alianza con Anthropic: el Accenture Anthropic Business Group, creado en diciembre de 2025.',
        'Nos integramos con lo que el laboratorio ya tiene (su LIMS, SiLA 2, OPC UA), con gobierno, validación y seguridad, y escalamos de un laboratorio a muchos.'
      ],
      preguntas: [
        { p: '¿Tengo que cambiar mis máquinas o mi LIMS?', r: 'No es la idea: nos integramos con lo que ya tienes, sin atarte a una única tecnología.' },
        { p: '¿Cuánto cuesta?', r: 'Depende de cada laboratorio. Lo mejor es hablarlo con calma: te dejo el contacto.' },
        { p: '¿Ya lo estáis haciendo?', r: 'Usa solo el mensaje aprobado del tema 8.' }
      ]
    },
    {
      tecla: '8', titulo: 'Lo que estamos haciendo', corto: 'Qué hacemos · Contacto', icono: 'contacto', dur: '20 s',
      pasos: ['Pregúntame.'],
      notas: [
        'Cuenta solo el mensaje aprobado (está en la pantalla).',
        'Si le interesa para su laboratorio: que escanee el QR o te deje su contacto.',
        'Cierra con una invitación: «Pregúntame lo que quieras».'
      ],
      preguntas: [
        { p: '¿Ya lo tenéis funcionando en algún cliente?', r: 'Responde solo con el mensaje aprobado. Sin nombres de clientes ni cifras.' },
        { p: '¿Con quién hablo después?', r: 'El contacto de la pantalla (o el QR).' }
      ]
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Laboratorio simulado (tema 5 y postal 3 del escaparate) */
  lab: {
    aviso: 'Simulación ilustrativa con datos ficticios',
    nombres: {
      lims: 'LIMS', entrada: 'Estación de entrada', balanza: 'Balanza', pipeteador: 'Robot de pipeteo',
      ultrasonidos: 'Baño de ultrasonidos', centrifuga: 'Centrífuga', hplc: 'HPLC', brazo: 'Brazo robótico'
    },
    pasos: {
      lims: 'Leyendo la orden de trabajo',
      entrada: 'La muestra sale de la estación de entrada',
      codigo: 'Comprobando el código de la muestra',
      aBalanza: 'El brazo lleva la muestra a la balanza',
      pesar: 'Pesando la muestra',
      pipetear: 'Añadiendo disolvente',
      ultrasonidos: 'Disolviendo con ultrasonidos',
      centrifuga: 'Separando los sólidos en la centrífuga',
      vial: 'Preparando el vial',
      hplc: 'Midiendo el principio activo en el HPLC',
      fin: 'Resultado listo. Lo aprueba una persona.'
    },
    fallos: {
      entrada: { boton: 'Tapar el código de barras', detecta: 'Fallo: algo tapa el código de barras', corrige: 'El brazo gira el tubo y lo lee' },
      balanza: { boton: 'Abrir la puerta de la balanza', detecta: 'Fallo: la puerta de la balanza está abierta', corrige: 'El brazo cierra la puerta' },
      pipeteador: { boton: 'Quitar la punta de la pipeta', detecta: 'Fallo: la pipeta se ha quedado sin punta', corrige: 'Coge una punta nueva' },
      ultrasonidos: { boton: 'Vaciar el baño', detecta: 'Fallo: falta agua en el baño', corrige: 'Rellenando el baño' },
      centrifuga: { boton: 'Quitar el contrapeso', detecta: 'Fallo: la centrífuga vibra', corrige: 'El brazo coloca el contrapeso' },
      hplc: { boton: 'Meter aire en el HPLC', detecta: 'Fallo: hay aire en la bomba del HPLC', corrige: 'Purga la bomba y repite' },
      brazo: { boton: 'Parada de emergencia', detecta: 'Parada de emergencia: el agente se detiene', corrige: 'Solo una persona puede liberarla' }
    },
    resuelto: 'Resuelto. Sigue el análisis.',
    liberada: 'Liberada por una persona. Continúa.',
    resultado: { titulo: 'Resultado: conforme', detalle: '99,2 % de lo declarado', pide: 'Lo aprueba una persona', boton: 'Aprobar', aprobado: 'Aprobado y registrado' }
  },

  /* Escena 3D del caso real (tema 4) */
  real: {
    etiquetas: { pipeteo: 'Robot de pipeteo', lector: 'Lector de placas', brazo: 'Brazo robótico', camaras: 'Cámaras' },
    fallos: ['Placa ausente', 'Placa girada', 'Cámara desconectada', 'Parada de emergencia'],
    detectado: 'Detectado',
    gestionado: 'Gestionado',
    piloto: 'Piloto del MHS de Anthropic',
    habitual: 'Lo habitual', conAgente: 'Con el agente', semanas: 'semanas', horas: '≈ 8 horas',
    otros: 'Otros socios del piloto',
    tarjetas: [
      { socio: 'HHMI Janelia', antes: 'días', despues: 'minutos', que: 'integrar una cámara nueva' },
      { socio: 'QuEra', desde: 58, hasta: 99.3, que: 'recuperación automática de un láser', pruebas: 700 },
      { socio: 'Universidad de Washington', cifra: '6', que: 'instrumentos en menos de una semana', extra: 'con drivers escritos desde cero' }
    ]
  },

  /* Teclas (ayuda en pantalla y chuleta) */
  teclas: [
    ['1 – 8', 'Abrir un tema'],
    ['→  ·  Espacio  ·  AvPág', 'Avanzar (en el escaparate: siguiente diapositiva)'],
    ['←  ·  RePág', 'Retroceder (en el escaparate: diapositiva anterior)'],
    ['M', 'Menú de temas (también el botón de las tres rayas)'],
    ['E', 'Escaparate'],
    ['B', 'Pantalla en negro (cualquier tecla vuelve)'],
    ['F', 'Pantalla completa'],
    ['P', 'Vista de presentador'],
    ['H', 'Esta ayuda']
  ],
  escaparateNotas: [
    'Funciona solo, en bucle. No hace falta tocar nada.',
    '→ / ← (o un clic) pasan de diapositiva a mano; el bucle se detiene hasta 90 s sin tocar nada. M abre el menú.',
    'Si alguien se queda mirando: «¿Te cuento cómo funciona?». El QR del menú le lleva los 8 temas a su móvil.',
    'Lo que más impresiona: 4 (el caso real) y 5 (el laboratorio con fallos en directo).'
  ]
};
