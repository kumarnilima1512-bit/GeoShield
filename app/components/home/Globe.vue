<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null)
const status = ref('Loading Earth…')

let raf = 0
let dragging = false
let lastX = 0

const TILT = (18 * Math.PI) / 180 // camera tilt
let lon0 = (72 * Math.PI) / 180 // longitude facing us

// Risk hotspot (India)
const HOT = { lat: (22 * Math.PI) / 180, lon: (79 * Math.PI) / 180 }

const S = 720 // canvas resolution
const R = (S / 2) * 0.84 // globe radius (leaves room for the glow)

function onDown(e: PointerEvent) {
  dragging = true
  lastX = e.clientX
  ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
}
function onMove(e: PointerEvent) {
  if (!dragging) return
  lon0 -= (e.clientX - lastX) * 0.006
  lastX = e.clientX
}
function onUp() {
  dragging = false
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not load ' + src + ' (is it inside the public folder?)'))
    img.src = src
  })
}

function smooth(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

onMounted(async () => {
  const cv = canvas.value
  if (!cv) return
  const ctx = cv.getContext('2d')
  if (!ctx) {
    status.value = 'Canvas not supported in this browser'
    return
  }

  try {
    const [dayImg, nightImg] = await Promise.all([
      loadImage('/earth-blue-marble.jpg'),
      loadImage('/earth-night.jpg'),
    ])

    const TW = 2048
    const TH = 1024

    const read = (img: HTMLImageElement) => {
      const c = document.createElement('canvas')
      c.width = TW
      c.height = TH
      const x = c.getContext('2d', { willReadFrequently: true })!
      x.drawImage(img, 0, 0, TW, TH)
      return x.getImageData(0, 0, TW, TH).data
    }
    const day = read(dayImg)
    const night = read(nightImg)

    // Colour-grade the day texture ONCE: less saturated, a touch darker, slightly cool
    for (let i = 0; i < day.length; i += 4) {
      const r = day[i]
      const g = day[i + 1]
      const b = day[i + 2]
      const gray = r * 0.3 + g * 0.59 + b * 0.11
      const sat = 0.78
      day[i] = (gray + (r - gray) * sat) * 0.92
      day[i + 1] = (gray + (g - gray) * sat) * 0.94
      day[i + 2] = (gray + (b - gray) * sat) * 1.0
    }

    // Everything that doesn't change while the Earth turns is worked out once
    const cx = S / 2
    const cy = S / 2
    const cosT = Math.cos(TILT)
    const sinT = Math.sin(TILT)
    // sun comes from the left, so the right side of the globe is night
    const light = [-0.78, 0.32, 0.5]
    const ll = Math.hypot(light[0], light[1], light[2])
    light[0] /= ll
    light[1] /= ll
    light[2] /= ll

    const pix: number[] = []
    const rowOff: number[] = []
    const lonBase: number[] = []
    const dayK: number[] = []
    const rim: number[] = []
    const edge: number[] = []

    for (let py = 0; py < S; py++) {
      for (let px = 0; px < S; px++) {
        const x = (px - cx) / R
        const y = (cy - py) / R
        const d2 = x * x + y * y
        if (d2 > 1) continue
        const z = Math.sqrt(1 - d2)

        const wy = y * cosT + z * sinT
        const wz = z * cosT - y * sinT
        const lat = Math.asin(wy)
        const row = Math.min(TH - 1, Math.floor(((Math.PI / 2 - lat) / Math.PI) * TH))

        const dot = x * light[0] + y * light[1] + z * light[2]
        pix.push(py * S + px)
        rowOff.push(row * TW)
        lonBase.push(((Math.atan2(x, wz) + Math.PI) / (2 * Math.PI)) * TW)
        dayK.push(smooth(-0.12, 0.45, dot)) // soft day/night edge
        rim.push(Math.pow(1 - z, 2.6)) // atmosphere strength near the edge
        edge.push(Math.min(1, (1 - Math.sqrt(d2)) * R * 0.7)) // smooth circle edge
      }
    }

    const n = pix.length
    const frame = ctx.createImageData(S, S)
    const out = frame.data
    status.value = ''

    const draw = (time: number) => {
      if (!dragging) lon0 -= 0.0011
      const shift = (lon0 / (2 * Math.PI)) * TW
      out.fill(0)

      for (let k = 0; k < n; k++) {
        let tx = (lonBase[k] + shift) % TW
        if (tx < 0) tx += TW
        const ti = (rowOff[k] + (tx | 0)) * 4
        const dk = dayK[k]
        const nk = 1 - dk
        const rm = rim[k]
        const haze = rm * (0.3 + 0.7 * dk) // haze is brighter on the sunlit side
        const o = pix[k] * 4

        // day side (with a little ambient light), night side (city lights), atmosphere
        const amb = 0.1
        out[o] = day[ti] * (amb + 0.95 * dk) + night[ti] * nk * 1.5 + haze * 70
        out[o + 1] = day[ti + 1] * (amb + 0.95 * dk) + night[ti + 1] * nk * 1.5 + haze * 140
        out[o + 2] = day[ti + 2] * (amb + 0.95 * dk) + night[ti + 2] * nk * 1.5 + haze * 235
        out[o + 3] = edge[k] * 255
      }
      ctx.putImageData(frame, 0, 0)

      // Risk hotspot, kept subtle
      const rel = HOT.lon - lon0
      const X = Math.cos(HOT.lat) * Math.sin(rel)
      const Y = Math.sin(HOT.lat)
      const Z = Math.cos(HOT.lat) * Math.cos(rel)
      const vy = Y * cosT - Z * sinT
      const vz = Z * cosT + Y * sinT
      if (vz > 0.05) {
        const hx = cx + X * R
        const hy = cy - vy * R
        const fade = Math.min(1, vz * 3)
        const t = (time % 2200) / 2200

        ctx.save()
        ctx.globalAlpha = fade
        const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 34)
        g.addColorStop(0, 'rgba(255,90,60,0.55)')
        g.addColorStop(0.5, 'rgba(255,140,50,0.18)')
        g.addColorStop(1, 'rgba(255,90,60,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(hx, hy, 34, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = `rgba(255,110,80,${0.8 * (1 - t)})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(hx, hy, 5 + t * 34, 0, Math.PI * 2)
        ctx.stroke()

        ctx.fillStyle = '#ff6b4a'
        ctx.beginPath()
        ctx.arc(hx, hy, 3.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
  } catch (err: any) {
    status.value = 'Error: ' + (err?.message || err)
  }
})

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <div class="relative mx-auto aspect-square w-full max-w-[40rem]">
    <!-- Soft atmosphere halo just outside the planet (84% = planet size) -->
    <div
      class="absolute inset-0"
      style="background: radial-gradient(circle closest-side,
        transparent 80%,
        rgba(120, 185, 255, 0.35) 84%,
        rgba(60, 130, 255, 0.12) 90%,
        transparent 100%)"
    ></div>

    <!-- The globe -->
    <canvas
      ref="canvas"
      :width="S"
      :height="S"
      class="relative h-full w-full cursor-grab active:cursor-grabbing"
      style="touch-action: pan-y"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
    ></canvas>

    <p v-if="status" class="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-amber-300">
      {{ status }}
    </p>

    <!-- Landslide risk badge -->
    <div class="glass-card pointer-events-none absolute right-2 top-10 flex items-center gap-3 px-4 py-3">
      <span class="text-2xl text-risk-veryhigh">⚠</span>
      <div>
        <p class="text-xs text-slate-300">Landslide Risk</p>
        <p class="text-sm font-bold text-risk-veryhigh">High</p>
      </div>
    </div>
  </div>
</template>