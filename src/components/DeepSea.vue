<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

// Tout le site est une seule plongée : chaque page continue plus bas que la précédente.
const ORDER = ['home', 'projects', 'journey', 'experiences', 'contact']

// Couleur de l'eau selon la profondeur (0 = surface, 1 = abysses)
const STOPS = [[0, [126, 216, 236]], [0.14, [38, 150, 204]], [0.38, [11, 82, 145]], [0.66, [4, 38, 82]], [1, [1, 7, 18]]]
function water(d) {
  for (let i = 1; i < STOPS.length; i++) {
    const [a, ca] = STOPS[i - 1]
    const [b, cb] = STOPS[i]
    if (d <= b) {
      const t = (d - a) / (b - a)
      return ca.map((v, k) => Math.round(v + (cb[k] - v) * t))
    }
  }
  return STOPS.at(-1)[1]
}

const RAYS = [[8, 90, 0], [24, 60, -2.5], [41, 120, -5], [60, 70, -1], [76, 110, -3.5], [92, 80, -6]]

const route = useRoute()
const root = ref(null)
const diver = ref(null)
const marks = ref(null)
const canvas = ref(null)

let depth = 0
let frame = 0
let ctx = null
let W = 0
let H = 0
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const dots = Array.from({ length: 110 }, (_, i) => ({
  x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8,
  v: 0.02 + Math.random() * 0.05, p: Math.random() * 6.28, glow: i % 4 === 0,
}))

function update() {
  const el = root.value
  if (!el) return
  const index = Math.max(0, ORDER.indexOf(route.meta.page))
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  // Une page trop courte pour défiler est vue « tout en bas »
  const progress = scrollable > 4 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 1
  depth = (index + progress) / ORDER.length

  const [r, g, b] = water(depth)
  el.style.setProperty('--water', `rgb(${r}, ${g}, ${b})`)
  el.style.setProperty('--d', depth.toFixed(4))
  el.style.setProperty('--end', Math.min(1, Math.max(0, (depth - 0.86) / 0.14)).toFixed(3))
  el.style.setProperty('--rim', (0.08 + depth * 0.75).toFixed(3))

  // Le plongeur descend le long de la ligne sur l'ensemble du site
  if (diver.value) {
    const top = window.innerHeight * 0.13
    const bottom = window.innerHeight - 36 - diver.value.offsetHeight
    diver.value.style.transform = `translateY(${top + (bottom - top) * depth}px)`
  }
  if (marks.value) marks.value.style.transform = `translateY(${-(window.scrollY * 0.6) % 126}px)`
  if (still) draw(0)
}

function resize() {
  const c = canvas.value
  if (!c) return
  const k = Math.min(2, window.devicePixelRatio || 1)
  W = window.innerWidth
  H = window.innerHeight
  c.width = W * k
  c.height = H * k
  ctx = c.getContext('2d')
  ctx.setTransform(k, 0, 0, k, 0, 0)
  update()
}

// Neige marine, puis bioluminescence dans les abysses
function draw(t) {
  if (!ctx) return
  ctx.clearRect(0, 0, W, H)
  const snow = 0.25 + depth * 0.45
  const bio = Math.max(0, (depth - 0.5) * 2)
  for (const d of dots) {
    const y = ((d.y * H - window.scrollY * d.r * 0.22 - t * d.v * 0.02) % H + H) % H
    const x = d.x * W + Math.sin(t * 0.0004 + d.p) * 10
    if (d.glow && bio > 0) {
      const a = bio * (0.45 + 0.55 * Math.sin(t * 0.0015 + d.p) ** 2)
      ctx.fillStyle = `rgba(120, 230, 255, ${a * 0.18})`
      ctx.beginPath(); ctx.arc(x, y, d.r * 6, 0, 6.28); ctx.fill()
      ctx.fillStyle = `rgba(190, 250, 255, ${a})`
      ctx.beginPath(); ctx.arc(x, y, d.r * 1.2, 0, 6.28); ctx.fill()
    } else {
      ctx.fillStyle = `rgba(235, 250, 255, ${snow * (0.4 + d.r / 3)})`
      ctx.beginPath(); ctx.arc(x, y, d.r * 0.7, 0, 6.28); ctx.fill()
    }
  }
  if (!still) frame = requestAnimationFrame(draw)
}

onMounted(() => {
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', resize)
  resize()
  frame = requestAnimationFrame(draw)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', resize)
  cancelAnimationFrame(frame)
})

// Nouvelle page : on attend qu'elle soit affichée pour mesurer sa hauteur
watch(() => route.path, () => { nextTick(() => setTimeout(update, 350)) })
</script>

