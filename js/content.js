export const NAMES = { agente:'Agente', lims:'LIMS', entrada:'Estación de entrada', balanza:'Balanza', pipeteador:'Robot de pipeteo',
  ultrasonidos:'Baño de ultrasonidos', centrifuga:'Centrífuga', hplc:'HPLC', brazo:'Brazo robótico', visitante:'Visitante' };
export const TIPS = { agente:'Agente de IA', lims:'LIMS (registro del laboratorio)', entrada:'Estación de entrada de muestras', balanza:'Balanza analítica',
  pipeteador:'Robot de pipeteo', ultrasonidos:'Baño de ultrasonidos', centrifuga:'Centrífuga', hplc:'HPLC (cromatógrafo de líquidos)',
  brazo:'Brazo robótico', estabilidad:'Cámaras de estabilidad', campana:'Campana de extracción', hplcB:'Batería de HPLC',
  uvvis:'Espectrofotómetro UV-Vis', disolutor:'Disolutor', kf:'Valorador Karl Fischer y pH-metro', balanzaB:'Puesto de pesada y documentación',
  micro:'Laboratorio de microbiología', puesto:'Puesto de revisión', vidrio:'Material de vidrio' };
export const INFO = {
  agente:{ t:'Agente de IA', d:'Es el programa que coordina el laboratorio. Lee la orden de trabajo, planifica los pasos, da las órdenes a cada máquina y reacciona si algo falla. Las decisiones importantes las aprueba una persona.', box:[720,50,160,90], mhs:false },
  lims:{ t:'LIMS', d:'Es el sistema donde el laboratorio registra las muestras, los análisis y los resultados. El agente lee aquí qué hay que hacer y aquí deja el resultado cuando una persona lo aprueba.', box:[1256,156,288,188] },
  entrada:{ t:'Estación de entrada de muestras', d:'Guarda los tubos con las muestras preparadas y entrega el que se le pide. Su lector comprueba el código de barras para asegurar que es el lote correcto.', box:[236,480,124,170] },
  balanza:{ t:'Balanza analítica', d:'Pesa con una precisión de una diezmilésima de gramo. La urna de cristal evita que las corrientes de aire alteren la lectura.', box:[350,496,140,150] },
  pipeteador:{ t:'Robot de pipeteo', d:'Mide y reparte volúmenes muy pequeños de líquido con una precisión que a mano sería muy difícil. Usa una punta desechable en cada paso para no contaminar.', box:[485,390,290,256] },
  ultrasonidos:{ t:'Baño de ultrasonidos', d:'Las vibraciones del agua ayudan a que el principio activo del comprimido se disuelva por completo en el disolvente.', box:[776,556,124,94] },
  centrifuga:{ t:'Centrífuga', d:'Gira a miles de revoluciones por minuto para separar los restos sólidos del comprimido. Necesita estar equilibrada: por eso siempre lleva un tubo de contrapeso.', box:[890,440,160,210] },
  hplc:{ t:'HPLC (cromatógrafo de líquidos)', d:'Separa los componentes de la muestra y mide cuánto paracetamol contiene. El resultado aparece como un pico en el cromatograma.', box:[1050,420,370,230] },
  brazo:{ t:'Brazo robótico', d:'Lleva los tubos y viales de una máquina a otra. No decide nada por sí mismo: hace lo que le pide el agente, y su parada de emergencia siempre manda.' },
  estabilidad:{ t:'Cámaras de estabilidad', d:'Guardan muestras de cada lote durante meses a 25 °C y 60 % de humedad para comprobar que el medicamento se conserva bien con el tiempo.', box:[8,120,218,560], decor:true },
  campana:{ t:'Campana de extracción', d:'Aspira los vapores de los disolventes para que el personal pueda manipularlos con seguridad.', box:[234,104,236,360], decor:true, mhs:false },
  hplcB:{ t:'Batería de HPLC', d:'Más cromatógrafos para los otros análisis del día. El agente puede repartir el trabajo entre ellos según estén libres.', box:[490,320,240,150], decor:true },
  uvvis:{ t:'Espectrofotómetro UV-Vis', d:'Mide cuánta luz absorbe una muestra para calcular su concentración. Se usa en muchas pruebas rápidas de identificación.', box:[780,405,124,64], decor:true },
  disolutor:{ t:'Disolutor', d:'Comprueba cómo se disuelve un comprimido en condiciones parecidas a las del estómago: vasos a 37 °C con paletas que giran.', box:[904,344,156,124], decor:true },
  kf:{ t:'Valorador Karl Fischer y pH-metro', d:'El valorador mide cuánta agua contiene una muestra; el pH-metro, su acidez.', box:[1068,326,174,142], decor:true },
  balanzaB:{ t:'Puesto de pesada y documentación', d:'Otra balanza para pesadas manuales, una impresora de etiquetas y un portátil para consultar procedimientos.', box:[1278,388,288,82], decor:true, mhs:false },
  micro:{ t:'Laboratorio de microbiología', d:'Al otro lado del cristal se comprueba que los medicamentos estén libres de microorganismos.', box:[480,86,770,250], decor:true, mhs:false },
  puesto:{ t:'Puesto de revisión', d:'Desde aquí el personal del laboratorio revisa los resultados que propone el agente antes de aprobarlos.', decor:true, nozoom:true, mhs:false },
  vidrio:{ t:'Material de vidrio', d:'Matraces y vasos para preparar disoluciones a mano cuando hace falta.', decor:true, nozoom:true, mhs:false }
};
export const PLAN = '<ol class="plan"><li>Leer la orden de trabajo en el LIMS.</li><li>Sacar la muestra y comprobar su código.</li><li>Pesarla en la balanza.</li><li>Añadir disolvente con el robot de pipeteo.</li><li>Disolverla en el baño de ultrasonidos.</li><li>Separar los restos sólidos en la centrífuga.</li><li>Preparar el vial y medirlo en el HPLC.</li><li>Calcular el resultado y pedirte que lo apruebes.</li></ol>';
export const RESULT = '<div class="result"><p class="r-title">Paracetamol 500 mg comprimidos</p><p class="r-sub">Lote PCM-26-041</p><dl>' +
  '<div><dt>Paracetamol por comprimido</dt><dd>496 mg</dd></div>' +
  '<div><dt>Respecto a lo declarado</dt><dd>99,2 %</dd></div>' +
  '<div><dt>Límites aceptados</dt><dd>entre 95,0 y 105,0 %</dd></div>' +
  '<div><dt>Impurezas</dt><dd>Por debajo del límite</dd></div></dl>' +
  '<p class="verdict">Conforme</p><p class="fict">Datos ficticios para esta demostración</p></div>';
export const SUMMARY = '<div class="summary"><p class="s-title">Lo que acabas de ver</p><ul>' +
  '<li><span>🧠</span><span><b>El agente planifica y reacciona.</b> Ha coordinado siete equipos y ha resuelto los fallos sobre la marcha.</span></li>' +
  '<li><span>🔌</span><span><b>Las máquinas hablan un idioma común.</b> Equipos de fabricantes distintos reciben órdenes de la misma forma.</span></li>' +
  '<li><span>✋</span><span><b>Las personas siguen al mando.</b> Las paradas de seguridad mandan sobre el agente, el resultado lo aprueba alguien y todo queda registrado.</span></li>' +
  '</ul></div>';
