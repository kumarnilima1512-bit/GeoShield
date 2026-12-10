// Shared dashboard state. The panel, map and charts all read from here,
// so when you change something in one place, everything updates.

type PlaceType = ReturnType<typeof usePlaces>[number]

// TEMPORARY formula so the UI works before the real ML model is ready.
// The model team / Nilima will replace this with a real API call.
export function predictRisk(place: PlaceType, type: 'landslide' | 'flood') {
  const p = place.params
  let raw: number

  if (type === 'landslide') {
    raw =
      Math.min(p.rainfall / 200, 1) * 0.35 +
      Math.min(p.slope / 45, 1) * 0.35 +
      (1 - p.ndvi) * 0.15 +
      (1 / (1 + p.river)) * 0.15
  } else {
    raw =
      Math.min(p.rainfall / 250, 1) * 0.4 +
      (1 - Math.min(p.elevation, 2000) / 2000) * 0.3 +
      (1 / (1 + p.river)) * 0.3
  }

  const probability = Math.round(100 / (1 + Math.exp(-(raw - 0.42) * 8)))
  const level =
    probability < 30 ? 'Low' : probability < 55 ? 'Moderate' : probability < 85 ? 'High' : 'Very High'

  return { probability, level }
}

export function useDashboard() {
  const place = useState<PlaceType>('dash-place', () => usePlaces()[0])
  const type = useState<'landslide' | 'flood'>('dash-type', () => 'landslide')
  const analysing = useState('dash-analysing', () => false)
  const result = useState('dash-result', () => predictRisk(usePlaces()[0], 'landslide'))

  async function runPrediction() {
    analysing.value = true
    // TODO (Nilima / model team): call the real prediction API here
    await new Promise((resolve) => setTimeout(resolve, 1000))
    result.value = predictRisk(place.value, type.value)
    analysing.value = false
  }

  return { place, type, analysing, result, runPrediction }
}