<template>
  <div ref="root" class="sea" aria-hidden="true">
    <div class="water"></div>
    <div class="sun"></div>
    <div class="rays"><i v-for="[x, w, delay] in RAYS" :key="x" :style="{ left: `${x}%`, width: `${w}px`, animationDelay: `${delay}s` }"></i></div>
    <canvas ref="canvas" class="dust"></canvas>
    <div class="vignette"></div>
    <div class="line"><div ref="marks" class="marks"></div></div>
    <div class="plate"></div>
    <div ref="diver" class="diver">
      <!-- plongeur en apnée, tête en bas, bras tendus, monopalme en haut -->
      <svg viewBox="0 0 80 262"><g class="body">
        <path d="M10 10 Q40 -4 70 10 Q56 30 47 58 L33 58 Q24 30 10 10 Z" />
        <path d="M33 56 L47 56 Q50 90 48 118 Q47 132 49 142 L31 142 Q33 132 32 118 Q30 90 33 56 Z" />
        <path d="M30 140 L50 140 Q56 165 57 190 Q57 198 54 202 L26 202 Q23 198 23 190 Q24 165 30 140 Z" />
        <path d="M26 197 Q23 226 37 258 L40 258 Q35 226 32 200 Z" />
        <path d="M54 197 Q57 226 43 258 L40 258 Q45 226 48 200 Z" />
        <ellipse cx="40" cy="214" rx="8.5" ry="10" />
      </g></svg>
    </div>
  </div>
</template>

<style scoped>
.sea { --d: 0; --end: 0; --rim: .1; --water: rgb(126, 216, 236); --rope: clamp(22px, 6vw, 84px); }
.sea > * { position: fixed; pointer-events: none; }

.water { inset: 0; z-index: -3; background: var(--water); transition: background-color .5s ease; }
.sun {
  inset: 0; z-index: -3; opacity: max(0, calc(1 - var(--d) * 2.6));
  background: radial-gradient(120% 60% at 50% -18%, rgba(255, 255, 240, .95), rgba(190, 245, 255, .35) 38%, transparent 70%);
}
.rays { inset: -10% -20% 0; z-index: -3; opacity: max(0, calc(.9 - var(--d) * 1.7)); mix-blend-mode: screen; }
.rays i {
  position: absolute; top: -10%; height: 120%; transform-origin: top center; filter: blur(14px);
  background: linear-gradient(rgba(235, 255, 255, .55), rgba(200, 245, 255, .12) 55%, transparent 90%);
  animation: sway 9s ease-in-out infinite alternate;
}
@keyframes sway { from { rotate: -4deg; opacity: .55; } to { rotate: 5deg; opacity: 1; } }
.dust { inset: 0; z-index: -2; width: 100%; height: 100%; }
.vignette {
  inset: 0; z-index: -2; opacity: calc(.25 + var(--d) * .6);
  background: radial-gradient(130% 90% at 50% 40%, transparent 45%, rgba(0, 4, 12, .85));
}

/* La ligne de descente, ses repères et le plateau du fond */
.line {
  top: 0; bottom: 0; left: var(--rope); width: 2px; z-index: -1;
  background: linear-gradient(rgba(255, 255, 255, .85), rgba(200, 235, 255, .55) 60%, rgba(140, 200, 240, .3));
  box-shadow: 0 0 calc(var(--d) * 10px) rgba(138, 230, 255, calc(var(--d) * .6));
}
.marks {
  position: absolute; inset: 0; left: -2px; width: 6px; opacity: .75;
  background: repeating-linear-gradient(transparent 0 118px, rgba(255, 255, 255, .9) 118px 126px);
}
.plate {
  left: calc(var(--rope) - 21px); bottom: 26px; width: 44px; height: 10px; border-radius: 50%; z-index: -1;
  background: radial-gradient(#d8f6ff, #5fb9d8 60%, #1b5f7c);
  box-shadow: 0 0 26px 6px rgba(138, 230, 255, .55);
  transform: translateY(calc((1 - var(--end)) * 180px)); opacity: var(--end);
}

.diver { left: calc(var(--rope) - 18px); top: 0; width: 36px; z-index: -1; will-change: transform; transition: transform .5s ease-out; }
.diver svg { display: block; width: 100%; height: auto; overflow: visible; animation: glide 5s ease-in-out infinite alternate; transform-origin: 50% 0; }
.body { fill: #031424; stroke: rgba(138, 230, 255, var(--rim)); stroke-width: 1.3; }
@keyframes glide { from { rotate: -2.5deg; } to { rotate: 2.5deg; } }
@media (min-width: 760px) { .diver { width: 50px; left: calc(var(--rope) - 25px); } }

@media (prefers-reduced-motion: reduce) {
  .rays i, .diver svg { animation: none; }
  .water, .diver { transition: none; }
}
</style>
