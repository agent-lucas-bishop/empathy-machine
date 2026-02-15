// Maps hour (5-23) to a color temperature
export function getTimeColor(hour: number): { bg: string; accent: string; gradient: string } {
  if (hour <= 6) {
    // Pre-dawn: deep indigo/navy
    return {
      bg: '#0a0e1a',
      accent: '#4a6fa5',
      gradient: 'linear-gradient(180deg, #0a0e1a 0%, #0d1525 100%)'
    }
  } else if (hour <= 8) {
    // Early morning: cool blue with warm hints
    return {
      bg: '#0d1520',
      accent: '#6a8fc4',
      gradient: 'linear-gradient(180deg, #0d1520 0%, #141820 100%)'
    }
  } else if (hour <= 11) {
    // Morning: warming up
    return {
      bg: '#12140e',
      accent: '#a89060',
      gradient: 'linear-gradient(180deg, #12140e 0%, #181610 100%)'
    }
  } else if (hour <= 14) {
    // Midday: warm, bright
    return {
      bg: '#161410',
      accent: '#c4956a',
      gradient: 'linear-gradient(180deg, #161410 0%, #1a1612 100%)'
    }
  } else if (hour <= 17) {
    // Afternoon: golden
    return {
      bg: '#181410',
      accent: '#c48a5a',
      gradient: 'linear-gradient(180deg, #181410 0%, #1a150e 100%)'
    }
  } else if (hour <= 19) {
    // Evening: warm amber to deep
    return {
      bg: '#16100c',
      accent: '#b07040',
      gradient: 'linear-gradient(180deg, #16100c 0%, #120e0c 100%)'
    }
  } else if (hour <= 21) {
    // Night: deep purple
    return {
      bg: '#10080e',
      accent: '#8a6090',
      gradient: 'linear-gradient(180deg, #10080e 0%, #0e0810 100%)'
    }
  } else {
    // Late night: deep dark
    return {
      bg: '#0a0610',
      accent: '#6a5080',
      gradient: 'linear-gradient(180deg, #0a0610 0%, #080510 100%)'
    }
  }
}

export function formatHour(hour: number): string {
  if (hour === 0 || hour === 24) return '12:00 AM'
  if (hour === 12) return '12:00 PM'
  if (hour < 12) return `${hour}:00 AM`
  return `${hour - 12}:00 PM`
}
