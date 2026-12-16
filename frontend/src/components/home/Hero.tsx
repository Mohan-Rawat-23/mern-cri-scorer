import { useState } from 'react'
import { Link } from 'react-router-dom'
import OversSelection from './OversSelection'
import StepIndicator from './StepIndicator'
import type { QuickMatchState } from './wizardTypes'

const teamColors = [
  '#e52d35', '#a9d4f0', '#159447', '#ffba43',
  '#ff7626', '#8627a7', '#f51f5a', '#008f84',
  '#09a7bd', '#6db64d', '#3b52b2', '#785346',
  '#7e7e7e', '#202020', '#202e91', '#a10d50',
]

const teamShades = [
  'linear-gradient(135deg,#f2d13e,#287b88)',
  'linear-gradient(135deg,#087bd6,#6eb2ed)',
  'linear-gradient(135deg,#e32332,#301b22)',
  'linear-gradient(135deg,#7c35b0,#d5a63b)',
  'linear-gradient(135deg,#ff7a20,#f52223)',
  'linear-gradient(135deg,#26358e,#e01a58)',
  'linear-gradient(135deg,#f02093,#4534a6)',
  'linear-gradient(135deg,#e76576,#dec4c9)',
  'linear-gradient(135deg,#29364f,#9aa6b8)',
  'linear-gradient(135deg,#008aa4,#00547b)',
  'linear-gradient(135deg,#e5006f,#411431)',
  'linear-gradient(135deg,#e74620,#552014)',
  'linear-gradient(135deg,#008d50,#004e34)',
  'linear-gradient(135deg,#00a3b8,#e84f89)',
  'linear-gradient(135deg,#8fc349,#27391e)',
  'linear-gradient(135deg,#28428d,#e46c3b)',
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="hero-badge">
          <b>FREE</b> Web cricket scorer
        </span>

        <h1>
          The cricket
          <br />
          <em>scoring</em>
          <br />
          website
        </h1>

        <p>
          Score a live match ball-by-ball, right here in your browser: team names,
          overs, toss, first ball. No login, no download.
        </p>

        <div className="hero-pills">
          <span>● &nbsp;Free</span>
          <span>♙ &nbsp;No login</span>
          <span>● &nbsp;No download</span>
          <span>⚯ &nbsp;Ball-by-ball</span>
        </div>

        <small>
          Want saved matches and player stats?{' '}
          <Link to="/register">Get the free app</Link>
        </small>
      </div>

      <QuickMatch />
    </section>
  )
}

function QuickMatch() {
  const [wizard, setWizard] = useState<QuickMatchState>({
    currentStep: 1,
    teamA: '',
    teamB: '',
    teamAColor: '#1489ca',
    teamBColor: '#e53038',
    selectedOvers: 25,
    customOvers: '',
    rules: {
      noRunsForWidesAndNoBalls: false,
      noFreeHits: false,
      changeOversMidMatch: false,
    },
  })
  const [activeTeam, setActiveTeam] = useState<'A' | 'B' | null>(null)

  const chooseColor = (color: string) => {
    if (activeTeam) {
      setWizard(current => ({
        ...current,
        [`team${activeTeam}Color`]: color,
      }))
    }

    setActiveTeam(null)
  }

  const updateWizard = <K extends keyof QuickMatchState>(key: K, value: QuickMatchState[K]) => setWizard(current => ({ ...current, [key]: value }))

  const goToOvers = () => {
    if (wizard.teamA.trim() && wizard.teamB.trim()) updateWizard('currentStep', 2)
  }

  const goToToss = () => updateWizard('currentStep', 3)

  return (
    <div className="quick-match">
      <div className="quick-top">
        <h2>Quick Match</h2>
        <span>Free · No login</span>
      </div>

      <StepIndicator currentStep={wizard.currentStep} />

      {wizard.currentStep === 1 && <>
        <h2>Who’s playing?</h2>
        <p>Name both teams and tap the dot to pick a colour.</p>
        <label className="team-input">♟<input value={wizard.teamA} placeholder="Team A name" onChange={event => updateWizard('teamA', event.target.value)} /><button type="button" className="color-dot" style={{ backgroundColor: wizard.teamAColor }} aria-label="Choose Team A color" onClick={() => setActiveTeam('A')} /></label>
        <label className="team-input">♟<input value={wizard.teamB} placeholder="Team B name" onChange={event => updateWizard('teamB', event.target.value)} /><button type="button" className="color-dot" style={{ backgroundColor: wizard.teamBColor }} aria-label="Choose Team B color" onClick={() => setActiveTeam('B')} /></label>
        <button className="next-button" type="button" disabled={!wizard.teamA.trim() || !wizard.teamB.trim()} onClick={goToOvers}>Next: overs&nbsp; →</button>
        <small>Name both teams to continue.</small>
      </>}

      {wizard.currentStep === 2 && <OversSelection selectedOvers={wizard.selectedOvers} customOvers={wizard.customOvers} rules={wizard.rules} onOversChange={value => updateWizard('selectedOvers', value)} onCustomChange={value => updateWizard('customOvers', value)} onRulesChange={value => updateWizard('rules', value)} onNext={goToToss} onBack={() => updateWizard('currentStep', 1)} />}

      {wizard.currentStep === 3 && <><h2>Who won the toss?</h2><p>{wizard.teamA || 'Team A'} or {wizard.teamB || 'Team B'} bats first.</p><button className="next-button active-button" type="button" onClick={() => updateWizard('currentStep', 4)}>Next: score&nbsp; →</button><button className="back-button" type="button" onClick={() => updateWizard('currentStep', 2)}>← &nbsp;Back to overs</button></>}

      {wizard.currentStep === 4 && <><h2>Ready to score</h2><p>{wizard.teamA} vs {wizard.teamB} · {wizard.selectedOvers} overs per side.</p><button className="next-button active-button" type="button">Start scoring&nbsp; →</button></>}

      {activeTeam && (
        <ColorPicker
          onSelect={chooseColor}
          onClose={() => setActiveTeam(null)}
        />
      )}
    </div>
  )
}

function ColorPicker({
  onSelect,
  onClose,
}: {
  onSelect: (color: string) => void
  onClose: () => void
}) {
  return (
    <div className="color-picker-backdrop" onClick={onClose}>
      <div
        className="color-picker"
        role="dialog"
        aria-label="Select team color"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="picker-close" type="button" onClick={onClose}>
          ×
        </button>

        <h2>Select Team Color</h2>

        <strong>Solid</strong>
        <div className="color-grid">
          {teamColors.map((color) => (
            <button
              key={color}
              type="button"
              style={{ backgroundColor: color }}
              aria-label={`Choose ${color}`}
              onClick={() => onSelect(color)}
            />
          ))}
        </div>

        <strong>Shades</strong>
        <div className="color-grid">
          {teamShades.map((background, index) => (
            <button
              key={background}
              type="button"
              style={{ background }}
              aria-label={`Choose shade ${index + 1}`}
              onClick={() => onSelect(background)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
