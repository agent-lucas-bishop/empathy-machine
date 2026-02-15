import { useState, useEffect, useRef } from 'react'
import type { Persona } from '../types'
import type { ChoiceRecord } from '../App'
import { getTimeColor, formatHour } from '../utils/timeColors'
import './DayWalkthrough.css'

interface Props {
  persona: Persona
  onComplete: (choices: ChoiceRecord[]) => void
}

export default function DayWalkthrough({ persona, onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [choices, setChoices] = useState<ChoiceRecord[]>([])
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)
  const [showConsequence, setShowConsequence] = useState(false)
  const [fadeIn, setFadeIn] = useState(true)
  const contentRef = useRef<HTMLDivElement>(null)

  const hour = persona.hours[currentIndex]
  const colors = getTimeColor(hour.hour)
  const progress = ((currentIndex + 1) / persona.hours.length) * 100

  useEffect(() => {
    setFadeIn(false)
    const t = setTimeout(() => setFadeIn(true), 50)
    return () => clearTimeout(t)
  }, [currentIndex])

  const handleChoice = (idx: number) => {
    if (!hour.choices) return
    setSelectedChoice(idx)
    setShowConsequence(true)
    setChoices(prev => [...prev, {
      hour: hour.hour,
      choiceIndex: idx,
      consequence: hour.choices![idx].consequence,
    }])
  }

  const advance = () => {
    if (currentIndex >= persona.hours.length - 1) {
      onComplete(choices)
      return
    }
    setSelectedChoice(null)
    setShowConsequence(false)
    setCurrentIndex(prev => prev + 1)
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const canAdvance = !hour.choices || selectedChoice !== null

  return (
    <div className="walkthrough" style={{ background: colors.gradient }}>
      {/* Progress bar */}
      <div className="wt-progress-track">
        <div className="wt-progress-fill" style={{ width: `${progress}%`, background: colors.accent }} />
      </div>

      {/* Header */}
      <header className="wt-header">
        <div className="wt-persona-tag" style={{ color: colors.accent }}>
          {persona.name}'s Day — {persona.role}
        </div>
        <div className="wt-time">{formatHour(hour.hour)}</div>
      </header>

      {/* Content */}
      <div className={`wt-content ${fadeIn ? 'wt-fade-in' : 'wt-fade-out'}`} ref={contentRef}>
        <div className="wt-hour-label" style={{ color: colors.accent }}>{formatHour(hour.hour)}</div>
        <h2 className="wt-title">{hour.title}</h2>
        <p className="wt-description">{hour.description}</p>

        {/* Choices */}
        {hour.choices && !showConsequence && (
          <div className="wt-choices">
            <p className="wt-choices-prompt">What do you do?</p>
            {hour.choices.map((choice, idx) => (
              <button
                key={idx}
                className="wt-choice-btn"
                style={{ borderColor: `${colors.accent}40` }}
                onClick={() => handleChoice(idx)}
              >
                {choice.text}
              </button>
            ))}
          </div>
        )}

        {/* Consequence */}
        {showConsequence && selectedChoice !== null && hour.choices && (
          <div className="wt-consequence">
            <div className="wt-consequence-label" style={{ color: colors.accent }}>What happens:</div>
            <p className="wt-consequence-text">{hour.choices[selectedChoice].consequence}</p>
          </div>
        )}

        {/* Reflective prompt */}
        {hour.reflectivePrompt && (
          <div className="wt-reflect">
            <div className="wt-reflect-label">Pause and consider:</div>
            <p className="wt-reflect-text">{hour.reflectivePrompt}</p>
          </div>
        )}

        {/* Advance button */}
        {canAdvance && (
          <button
            className="wt-advance"
            style={{ background: `${colors.accent}20`, borderColor: `${colors.accent}50`, color: colors.accent }}
            onClick={advance}
          >
            {currentIndex >= persona.hours.length - 1 ? 'See Your Day' : 'Next Hour →'}
          </button>
        )}

        {/* Timeline dots */}
        <div className="wt-timeline">
          {persona.hours.map((h, i) => (
            <div
              key={i}
              className={`wt-dot ${i === currentIndex ? 'wt-dot-active' : ''} ${i < currentIndex ? 'wt-dot-done' : ''}`}
              style={i === currentIndex ? { background: colors.accent } : undefined}
              title={formatHour(h.hour)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
