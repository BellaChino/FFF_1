/* FFF · Comunidad — a shared wall for the FFF team.
 *
 * Uses only window.deska: rooms, the room document and Deska's theme.
 * No storage, no network and no build step. State lives in the room, so
 * everyone in it sees the same poll and the same messages.
 */

const EMOJIS = ['🔥', '💪', '🌱', '😮']
const MAX_TEXT = 280

const $ = (id) => document.getElementById(id)
const content = $('content')
const pollEl = $('poll')
const postsEl = $('posts')
const roomline = $('roomline')
const topactions = $('topactions')
const composer = $('composer')
const textarea = $('text')
const counter = $('counter')
const send = $('send')
const statusEl = $('status')
const countEl = $('count')

let init = null
let meId = null
let roomId = null
let doc = null
let rev = 0
let draft = ''
let deleteArmed = null
let deleteTimer = null
let statusTimer = null
const members = new Map()

const defaultPoll = () => ({
  question: '¿Qué te motiva esta semana?',
  options: ['Movimiento 20 min', 'Agua 8 vasos', 'Cocinar con lo que hay', 'Descanso activo'],
  votes: {},
})

function normalize(value) {
  const poll = value?.poll && typeof value.poll === 'object' ? value.poll : {}
  return {
    posts: Array.isArray(value?.posts) ? value.posts : [],
    poll: {
      question: poll.question ?? defaultPoll().question,
      options: Array.isArray(poll.options) && poll.options.length ? poll.options : defaultPoll().options,
      votes: poll.votes && typeof poll.votes === 'object' ? poll.votes : {},
    },
  }
}

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value
    else if (key === 'text') node.textContent = value
    else if (key.startsWith('on')) node.addEventListener(key.slice(2).toLowerCase(), value)
    else if (value !== false && value != null) node.setAttribute(key, value === true ? '' : value)
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue
    node.append(child instanceof Node ? child : document.createTextNode(String(child)))
  }
  return node
}

function getByPath(root, path) {
  let current = root
  for (const key of path) current = current?.[key]
  return current
}

function setByPath(root, path, value) {
  let current = root
  for (let i = 0; i < path.length - 1; i++) {
    const key = path[i]
    if (current[key] === undefined) current[key] = typeof path[i + 1] === 'number' ? [] : {}
    current = current[key]
  }
  const last = path[path.length - 1]
  if (typeof last === 'number') {
    if (last === current.length) current.push(value)
    else current[last] = value
  } else {
    current[last] = value
  }
  return root
}

function removeByPath(root, path) {
  let current = root
  for (let i = 0; i < path.length - 1; i++) current = current[path[i]]
  const last = path[path.length - 1]
  if (Array.isArray(current)) current.splice(last, 1)
  else delete current[last]
  return root
}

function applyOp(documentValue, op) {
  const next = structuredClone(documentValue)
  if (op.op === 'set') setByPath(next, op.path, op.value)
  else if (op.op === 'remove') removeByPath(next, op.path)
  else if (op.op === 'inc') setByPath(next, op.path, (getByPath(next, op.path) ?? 0) + (op.by ?? 1))
  else if (op.op === 'insert') {
    const array = getByPath(next, op.path)
    array.splice(op.path[op.path.length - 1], 0, op.value)
  }
  return next
}

function applyOps(documentValue, ops) {
  return ops.reduce(applyOp, documentValue)
}

function formatTime(at) {
  const date = new Date(at)
  const sameDay = date.toDateString() === new Date().toDateString()
  const locale = init?.locale ?? 'es-ES'
  return sameDay
    ? new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(date)
    : new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(date)
}

function authorName(post) {
  if (post.by === 'fff') return 'FFF · equipo'
  if (post.by === meId) return 'Tú'
  return members.get(post.by)?.username ?? members.get(post.by)?.name ?? 'Miembro'
}

function initial(name) {
  return (name.trim()[0] ?? 'F').toUpperCase()
}

function showStatus(message, kind = 'info', duration = 4000) {
  statusEl.textContent = message
  if (kind) statusEl.dataset.kind = kind
  else delete statusEl.dataset.kind
  clearTimeout(statusTimer)
  if (message && duration) {
    statusTimer = setTimeout(() => {
      statusEl.textContent = ''
      delete statusEl.dataset.kind
    }, duration)
  }
}

