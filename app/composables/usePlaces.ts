// Sample places with GIS-style values.
// These are SAMPLE numbers for the UI. Later the backend / model team will provide real data.
export function usePlaces() {
  return [
    { name: 'Darjeeling, West Bengal', lat: 27.04, lon: 88.26,
      params: { rainfall: 142.5, slope: 32.8, elevation: 1867, ndvi: 0.74, soil: 'Loamy', river: 1.2 } },
    { name: 'Kalimpong, West Bengal', lat: 27.06, lon: 88.47,
      params: { rainfall: 118.2, slope: 28.4, elevation: 1247, ndvi: 0.71, soil: 'Clay Loam', river: 0.9 } },
    { name: 'Gangtok, Sikkim', lat: 27.33, lon: 88.61,
      params: { rainfall: 156.8, slope: 35.1, elevation: 1650, ndvi: 0.69, soil: 'Sandy Loam', river: 1.5 } },
    { name: 'Siliguri, West Bengal', lat: 26.71, lon: 88.43,
      params: { rainfall: 96.4, slope: 4.2, elevation: 122, ndvi: 0.52, soil: 'Alluvial', river: 0.6 } },
    { name: 'Chamoli, Uttarakhand', lat: 30.4, lon: 79.32,
      params: { rainfall: 134.0, slope: 38.5, elevation: 2100, ndvi: 0.58, soil: 'Rocky Loam', river: 0.8 } },
    { name: 'Wayanad, Kerala', lat: 11.69, lon: 76.13,
      params: { rainfall: 210.5, slope: 24.6, elevation: 780, ndvi: 0.81, soil: 'Laterite', river: 1.8 } },
  ]
}