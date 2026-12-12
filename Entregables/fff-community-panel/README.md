# FFF · Comunidad

Un community panel de Deska para el equipo de FFF: una sala compartida con un
reto de la semana (votación) y un muro de mensajes cortos con reacciones.
No necesita servidor, red ni cuenta propia: Deska aloja la sala y la sincroniza
entre las personas que entran.

## Archivos

- `panel.json` — manifiesto: id, nombre, versión, permisos (`rooms` solo) y el
  tamaño de la ventana. Es un panel Deska-only: no alcanza la red ni pide cuenta.
- `index.html` — estructura de la panel.
- `app.css` — estilo con los tokens de tema de Deska (`--deska-*`), para que
  se lea en tema claro y oscuro y con el acento que elija la persona.
- `app.js` — lógica: `deska.ready()`, salas (`deska.rooms`), el documento
  compartido (`deska.rooms.doc`) y los eventos. Sin `localStorage`, sin
  frameworks y sin build step.
- `icon.svg` — icono del panel.

## Probarlo en Deska

1. Abre Deska y la Panel Library: `Cmd/Ctrl + Shift + E` (o *Add panel…*).
2. Ve a *Yours › My panels › Create a panel*.
3. Elige *Load a folder* y selecciona esta carpeta (la que contiene
   `panel.json`).
4. Deska lo revisa, lo añade al escritorio y lo recarga cada vez que guardas
   un archivo. Si algo no cuadra, lo lista ahí mismo.

Para usarlo: pulsa **Crear sala**, invita a alguien con **Invitar** (se abre
la invitación de Deska), vota una opción del reto y publica un mensaje. Las
reacciones se pueden tocar para añadir o quitar la tuya. Tu mensaje se puede
borrar con dos toques en el `×` (el primero lo confirma).

## Antes de publicarlo

- Cambia `id`, `name` y `author` por los tuyos. El `id` se reserva para tu
  cuenta y no cambia nunca; una carpeta con otro `id` es otro panel.
- Sube una carpeta `screenshots/` con 1 a 5 capturas (PNG/JPEG/WebP, máximo
  2 MB y entre 320 y 4096 px por lado).
- Pulsa **Submit…** sobre la carpeta en *Loaded folders* y describe el cambio.
  Deska revisa cada versión antes de que pueda instalarse.

## Limitaciones conocidas

- Una sala se crea con una sola persona; para compartirla hay que invitar.
  Si hay varias salas, el panel abre la primera que aparezca en la lista.
- Los nombres de los demás miembros los aporta Deska (usuario o foto, según
  lo que la persona haya permitido en privacidad). Si no los hay, muestra
  «Miembro».
- No hay edición ni borrado para quien no es el autor del mensaje.