function problemMessage(error) {
  switch (error?.code) {
    case 'offline':
      return 'Sin conexión. Se guardará cuando vuelvas.'
    case 'permission_denied':
      return 'No tienes permiso para usar las salas de este panel.'
    case 'declined':
      return 'Acción cancelada.'
    case 'no_room':
      return 'Esa sala ya no existe.'
    case 'rate_limited':
      return 'Demasiadas acciones. Espera un momento.'
    case 'storage_full':
      return 'La sala se está llenando. Algunos mensajes no se guardaron.'
    default:
      return 'No se pudo completar la acción.'
  }
}

async function loadMembers(id) {
  members.clear()
  try {
    const room = await deska.rooms.get(id)
    const list = room?.members ?? room?.participants ?? []
    for (const member of list) if (member?.id) members.set(member.id, member)
  } catch {
    // Names are optional; posts still work without them.
  }
}

async function refresh() {
  if (!roomId) return
  try {
    const snapshot = await deska.rooms.doc.get(roomId)
    doc = normalize(snapshot.doc)
    rev = snapshot.rev
    renderRoom()
  } catch (error) {
    showStatus(problemMessage(error), 'error', 6000)
  }
}

async function openRoom(id) {
  roomId = id
  resetComposer()
  deleteArmed = null
  clearTimeout(deleteTimer)
  try {
    const snapshot = await deska.rooms.doc.get(id)
    doc = normalize(snapshot.doc)
    rev = snapshot.rev
    await loadMembers(id)

    const ensure = []
    if (!Array.isArray(snapshot.doc?.posts)) ensure.push({ op: 'set', path: ['posts'], value: [] })
    if (!snapshot.doc?.poll) ensure.push({ op: 'set', path: ['poll'], value: defaultPoll() })
    if (ensure.length) {
      const result = await deska.rooms.doc.apply(id, ensure, { rev })
      if (result.ok) {
        rev = result.rev
        const again = await deska.rooms.doc.get(id)
        doc = normalize(again.doc)
        rev = again.rev
      } else if (result.reason !== 'conflict') {
        showStatus(`No se pudo abrir la sala: ${result.reason}`, 'error', 6000)
      }
    }

    renderRoom()
  } catch (error) {
    if (error.code === 'no_room') showStatus('Esa sala ya no existe.', 'error', 6000)
    else showStatus(problemMessage(error), 'error', 6000)
  }
}

function renderEmpty() {
  composer.hidden = true
  roomline.textContent = 'Sin sala'
  countEl.textContent = ''
  topactions.replaceChildren()
  content.replaceChildren(
    el('div', { class: 'empty' },
      el('div', { class: 'empty-icon' }, '💬'),
      el('p', { class: 'empty-title' }, 'Aún no hay sala'),
      el('p', { class: 'empty-text' }, 'Crea una sala para compartir el reto de la semana y los mensajes con el equipo.'),
      el('div', { class: 'empty-actions' },
        el('button', { class: 'primary', type: 'button', onclick: () => createRoom() }, 'Crear sala'),
        el('button', { class: 'ghost', type: 'button', onclick: () => joinRoom() }, 'Unirme con código'),
      ),
    ),
  )
}

function renderLoading() {
  composer.hidden = true
  roomline.textContent = 'Cargando…'
  countEl.textContent = ''
  topactions.replaceChildren()
  content.replaceChildren(
    el('div', { class: 'empty' }, el('p', { class: 'empty-text' }, 'Cargando la sala…')),
  )
}

function resetComposer() {
  draft = ''
  textarea.value = ''
  counter.textContent = `0/${MAX_TEXT}`
}

function renderRoom() {
  if (!roomId) return renderEmpty()
  if (!doc) return renderLoading()

  content.replaceChildren(pollEl, postsEl)
  composer.hidden = false
  roomline.textContent = 'Sala compartida'
  countEl.textContent = `${doc.posts.length} mensaje${doc.posts.length === 1 ? '' : 's'}`
  counter.textContent = `${draft.length}/${MAX_TEXT}`

  renderPoll()
  renderPosts()

  topactions.replaceChildren(
    el('button', { class: 'ghost', type: 'button', onclick: () => inviteRoom() }, 'Invitar'),
  )
}

