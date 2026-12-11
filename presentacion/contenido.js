/* ==========================================================================
   TEXTOS DEL PUESTO
   Todo lo que se ve en pantalla, en la chuleta y en la vista de presentador
   sale de aquí. Para cambiar un texto, cámbialo solo en este archivo.
   ========================================================================== */
window.CONTENIDO = {

  /* Tema 8: mensaje principal y puntos que salen en pantalla (si un texto empieza por «[», sale como hueco pendiente) */
  pendientes: {
    mensaje: 'Conectamos tu laboratorio a la IA, de forma segura y a escala.',
    puntos: [
      'Integración con tus equipos y sistemas actuales',
      'Validación y seguridad para entornos regulados',
      'De un laboratorio a toda tu red'
    ],
    contacto: 'Alejandro Vázquez Delgado · alejandro.a.vazquez@accenture.com'
  },

  /* Ficha de contacto del tema 8. Si la foto no existe, salen las iniciales. */
  contacto: {
    nombre: 'Alejandro Vázquez Delgado',
    area: 'Supply Chain & Engineering – Labs',
    email: 'alejandro.a.vazquez@accenture.com',
    foto: 'img/alejandro-vazquez.png'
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
      meta: 'Pacientes'
    },

    /* Diapositiva 3 · laboratorio visto desde arriba: la IA maneja las máquinas */
    fronteras: {
      titulo: 'La IA cada vez tiene menos fronteras',
      morado: [5, 6],                 /* «menos fronteras» */
      sub: 'Ya controla máquinas de manera completamente autónoma. Faltaba dirigirlos de manera organizada.',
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
      titulo: 'La solución: MHS, un enchufe universal entre la IA y las máquinas.',
      morado: [2],                    /* «MHS,» */
      letra: 'Model Hardware Standard: tú le das el protocolo en lenguaje natural y la IA controla cualquier aparato.'
    },

    /* Diapositiva 5 · datos reales (sobre la escena 3D del laboratorio).
       intro: frase que sale antes de la cifra (y en el resumen final) · antes: se tacha · despues: la cifra grande
       desde/hasta: cuenta animada · socio: la fuente */
    cifras: {
      titulo: 'El MHS ya está cambiando la ciencia',
      subtitulo: 'Resultados del piloto',
      golpes: [
        { intro: 'Configurar un laboratorio automatizado', antes: '5 semanas', despues: '8 horas', etiqueta: 'con el MHS al mando', socio: 'Carnegie Mellon · piloto del MHS de Anthropic' },
        { intro: 'Imprevistos durante el experimento', desde: 0, hasta: 100, etiqueta: 'detectados y gestionados por la IA', socio: 'Carnegie Mellon · piloto del MHS de Anthropic' },
        { intro: 'Fallos corregidos automáticamente', desde: 58, hasta: 99.3, etiqueta: 'frente al 58 % sin IA', socio: 'QuEra · piloto del MHS de Anthropic · 700 pruebas' }
      ],
      letraPequena: 'Datos del piloto MHS comunicados por sus socios.'
    },

    /* Diapositiva 6 · cierre */
    accenture: { marca: 'Accenture', linea: 'implementa el MHS a sus clientes', invitacion: 'PREGÚNTANOS' }
  },

  menu: { titulo: '¿Qué te interesa?', sub: '' },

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
    /* aviso destacado en los temas con «girar: true» (caso real y laboratorio) */
    giraFuerte: 'Gira el móvil: en horizontal se ve mucho mejor',
    /* temas con «mas»: botón para bajar al contenido ampliado */
    saberMas: 'Saber más',
    volver: 'Temas'
  },

  /* ------------------------------------------------------------------ */
  temas: [
    {
      tecla: '1', titulo: '¿Qué es un agente de IA?', corto: '¿Qué es un agente de IA?', icono: 'agente', desc: 'IA que ejecuta objetivos de forma autónoma', dur: '45 s',
      pasos: [
        'Un agente de IA recibe un objetivo en lenguaje natural, sin programar.',
        'Lo descompone en tareas y decide el orden de ejecución.',
        'Ejecuta cada tarea operando directamente sistemas y equipos.',
        'Verifica cada resultado y corrige las desviaciones.',
        'Interpreta, planifica, ejecuta y verifica, bajo supervisión humana.'
      ],
      notas: [
        'Un agente de IA es un sistema que recibe un objetivo y lo lleva a cabo de forma autónoma: decide los pasos, utiliza herramientas y equipos, y evalúa el resultado.',
        'Se le habla en lenguaje natural: le das el objetivo o el protocolo como se lo darías a un compañero, sin programar.',
        'A diferencia de un asistente conversacional, no se limita a responder: actúa sobre sistemas reales, desde software hasta instrumentos de laboratorio.',
        'Trabaja en un ciclo de interpretar, planificar, ejecutar y verificar; ante una desviación, replanifica. Las decisiones críticas siguen requiriendo aprobación humana.'
      ],
      preguntas: [
        { p: '¿En qué se diferencia de un chatbot?', r: 'Un chatbot genera respuestas. Un agente, además, ejecuta acciones sobre otros sistemas o equipos y comprueba su efecto.' },
        { p: '¿Y de la automatización tradicional?', r: 'La automatización tradicional sigue un guion fijo y se detiene ante cualquier imprevisto. Un agente adapta el plan cuando cambian las condiciones.' },
        { p: '¿Hay que saber programar?', r: 'No. Se le da el objetivo o el protocolo en lenguaje natural, y el agente lo convierte en pasos y en órdenes para cada equipo.' },
        { p: '¿Toma decisiones por su cuenta?', r: 'Decide cómo cumplir el objetivo, siempre dentro de los límites definidos y con una persona responsable de aprobar lo relevante.' },
        { p: '¿Puede cometer errores?', r: 'Sí. Por eso verifica cada resultado, las paradas de emergencia prevalecen sobre él y las decisiones críticas requieren aprobación humana.' }
      ],
      /* Contenido ampliado: en el puesto se abre con la rueda del ratón o ↓; en el móvil, deslizando hacia abajo */
      mas: {
        titulo: 'Agentes de IA',
        secciones: [
          { t: '¿Qué es?',
            p: 'Un agente de IA es un sistema que combina un modelo de lenguaje con herramientas. A partir de un objetivo, razona qué pasos dar, usa esas herramientas para ejecutarlos y revisa el resultado hasta completar la tarea, sin que una persona tenga que indicarle cada paso.' },
          { t: 'Comunicación con el agente',
            p: 'En lenguaje natural, como a un compañero. Le das el objetivo o el protocolo, por ejemplo: «Prepara una dilución seriada del compuesto en ocho concentraciones y mide la absorbancia de cada pocillo». El agente lo traduce en pasos y en órdenes para cada máquina, y te pregunta si algo no está claro.' },
          { t: 'De qué se compone',
            lista: [
              ['Modelo', 'Razona, interpreta el objetivo y decide el siguiente paso.'],
              ['Herramientas', 'Las acciones que puede realizar: consultar el LIMS, mover un brazo robótico, leer un sensor o lanzar un análisis.'],
              ['Contexto', 'La información de la que parte: protocolos, historial del experimento y estado de cada equipo.'],
              ['Límites', 'Permisos, rangos seguros de cada máquina, paradas de emergencia y aprobaciones humanas.']
            ] },
          { t: 'Diferencias con otros sistemas',
            lista: [
              ['Chatbot', 'Responde preguntas, pero no actúa sobre ningún sistema.'],
              ['Automatización tradicional', 'Ejecuta un guion fijo y se detiene ante cualquier imprevisto.'],
              ['Agente de IA', 'Persigue un objetivo: actúa, comprueba el resultado y adapta el plan si algo cambia.']
            ] },
          { t: 'Un ejemplo en el laboratorio',
            p: 'Encargo: «Analiza este lote de paracetamol». El agente lee la orden en el LIMS, planifica la pesada, la disolución y la medida, y opera cada equipo. Si detecta que la pipeta se ha quedado sin punta, coloca una nueva y repite el paso. Al final entrega el resultado para que una persona lo apruebe.' },
          { t: 'Interacción humana',
            p: 'El agente no sustituye el criterio científico. Trabaja dentro de los permisos que se le conceden, las paradas de emergencia prevalecen sobre él, las decisiones críticas requieren aprobación humana y cada acción queda registrada.' },
          { t: 'Un caso real',
            p: 'En el piloto del MHS, Carnegie Mellon provocó seis fallos a propósito: placa ausente, placa girada, lector ocupado, cámara desconectada, equipo inaccesible y parada de emergencia. El sistema los bloqueó todos antes de que se moviera ninguna máquina.' }
        ]
      }
    },
    {
      /* Los 3 primeros pasos son la escena del problema; del 4.º en adelante, la del MHS */
      tecla: '2', titulo: 'El problema y el MHS', corto: 'El problema y el MHS', icono: 'idea', desc: 'Máquinas aisladas y el estándar que las une', dur: '75 s',
      pasos: [
        'Cada máquina habla su propio idioma.',
        'Conectarlas cuesta semanas o meses de ingeniería.',
        'Y con cada máquina nueva, vuelta a empezar.',
        'La solución: el MHS, un idioma común entre la IA y las máquinas.',
        'El agente descubre qué máquinas hay y qué saben hacer.',
        'Tú le das el protocolo en lenguaje natural y él maneja las máquinas.',
        'Lo presentó Anthropic en agosto de 2026. Está en fase de prueba.'
      ],
      notas: [
        'Cada máquina, de cada fabricante, habla su propio idioma. Conectarlas entre sí cuesta semanas o meses de ingeniería.',
        'Y cada máquina nueva obliga a empezar otra vez.',
        'La solución es el MHS (Model Hardware Standard): un idioma común entre los agentes de IA y las máquinas físicas.',
        'Con él, el agente descubre qué máquinas hay y qué saben hacer. Tú solo le das el protocolo en lenguaje natural, como a un compañero, y él lo traduce en órdenes para cada máquina.',
        'Lo presentó Anthropic en agosto de 2026 y está en fase de prueba (research preview).'
      ],
      preguntas: [
        { p: '¿No existen ya estándares?', r: 'Sí, como SiLA 2 u OPC UA, y muchos laboratorios los usan. Lo nuevo es un idioma común pensado para que un agente de IA descubra y maneje las máquinas.' },
        { p: '¿Por qué cuesta tanto?', r: 'Porque hay que escribir y probar a mano un «traductor» para cada máquina, y en un laboratorio regulado, además, validarlo.' },
        { p: '¿Cómo se le dice qué hacer?', r: 'En lenguaje natural: le das el protocolo o el objetivo y el agente lo convierte en órdenes para cada máquina. No hace falta programar.' },
        { p: '¿Qué significa MHS?', r: 'Model Hardware Standard: un estándar para que los modelos de IA trabajen con máquinas físicas.' },
        { p: '¿Ya se puede usar?', r: 'Está en fase de prueba (research preview). Si te interesa, te dejo el contacto y lo vemos.' },
        { p: '¿Qué es Anthropic?', r: 'La empresa que ha presentado el MHS. Accenture tiene una alianza con ella: el Accenture Anthropic Business Group.' }
      ]
    },
    {
      /* Los seis experimentos publicados por Anthropic. Cada tarjeta enlaza a su apartado del anuncio (url + '#' + id). */
      tecla: '3', titulo: 'Más sobre el MHS', corto: 'Más sobre el MHS', icono: 'experimentos', desc: 'Los 6 experimentos publicados del piloto', dur: '30 s', sinRotulo: true, movilSinLienzo: true,
      pasos: ['Seis experimentos publicados del piloto del MHS.'],
      pasosMovil: ['Seis experimentos publicados del piloto. Toca uno para leerlo.'],
      notas: [
        'Anthropic publicó en agosto de 2026 seis experimentos de los socios del piloto: Genentech, Universidad de Washington, Carnegie Mellon, HHMI Janelia, QuEra y Tetsuwan Scientific.',
        'Cada tarjeta abre el experimento en la web de Anthropic.',
        'Los más llamativos: Carnegie Mellon (unas 8 horas frente a varias semanas) y QuEra (99,3 % de éxito en 700 pruebas).'
      ],
      preguntas: [
        { p: '¿Dónde puedo leerlos?', r: 'En el anuncio de Anthropic «Previewing the Model Hardware Standard»: cada experimento tiene su apartado. Desde el móvil, escanea el QR y entra en el tema 3.' },
        { p: '¿Son datos verificados?', r: 'Los publican los propios socios del piloto en la web de Anthropic. Son pruebas de concepto, no estudios independientes.' }
      ],
      url: 'https://www.anthropic.com/news/model-hardware-standard-research-preview',
      fuente: 'Fuente: Anthropic · «Previewing the Model Hardware Standard» (27 de agosto de 2026)',
      leer: 'Leer el experimento',
      experimentos: [
        { id: 'genentech', socio: 'Genentech', titulo: 'Automatizar un ensayo de proteínas', resumen: 'Prueba de concepto del ensayo BCA coordinando un robot de pipeteo, un brazo robótico y un lector de placas.', dato: '' },
        { id: 'university-of-washington-baker-and-pinglay-labs', socio: 'Universidad de Washington', titulo: 'Agentes de IA en la mesa del laboratorio', resumen: 'Panel remoto de los instrumentos, una PCR supervisada por un agente y un brazo robótico coordinado con el pipeteador.', dato: '6 instrumentos conectados en menos de una semana' },
        { id: 'carnegie-mellon-university', socio: 'Carnegie Mellon', titulo: 'Curvas dosis-respuesta automatizadas', resumen: 'Un agente coordina pipeteador, lector de placas, brazo robótico y cámaras repartidos en tres ordenadores incompatibles.', dato: '≈ 8 horas frente a varias semanas' },
        { id: 'hhmi-janelia', socio: 'HHMI Janelia', titulo: 'Microscopía más rápida', resumen: 'Unifica un equipo de microscopía que dependía de siete programas de distintos fabricantes.', dato: 'De 7 pasos a 1 clic para empezar un experimento' },
        { id: 'quera-computing', socio: 'QuEra Computing', titulo: 'Láseres de un ordenador cuántico', resumen: 'El agente crea un controlador que recupera el ajuste del láser sin intervención humana.', dato: '99,3 % de éxito en 700 pruebas' },
        { id: 'tetsuwan-scientific', socio: 'Tetsuwan Scientific', titulo: 'PCR para medir la contaminación', resumen: 'Integra el MHS en su laboratorio automatizado para estudiar la contaminación del arroyo San Pedro (California).', dato: '' }
      ]
    },
    {
      tecla: '4', titulo: 'El caso real', corto: 'El caso real', icono: 'caso', desc: 'Resultados del piloto en Carnegie Mellon', dur: '90 s', letraPequena: true, girar: true, autoSeg: 9,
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
      tecla: '5', titulo: 'Un laboratorio farmacéutico en acción', corto: 'Un laboratorio en acción', icono: 'laboratorio', desc: 'Simulación interactiva con gestión de incidencias', dur: '60-90 s', lab: true, girar: true,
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
      tecla: '6', titulo: '¿Y la seguridad?', corto: '¿Y la seguridad?', icono: 'seguridad', desc: 'Control humano y trazabilidad completa', dur: '45 s',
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
      tecla: '7', titulo: 'Por qué Accenture', corto: 'Por qué Accenture', icono: 'accenture', desc: 'Sector regulado y alianza con Anthropic', dur: '40 s',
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
        { p: '¿Ya lo estáis haciendo?', r: 'Responde con el mensaje del tema 8. Sin nombres de clientes ni cifras.' }
      ]
    },
    {
      tecla: '8', titulo: 'Contacto', corto: 'Contacto', icono: 'contacto', movilSinLienzo: true, desc: 'Nuestra propuesta y cómo hablar con nosotros', dur: '20 s',
      pasos: ['Contáctanos.'],
      notas: [
        'Cuenta el mensaje de la pantalla: conectamos el laboratorio a la IA, con seguridad y a escala.',
        'Si le interesa para su laboratorio: que apunte el email de la pantalla o te deje su contacto.',
        'Cierra con una invitación: «Pregúntame lo que quieras».'
      ],
      preguntas: [
        { p: '¿Ya lo tenéis funcionando en algún cliente?', r: 'Responde con el mensaje de la pantalla. Sin nombres de clientes ni cifras.' },
        { p: '¿Con quién hablo después?', r: 'Con Alejandro Vázquez Delgado, de Supply Chain & Engineering – Labs. Sus datos están en la pantalla.' }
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
