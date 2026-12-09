# Laboratorio autónomo

## Puesto de información (pantalla grande)

`public/presentacion.html` es la versión para el puesto: un **escaparate** que funciona solo en bucle y
**8 temas a demanda** que se lanzan con el teclado. Funciona con **doble clic** (file://), sin internet
y sin servidor.

| Archivo | Para qué |
|---|---|
| `public/presentacion.html` | Pantalla grande. `F` pantalla completa · `H` ayuda de teclas |
| `public/presentador.html` | Vista de presentador (se abre con `P` desde la pantalla grande) |
| `public/chuleta.html` | Chuleta imprimible (A4) |
| `public/presentacion/contenido.js` | **Todos los textos** (pantallas, notas, preguntas, chuleta) |
| `public/movil.html` | **Versión móvil** (la del QR): menú de 8 temas; tocar, deslizar o girar el móvil |
| `public/qr-movil.svg` | QR que abre `movil.html` publicada. Sale en el menú y en el tema 8 |
| `public/qr.png` | Si existe, sustituye al QR del tema 8 (no se incluye) |

Para rellenar el tema 8, cambia `pendientes.mensaje` y `pendientes.contacto` en `contenido.js`.
Los textos de la presentación inicial (escaparate) están en `escaparate` dentro de `contenido.js`,
marcados con `PLACEHOLDER`. En el escaparate, `→` / `←` pasan de diapositiva a mano.

### Publicación (GitHub Pages)

Cada push a `main` publica `public/` en la rama `gh-pages` (`.github/workflows/pages.yml`):

- Móvil (QR): https://m-carreno-herraez.github.io/open-day/movil.html
- Pantalla grande: https://m-carreno-herraez.github.io/open-day/presentacion.html

Si cambias la dirección, regenera el QR (por ejemplo `npx qrcode -t svg -o public/qr-movil.svg "<url>"`)
y actualiza `qr.url` en `contenido.js`.
La escena 3D del caso real usa una copia local de three.js (`presentacion/vendor/three.min.js`, licencia MIT).

Demo interactiva: un agente coordina un laboratorio de control de calidad (LIMS, balanza, pipeteo,
ultrasonidos, centrífuga, HPLC, brazo robótico). Es el contenido de `Laboratorio autónomo.html`,
separado en piezas.

```
npm start        # http://localhost:1000   (PORT=8080 npm start para otro puerto)
npm run dev      # igual, reiniciando el servidor al editar server.js
```

Sin dependencias: solo Node ≥ 18. Los módulos ES necesitan servirse por HTTP (no funcionan abriendo
`index.html` con doble clic), de ahí el servidor.

## Estructura

```
server.js                 servidor estático (aquí irán las rutas /api/* del agente real)
public/
  index.html              maquetación + escena SVG (sin lógica)
  css/styles.css          estilos
  js/
    main.js               arranque: eventos globales, primer plano rasterizado, bucle de animación
    content.js            TEXTOS: nombres, tooltips, fichas de equipos, plan, resultado, resumen
    state.js              estado de la escena (S, O), cámara y estado de ejecución compartido (R)
    dom.js                referencias al DOM/SVG
    anim.js               tweens, destellos en los cables, cinemática inversa del brazo
    render.js             pinta el estado (S, O) en el SVG en cada frame
    idle.js               temporizador de inactividad (vuelve al modo reposo)
    util.js               helpers

    lab/                  EL LABORATORIO: máquinas y su comportamiento
      bus.js              send(dispositivo, orden): envía una orden y recibe la respuesta
      status.js           LEDs, alertas, "equipo hecho" y FAULTS (fallos que provoca el visitante)
      arm.js              movimientos del brazo + parada de emergencia
      routines.js         rutinas de cada equipo (pesar, sonicar, centrifugar, inyectar...)
      scene.js            reiniciar la escena

    agent/                EL AGENTE: lo que se sustituirá por el agente real
      protocol.js         runSeq(): el protocolo paso a paso (hoy, un guion fijo)
      context.js          newCtx(): lo que el agente puede hacer — say, send, wait, human, tw
      session.js          la conversación con el visitante y el modo reposo

    ui/                   INTERFAZ
      chat.js             burbujas, botones de respuesta, estado del agente
      orders.js           panel «Órdenes del agente»
      info.js             ficha de cada máquina, zoom y botón de provocar fallos
```

## Dónde editar qué

| Quiero cambiar…                          | Archivo                      |
|------------------------------------------|------------------------------|
| Un texto, una ficha de equipo, el plan   | `js/content.js`              |
| Lo que dice el agente en cada paso       | `js/agent/protocol.js`       |
| El diálogo con el visitante              | `js/agent/session.js`        |
| Cómo se comporta o falla una máquina     | `js/lab/routines.js`         |
| Qué fallos se pueden provocar            | `js/lab/status.js` (FAULTS)  |
| Colores, tamaños, maquetación            | `css/styles.css`             |
| Dibujo de las máquinas                   | `index.html` (SVG)           |

## Hacia el agente real

El agente ya está aislado en `js/agent/`, y solo toca el laboratorio a través de `ctx`
(`agent/context.js`): `say`, `send`, `human`, `wait`, `tw`.

Lo que **todavía no** está desacoplado: `protocol.js` y `lab/routines.js` mezclan las órdenes
(`c.send('balanza', 'pesar la muestra')`) con la animación (`c.tw({ balDoor:0 })`), y los fallos
están escritos dentro del guion. Un agente real no puede ser un guion, así que el siguiente paso es:

1. Que cada máquina exponga una orden (`pesar`, `centrifugar`...) que ejecute su animación y
   devuelva un resultado, incluido el fallo si lo hay (`lab/routines.js` ya tiene casi todo).
2. Que el agente solo emita órdenes y reaccione a las respuestas.
3. Que ese bucle viva en el servidor (ruta `/api/...` en `server.js`, con la clave del modelo en
   una variable de entorno) y el navegador reciba los eventos por SSE/WebSocket.

## Notas

- Las fuentes se cargan de Google Fonts; para un puesto sin internet, descárgalas a `public/fonts/`
  y apunta el `<link>` de `index.html` a ellas.
- El archivo original `Laboratorio autónomo.html` no se ha modificado.
