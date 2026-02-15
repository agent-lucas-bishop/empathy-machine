import { useState } from 'react'
import { personas } from './data/personas'
import type { Persona } from './types'
import LandingPage from './components/LandingPage'
import DayWalkthrough from './components/DayWalkthrough'
import Summary from './components/Summary'
import './App.css'

type Screen = 'landing' | 'walkthrough' | 'summary'

export interface ChoiceRecord {
  hour: number
  choiceIndex: number
  consequence: string
}

function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null)
  const [choices, setChoices] = useState<ChoiceRecord[]>([])

  const handleSelectPersona = (persona: Persona) => {
    setSelectedPersona(persona)
    setChoices([])
    setScreen('walkthrough')
    window.scrollTo(0, 0)
  }

  const handleComplete = (finalChoices: ChoiceRecord[]) => {
    setChoices(finalChoices)
    setScreen('summary')
    window.scrollTo(0, 0)
  }

  const handleRestart = () => {
    setSelectedPersona(null)
    setChoices([])
    setScreen('landing')
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      {screen === 'landing' && (
        <LandingPage personas={personas} onSelect={handleSelectPersona} />
      )}
      {screen === 'walkthrough' && selectedPersona && (
        <DayWalkthrough persona={selectedPersona} onComplete={handleComplete} />
      )}
      {screen === 'summary' && selectedPersona && (
        <Summary persona={selectedPersona} choices={choices} onRestart={handleRestart} />
      )}
    </div>
  )
}

export default App
