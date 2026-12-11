type PlaceType = ReturnType<typeof usePlaces>[number]

// This is the shape the frontend expects back from the model
type ForecastPoint = { date: string; value: number } // value is 0 to 100

type RiskResult = {
  probability: number // 0 to 100 (required)
  level: string // 'Low' | 'Moderate' | 'High' | 'Very High' (required)
  summary?: string // one or two sentences explaining the result
  insights?: { label: string; level: string; value: number }[] // value is the bar fill, 0 to 100
  forecast?: { '7D'?: ForecastPoint[]; '30D'?: ForecastPoint[]; '90D'?: ForecastPoint[] }
  zones?: any // GeoJSON risk areas for the map
}

// One colour per risk level, used by the map, gauge and bars
export function riskColor(level?: string) {
  const map: Record<string, string> = {
    Low: '#22c55e',
    Moderate: '#eab308',
    High: '#f97316',
    'Very High': '#ef4444',
  }
  return map[level ?? ''] ?? '#4ade80'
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
      // backend work / model team: this is the ONE place that talks to the backend.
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