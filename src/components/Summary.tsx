import type { Persona, DayStats } from '../types'
import type { ChoiceRecord } from '../App'
import './Summary.css'

interface Props {
  persona: Persona
  choices: ChoiceRecord[]
  onRestart: () => void
}

function computeStats(base: DayStats, choices: ChoiceRecord[], persona: Persona): DayStats {
  const stats = { ...base }
  for (const c of choices) {
    const hourEntry = persona.hours.find(h => h.hour === c.hour)
    if (!hourEntry?.choices) continue
    const chosen = hourEntry.choices[c.choiceIndex]
    if (chosen.stats) {
      stats.workHours += chosen.stats.workHours ?? 0
      stats.caregivingHours += chosen.stats.caregivingHours ?? 0
      stats.selfCareMinutes += chosen.stats.selfCareMinutes ?? 0
      stats.commutingMinutes += chosen.stats.commutingMinutes ?? 0
      stats.sleepHours += chosen.stats.sleepHours ?? 0
    }
  }
  // Clamp
  stats.selfCareMinutes = Math.max(0, stats.selfCareMinutes)
  stats.sleepHours = Math.max(3, stats.sleepHours)
  return stats
}

const statLabels: { key: keyof DayStats; label: string; unit: string; icon: string }[] = [
  { key: 'workHours', label: 'Working', unit: 'hrs', icon: '💼' },
  { key: 'caregivingHours', label: 'Caregiving', unit: 'hrs', icon: '🤲' },
  { key: 'commutingMinutes', label: 'Commuting', unit: 'min', icon: '🚶' },
  { key: 'selfCareMinutes', label: 'Self-Care', unit: 'min', icon: '🌿' },
  { key: 'sleepHours', label: 'Sleep', unit: 'hrs', icon: '😴' },
]

export default function Summary({ persona, choices, onRestart }: Props) {
  const stats = computeStats(persona.baseStats, choices, persona)
  const totalAccountedHours =
    stats.workHours +
    stats.caregivingHours +
    stats.commutingMinutes / 60 +
    stats.selfCareMinutes / 60 +
    stats.sleepHours
  const freeHours = Math.max(0, 24 - totalAccountedHours)

  return (
    <div className="summary">
      <div className="summary-inner">
        <p className="summary-label">End of Day</p>
        <h1 className="summary-title">{persona.name}'s Day Is Over</h1>
        <p className="summary-tagline">{persona.tagline}</p>

        {/* Stats */}
        <div className="summary-stats">
          {statLabels.map(({ key, label, unit, icon }) => {
            const val = stats[key]
            return (
              <div className="stat-row" key={key}>
                <span className="stat-icon">{icon}</span>
                <span className="stat-label">{label}</span>
                <span className="stat-bar-track">
                  <span
                    className="stat-bar-fill"
                    style={{ width: `${Math.min(100, (Number(val) / (unit === 'min' ? 120 : 14)) * 100)}%` }}
                  />
                </span>
                <span className="stat-value">
                  {typeof val === 'number' ? (Number.isInteger(val) ? val : val.toFixed(1)) : val} {unit}
                </span>
              </div>
            )
          })}
          <div className="stat-row stat-free">
            <span className="stat-icon">⏳</span>
            <span className="stat-label">Free Time</span>
            <span className="stat-bar-track">
              <span className="stat-bar-fill stat-bar-free" style={{ width: `${Math.min(100, (freeHours / 14) * 100)}%` }} />
            </span>
            <span className="stat-value">{freeHours.toFixed(1)} hrs</span>
          </div>
        </div>

        {/* Choices recap */}
        {choices.length > 0 && (
          <div className="summary-choices">
            <h3 className="summary-section-title">Your Choices</h3>
            {choices.map((c, i) => {
              const hourEntry = persona.hours.find(h => h.hour === c.hour)
              return (
                <div className="choice-recap" key={i}>
                  <div className="choice-recap-hour">{hourEntry?.title}</div>
                  <div className="choice-recap-text">
                    {hourEntry?.choices?.[c.choiceIndex]?.text}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Reflection */}
        <div className="summary-reflection">
          <h3 className="summary-section-title">Reflection</h3>
          <p className="summary-reflection-text">{persona.endOfDayReflection}</p>
        </div>

        <div className="summary-actions">
          <button className="summary-restart" onClick={onRestart}>
            Walk Another Life
          </button>
        </div>

        <footer className="summary-footer">
          <p>No right answers. No wrong choices. Just perspective.</p>
        </footer>
      </div>
    </div>
  )
}