function renderPoll() {
  const poll = doc.poll
  const myVote = poll.votes[meId] ?? null
  const counts = poll.options.map((_, index) =>
    Object.values(poll.votes).filter((value) => value === index).length,
  )

  pollEl.replaceChildren(
    el('p', { class: 'kicker' }, 'Reto de la semana'),
    el('h2', {}, poll.question),
    el('div', { class: 'options' },
      ...poll.options.map((option, index) => el('button', {
        class: `option${myVote === index ? ' is-selected' : ''}`,
        type: 'button',
        onclick: () => vote(index),
      },
        el('span', { class: 'option-label' }, option),
        el('span', { class: 'count' }, String(counts[index])),
      )),
    ),
    el('p', { class: 'poll-hint' }, myVote === null
      ? 'Toca una opción para votar; puedes cambiarla cuando quieras.'
      : `Tu voto: ${poll.options[myVote]}.`),
  )
}

function renderPosts() {
  postsEl.replaceChildren()
  if (doc.posts.length === 0) {
    postsEl.append(
      el('div', { class: 'empty' },
        el('p', { class: 'empty-title' }, 'Sé el primero'),
        el('p', { class: 'empty-text' }, 'Comparte un logro pequeño o el reto que te trae hoy.'),
      ),
    )
    return
  }

  for (const post of [...doc.posts].reverse()) postsEl.append(renderPost(post))
}

function renderPost(post) {
  const index = doc.posts.findIndex((candidate) => candidate.id === post.id)
  const author = authorName(post)
  const armed = deleteArmed === post.id

  const deleteButton = armed
    ? el('button', {
        class: 'post-delete is-armed',
        type: 'button',
        onclick: () => removePost(post.id),
      }, '¿Borrar?')
    : el('button', {
        class: 'post-delete',
        type: 'button',
        title: 'Borrar mensaje',
        'aria-label': 'Borrar mensaje',
        onclick: () => armDelete(post.id),
      }, '×')

  return el('article', { class: 'post' },
    el('div', { class: 'avatar' }, initial(author)),
    el('div', { class: 'post-body' },
      el('div', { class: 'post-meta' },
        el('span', { class: 'author' }, author),
        el('span', { class: 'time' }, formatTime(post.at)),
        deleteButton,
      ),
      el('p', { class: 'post-text' }, post.text),
      el('div', { class: 'reactions' },
        ...EMOJIS.map((emoji) => reactionButton(post, emoji)),
      ),
    ),
  )
}

function reactionButton(post, emoji) {
  const ids = post.reactions?.[emoji] ?? []
  const active = ids.includes(meId)
  return el('button', {
    class: `reaction${active ? ' is-active' : ''}`,
    type: 'button',
    'aria-label': `Reaccionar con ${emoji}`,
    'aria-pressed': active ? 'true' : 'false',
    onclick: () => toggleReaction(post.id, emoji),
  },
    emoji,
    ids.length ? el('span', { class: 'reaction-count' }, String(ids.length)) : null,
  )
}

function armDelete(id) {
  deleteArmed = id
  renderPosts()
  clearTimeout(deleteTimer)
  deleteTimer = setTimeout(() => {
    deleteArmed = null
    renderPosts()
  }, 4000)
}

async function update(mutator) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const ops = mutator(doc)
      if (!ops) return false
      const result = await deska.rooms.doc.apply(roomId, ops, { rev })
      if (result.ok) {
        rev = result.rev
        await refresh()
        return true
      }
      if (result.reason === 'conflict') {
        const snapshot = await deska.rooms.doc.get(roomId)
        doc = normalize(snapshot.doc)
        rev = snapshot.rev
        continue
      }
      showStatus(`No se pudo guardar: ${result.reason}`, 'error', 6000)
      return false
    } catch (error) {
      showStatus(problemMessage(error), 'error', 6000)
      return false
    }
  }
  showStatus('La sala cambió demasiado. Revisando de nuevo…', 'error', 6000)
  await refresh().catch(() => {})
  return false
}

