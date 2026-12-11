type PlaceType = ReturnType<typeof usePlaces>[number]

// This is the shape the frontend expects back from the model
type RiskResult = {
  probability: number // 0 to 100
  level: string // 'Low' | 'Moderate' | 'High' | 'Very High'
  zones?: any // OPTIONAL: GeoJSON of risk areas from the model (see note to Nilima below)
}

export function useDashboard() {
  const place = useState<PlaceType>('dash-place', () => usePlaces()[0])
  const type = useState<'landslide' | 'flood'>('dash-type', () => 'landslide')
  const analysing = useState('dash-analysing', () => false)
  const result = useState<RiskResult | null>('dash-result', () => null) // empty until the model answers
  const error = useState('dash-error', () => '')

  async function runPrediction() {
    analysing.value = true
    error.value = ''
    try {
      // Nilima / model team: this is the ONE place that talks to the backend.
      const data = await $fetch<RiskResult>('/api/predict', {
        method: 'POST',
        body: {
          type: type.value,
          location: { name: place.value.name, lat: place.value.lat, lon: place.value.lon },
          params: place.value.params,
        },
      })
      result.value = data
    } catch {
      result.value = null
      error.value = 'Prediction model is not connected yet.'
    } finally {
      analysing.value = false
    }
  }

  return { place, type, analysing, result, error, runPrediction }
}