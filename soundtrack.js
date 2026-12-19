// One shared soundtrack for all views. No requests for audio until the visitor opts in.
const Engine = window.AudioContext || window.webkitAudioContext
const file = '/assets/audio/growing-up.mp3'
const storageKey = 'wottt.music.growing-up.v1'
const level = 0.20
const controls = new Set()
let context, track, pending, player, failed = false
let enabled = false, offset = 0, away = false

function restore() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey))
    enabled = saved?.on === true
    offset = Number.isFinite(saved?.at) && saved.at >= 0 ? saved.at : 0
  } catch { /* Private browsing may disable session storage. */ }
}
function position() {
  if (!player) return offset
  return (offset + Math.max(0, context.currentTime - player.started)) % track.duration
}
function save() {
  try { sessionStorage.setItem(storageKey, JSON.stringify({on:enabled, at:position()})) } catch {}
}
const interrupted = () => away || document.hidden || [...document.querySelectorAll('video')].some(v=>!v.paused && !v.ended)
function status() {
  if (failed) return 'Retry'
  if (!enabled) return 'Off'
  if (interrupted()) return 'Paused'
  if (context?.state!=='running') return 'Resume'
  return player ? 'On' : 'Loading'
}
function update() {
  const state = status()
  controls.forEach(control=>control.show(state))
}
function stop(immediate=false) {
  if (!player) return
  offset = position()
  const {source,gain} = player
  player = null
  const now = context.currentTime
  if (!immediate && context.state==='running') {
    const current = gain.gain.value
    gain.gain.cancelScheduledValues(now)
    gain.gain.setValueAtTime(current, now)
    gain.gain.linearRampToValueAtTime(0, now + .14)
    source.stop(now + .15)
  } else source.stop()
}
function failure(ctx) {
  if (ctx !== context || !enabled || away) return
  enabled = false
  failed = true
  stop(true)
  save()
  update()
}
function sync() {
  if (!enabled || interrupted() || context?.state!=='running') {
    stop(away || document.hidden)
    update()
    return
  }
  const ctx = context
  if (track && !player) {
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = track
    source.loop = true
    source.connect(gain).connect(ctx.destination)
    source.onended = () => { source.disconnect(); gain.disconnect() }
    const started = ctx.currentTime
    gain.gain.setValueAtTime(0, started)
    gain.gain.linearRampToValueAtTime(level, started + 1.15)
    offset %= track.duration
    player = {source,gain,started}
    source.start(started,offset)
  } else if (!track && !pending) {
    pending = fetch(file)
      .then(response=>{
        if (!response.ok) throw new Error('No audio')
        return response.arrayBuffer()
      })
      .then(bytes=>ctx.decodeAudioData(bytes))
      .then(buffer=>{
        if (ctx !== context) return
        pending = null
        track = buffer
        sync()
      })
      .catch(()=>{
        if (ctx !== context) return
        pending = null
        failure(ctx)
      })
  }
  update()
}
function start() {
  const ctx = context ||= new Engine({latencyHint:'playback'})
  ctx.onstatechange = () => { if (ctx===context) sync() }
  if (ctx.state!=='running') {
    // Browsers may need a fresh tap after a full-page navigation.
    ctx.resume().then(()=>{ if (ctx===context) sync() }).catch(()=>failure(ctx))
  }
  sync()
}
function toggle() {
  failed = false
  if (enabled && status()!=='Resume') {
    enabled = false
    stop()
    update()
  } else {
    enabled = true
    try { start() } catch { failure(context) }
  }
  save()
}
function revisit() {
  away = false
  restore()
  if (enabled && !document.hidden) {
    try { start() } catch { failure(context) }
  } else sync()
}

class MusicControl extends HTMLElement {
  connectedCallback() {
    if (!this.button) {
      this.innerHTML = `<button class="music-switch" type="button" aria-label="Background music">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 4 5.5 9H2v6h3.5L11 20z"/>
          <path class="music-silent" d="m16 9 6 6m0-6-6 6"/>
          <path class="music-waves" d="M15.3 8.2a5.5 5.5 0 0 1 0 7.6m3.1-10.9a10 10 0 0 1 0 14.2"/>
        </svg><span aria-hidden="true"></span></button>`
      this.button=this.querySelector('button')
      this.label=this.querySelector('span')
      this.button.addEventListener('click',toggle)
    }
    controls.add(this)
    this.show(status())
  }
  disconnectedCallback() { controls.delete(this) }
  show(state) {
    const text = {Off:'Music off', On:'Music on', Loading:'Loading…', Paused:'Music paused', Resume:'Play music', Retry:'Retry music'}[state]
    const tip = {Off:'Play Growing Up by Scott Buckley', On:'Turn off Growing Up by Scott Buckley', Loading:'Cancel music', Paused:'Music paused for video. Turn music off', Resume:'Resume music', Retry:'Music unavailable. Try again'}[state]
    this.label.textContent = text
    this.button.dataset.playback = state.toLowerCase()
    this.button.setAttribute('aria-pressed', String(enabled && state!=='Resume'))
    this.button.setAttribute('aria-label','Background music — '+tip)
    this.button.title = tip
  }
}

if (Engine && window.customElements) {
  customElements.define('wottt-music',MusicControl)
  document.getElementById('wn-toggle').before(document.createElement('wottt-music'))
  const cta = document.querySelector('.wn-cta')
  if (cta?.textContent.trim()==='Free consultation') {
    cta.setAttribute('aria-label','Free consultation')
    cta.innerHTML='<span>Free consultation</span><span class="music-compact">Consult</span>'
  }
  for (const type of ['play','pause','ended','emptied']) {
    document.addEventListener(type,e=>{if (e.target.tagName==='VIDEO') sync()},true)
  }
  document.addEventListener('visibilitychange',()=>{
    if (!document.hidden && enabled && !away && context?.state!=='running') {
      try { start() } catch { failure(context) }
    } else sync()
    if (document.hidden) save()
  })
  window.addEventListener('pagehide',()=>{
    away = true
    save()
    stop(true)
    const old = context
    context = track = pending = null
    old?.close().catch(()=>{})
  })
  window.addEventListener('pageshow',e=>{if(e.persisted) revisit()})
  revisit()
}