async function sendPost() {
  const text = draft.trim()
  if (!text) {
    textarea.focus()
    return
  }
  const value = text.slice(0, MAX_TEXT)
  const ok = await update((documentValue) => {
    const post = {
      id: crypto.randomUUID(),
      text: value,
      by: meId,
      at: Date.now(),
      reactions: {},
    }
    return [{ op: 'set', path: ['posts', documentValue.posts.length], value: post }]
  })
  if (ok) {
    resetComposer()
    renderRoom()
  }
}

async function vote(index) {
  await update((documentValue) => ([
    { op: 'set', path: ['poll', 'votes', meId], value: index },
  ]))
}

async function toggleReaction(postId, emoji) {
  await update((documentValue) => {
    const post = documentValue.posts.find((candidate) => candidate.id === postId)
    if (!post) return null
    const current = post.reactions?.[emoji] ?? []
    const next = current.includes(meId)
      ? current.filter((id) => id !== meId)
      : [...current, meId]
    const index = documentValue.posts.indexOf(post)
    return [{ op: 'set', path: ['posts', index, 'reactions', emoji], value: next }]
  })
}

async function removePost(id) {
  deleteArmed = null
  const ok = await update((documentValue) => {
    const index = documentValue.posts.findIndex((post) => post.id === id)
    if (index < 0) return null
    return [{ op: 'remove', path: ['posts', index] }]
  })
  if (ok) renderRoom()
}

async function createRoom() {
  try {
    const room = await deska.rooms.create()
    const id = typeof room === 'string' ? room : room?.id
    if (!id) throw new Error('No se creó la sala.')
    await openRoom(id)
    showStatus('Sala creada. Pulsa Invitar para compartirla.', 'ok')
  } catch (error) {
    showStatus(problemMessage(error), 'error', 6000)
  }
}

async function joinRoom() {
  try {
    const room = await deska.rooms.join()
    const id = typeof room === 'string' ? room : room?.id
    if (id) await openRoom(id)
  } catch (error) {
    if (error.code !== 'declined') showStatus(problemMessage(error), 'error', 6000)
  }
}

async function inviteRoom() {
  try {
    await deska.rooms.invite(roomId)
    showStatus('Invitación lista.', 'ok')
  } catch (error) {
    if (error.code !== 'declined') showStatus(problemMessage(error), 'error', 6000)
  }
}

function updateCounter() {
  counter.textContent = `${draft.length}/${MAX_TEXT}`
}

async function boot() {
  deska.on('rooms.doc', (event) => {
    if (!roomId || event.room !== roomId) return
    if (event.snapshot) {
      refresh().catch(() => {})
      return
    }
    doc = applyOps(doc, event.ops)
    rev = event.rev
    renderRoom()
  })

  deska.on('rooms.members', (event) => {
    if (!roomId || event.room !== roomId) return
    loadMembers(roomId).then(() => renderRoom()).catch(() => {})
  })

  try {
    const rooms = await deska.rooms.list()
    const first = rooms[0]
    const id = typeof first === 'string' ? first : first?.id
    if (id) await openRoom(id)
    else renderEmpty()
  } catch (error) {
    if (error.code === 'permission_denied') {
      content.replaceChildren(
        el('div', { class: 'empty' },
          el('p', { class: 'empty-title' }, 'Salas no disponibles'),
          el('p', { class: 'empty-text' }, 'Activa la permisión de salas en la página del panel para usar esta comunidad.'),
        ),
      )
      roomline.textContent = 'Sin salas'
    } else {
      showStatus(problemMessage(error), 'error', 6000)
      renderLoading()
    }
  }
}

textarea.addEventListener('input', () => {
  draft = textarea.value
  updateCounter()
})

send.addEventListener('click', sendPost)

textarea.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
    event.preventDefault()
    sendPost()
  }
})

init = await deska.ready()
document.documentElement.lang = init.locale ?? 'es'
meId = deska.me?.id ?? null
deska.setTitle(init.panel.name)
boot()

deska.on('visibility', ({ visible }) => {
  if (visible && roomId) refresh().catch(() => {})
})