<script setup lang="ts">
import 'leaflet/dist/leaflet.css'

const { place, result, analysing } = useDashboard()
const pickMode = useState('dash-pick', () => false)

const mapEl = ref<HTMLElement | null>(null)
const base = ref<'satellite' | 'terrain'>('satellite')

const COLORS: Record<string, string> = {
  Low: '#22c55e',
  Moderate: '#eab308',
  High: '#f97316',
  'Very High': '#ef4444',
}
const legend = [
  { label: 'Low Risk', color: COLORS.Low },
  { label: 'Moderate Risk', color: COLORS.Moderate },
  { label: 'High Risk', color: COLORS.High },
  { label: 'Very High Risk', color: COLORS['Very High'] },
]

// Free Esri map tiles (the credit text is shown on the map, as their terms ask)
const TILES = {
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attr: 'Tiles © Esri — Maxar, Earthstar Geographics',
  },
  terrain: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attr: 'Tiles © Esri',
  },
}

let L: any
let map: any
let tiles: any
let overlay: any

function makeTiles() {
  const t = TILES[base.value]
  return L.tileLayer(t.url, { attribution: t.attr, maxZoom: 17 })
}

// Draws the marker and (when the model has answered) the risk area
function drawOverlay() {
  if (!map) return
  overlay.clearLayers()
  const { lat, lon, name } = place.value

  // No result yet: only a small neutral marker
  if (!result.value) {
    L.circleMarker([lat, lon], {
      radius: 7, color: '#ffffff', weight: 2, fillColor: '#4ade80', fillOpacity: 1,
    }).addTo(overlay)
    return
  }

  const level = result.value.level
  const color = COLORS[level] ?? '#4ade80'

  if (result.value.zones) {
    // Detailed zones from the model (GeoJSON). Each feature has properties.level
    L.geoJSON(result.value.zones, {
      style: (f: any) => ({
        color: '#ffffff', weight: 1,
        fillColor: COLORS[f?.properties?.level] ?? color,
        fillOpacity: 0.55,
      }),
    }).addTo(overlay)
  } else {
    // Simple version: a 20 km circle around the point, coloured by the model's risk level
    L.circle([lat, lon], {
      radius: 20000, color, weight: 2, fillColor: color, fillOpacity: 0.3,
    }).addTo(overlay)
  }

  // Pin with a label such as "Darjeeling  Risk: High"
  const wrap = document.createElement('div')
  wrap.className = 'risk-pin'
  const dot = document.createElement('div')
  dot.className = 'risk-pin-dot'
  dot.style.background = color
  const box = document.createElement('div')
  box.className = 'risk-pin-box'
  const title = document.createElement('div')
  title.textContent = name.split(',')[0]
  const line = document.createElement('div')
  line.append('Risk: ')
  const lvl = document.createElement('span')
  lvl.textContent = level
  lvl.style.color = color
  line.append(lvl)
  box.append(title, line)
  wrap.append(dot, box)

  L.marker([lat, lon], {
    icon: L.divIcon({ html: wrap, className: 'risk-pin-wrap', iconSize: [0, 0] }),
  }).addTo(overlay)
}

onMounted(async () => {
  const leaflet: any = await import('leaflet')
  L = leaflet.default ?? leaflet

  map = L.map(mapEl.value!, { zoomControl: false, minZoom: 3 }).setView(
    [place.value.lat, place.value.lon],
    9,
  )
  tiles = makeTiles().addTo(map)
  overlay = L.layerGroup().addTo(map)

  // Map Click mode: clicking sets the location
  map.on('click', (e: any) => {
    if (!pickMode.value) return
    place.value = {
      ...place.value,
      name: 'Custom location',
      lat: Number(e.latlng.lat.toFixed(2)),
      lon: Number(e.latlng.lng.toFixed(2)),
    }
  })

  drawOverlay()
  setTimeout(() => map.invalidateSize(), 250)
})

onBeforeUnmount(() => map?.remove())

watch(base, () => {
  if (!map) return
  map.removeLayer(tiles)
  tiles = makeTiles().addTo(map)
  tiles.bringToBack()
})

// Place changed: fly there and redraw
watch(
  () => [place.value.lat, place.value.lon],
  () => {
    if (!map) return
    map.flyTo([place.value.lat, place.value.lon], Math.max(map.getZoom(), 9), { duration: 1.2 })
    drawOverlay()
  },
)
watch(result, drawOverlay, { deep: true })

const zoomIn = () => map?.zoomIn()
const zoomOut = () => map?.zoomOut()
const recenter = () => map?.flyTo([place.value.lat, place.value.lon], 9, { duration: 1 })
</script>

<template>
  <section class="glass-card relative isolate overflow-hidden p-0">
    <!-- The map -->
    <div ref="mapEl" class="h-[22rem] w-full bg-navy-900 sm:h-[26rem] lg:h-[30rem]" :class="pickMode ? 'cursor-crosshair' : ''"></div>

    <!-- Zoom / locate buttons -->
    <div class="absolute left-3 top-3 z-[1000] flex flex-col gap-2">
      <div class="flex flex-col overflow-hidden rounded-lg bg-white text-lg font-bold text-navy-900 shadow-lg">
        <button class="px-3 py-1.5 hover:bg-slate-200" aria-label="Zoom in" @click="zoomIn">+</button>
        <button class="border-t border-slate-300 px-3 py-1.5 hover:bg-slate-200" aria-label="Zoom out" @click="zoomOut">−</button>
      </div>
      <button class="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy-900 shadow-lg hover:bg-slate-200" aria-label="Go to selected location" @click="recenter">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="3" /><path d="M12 2v4 M12 18v4 M2 12h4 M18 12h4" />
        </svg>
      </button>
    </div>

    <!-- Satellite / Terrain toggle -->
    <div class="absolute right-3 top-3 z-[1000] flex gap-1 rounded-full bg-navy-950/85 p-1 text-xs font-semibold backdrop-blur">
      <button
        class="rounded-full px-3 py-1.5 transition"
        :class="base === 'satellite' ? 'bg-brand text-navy-950' : 'text-slate-200 hover:text-white'"
        @click="base = 'satellite'"
      >
        ◍ Satellite
      </button>
      <button
        class="rounded-full px-3 py-1.5 transition"
        :class="base === 'terrain' ? 'bg-brand text-navy-950' : 'text-slate-200 hover:text-white'"
        @click="base = 'terrain'"
      >
        ▲ Terrain
      </button>
    </div>

    <!-- Legend -->
    <ul class="absolute bottom-6 left-3 z-[1000] space-y-1.5 rounded-xl bg-navy-950/85 p-3 text-xs text-slate-100 backdrop-blur">
      <li v-for="item in legend" :key="item.label" class="flex items-center gap-2">
        <span class="h-3 w-3 rounded-full" :style="{ background: item.color }"></span>
        {{ item.label }}
      </li>
    </ul>

    <!-- Messages -->
    <p
      v-if="analysing"
      class="absolute left-1/2 top-16 z-[1000] -translate-x-1/2 rounded-full bg-navy-950/90 px-4 py-2 text-sm text-white"
    >
      Analysing…
    </p>
    <p
      v-else-if="pickMode"
      class="absolute left-1/2 top-16 z-[1000] -translate-x-1/2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-navy-950"
    >
      Click anywhere on the map to select a point
    </p>
    <p
      v-else-if="!result"
      class="absolute left-1/2 top-16 z-[1000] w-[85%] max-w-sm -translate-x-1/2 rounded-xl bg-navy-950/85 px-4 py-2 text-center text-xs text-slate-200 backdrop-blur"
    >
      Click “Analyse &amp; Predict” to see the risk area for this location.
    </p>
  </section>
</template>

<style>
/* Pin + label drawn on the map (not scoped, because Leaflet creates these elements itself) */
.risk-pin-wrap { background: transparent; border: 0; }
.risk-pin { position: relative; width: 0; height: 0; }
.risk-pin-dot {
  position: absolute; left: -11px; top: -30px;
  width: 22px; height: 22px;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
  border: 2px solid #fff;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.6);
}
.risk-pin-dot::after {
  content: ''; position: absolute; inset: 5px;
  border-radius: 50%; background: #fff;
}
.risk-pin-box {
  position: absolute; left: 16px; top: -46px;
  white-space: nowrap; padding: 6px 10px; border-radius: 10px;
  background: rgba(7, 17, 31, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff; font: 600 12px/1.35 Inter, sans-serif;
}
.leaflet-container { font-family: Inter, sans-serif; }
</style>