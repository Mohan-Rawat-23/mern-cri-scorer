import GullyRules from './GullyRules'
import type { GullyRulesState } from './wizardTypes'

const presets = [6, 8, 10, 15, 20, 25, 50]

type Props = {
  selectedOvers: number
  customOvers: string
  rules: GullyRulesState
  onOversChange: (value: number) => void
  onCustomChange: (value: string) => void
  onRulesChange: (value: GullyRulesState) => void
  onNext: () => void
  onBack: () => void
}

export default function OversSelection({
  selectedOvers,
  customOvers,
  rules,
  onOversChange,
  onCustomChange,
  onRulesChange,
  onNext,
  onBack,
}: Props) {
  const setOvers = (value: number) => {
    onOversChange(Math.min(50, Math.max(1, value)))
  }

  const isPreset = presets.includes(selectedOvers)
  const customIsValid =
    customOvers !== '' &&
    Number.isInteger(Number(customOvers)) &&
    Number(customOvers) >= 1 &&
    Number(customOvers) <= 50

  const handleCustom = (value: string) => {
    onCustomChange(value)

    const parsed = Number(value)
    if (
      value !== '' &&
      Number.isInteger(parsed) &&
      parsed >= 1 &&
      parsed <= 50
    ) {
      onOversChange(parsed)
    }
  }

  const selectPreset = (preset: number) => {
    setOvers(preset)
    onCustomChange('')
  }

  return (
    <>
      <h2>How many overs?</h2>

      <p>Overs per side. Tap a preset or use + and −.</p>

      <div className="overs-counter">
        <button
          type="button"
          aria-label="Decrease overs"
          onClick={() => setOvers(selectedOvers - 1)}
        >
          −
        </button>

        <strong>{selectedOvers}</strong>

        <button
          type="button"
          aria-label="Increase overs"
          onClick={() => setOvers(selectedOvers + 1)}
        >
          +
        </button>
      </div>

      <div className="preset-list">
        {presets.map((preset) => (
          <button
            className={selectedOvers === preset ? 'selected' : ''}
            key={preset}
            type="button"
            onClick={() => selectPreset(preset)}
          >
            {preset}
          </button>
        ))}

        <label
          className={!isPreset ? 'selected custom-preset' : 'custom-preset'}
        >
          <span>Custom</span>
          <input
            aria-label="Custom overs"
            type="number"
            min="1"
            max="50"
            value={isPreset ? '' : customOvers}
            onChange={(event) => handleCustom(event.target.value)}
          />
        </label>
      </div>

      <GullyRules value={rules} onChange={onRulesChange} />

      <button
        className="next-button active-button"
        type="button"
        disabled={!isPreset && !customIsValid}
        onClick={onNext}
      >
        Next: toss&nbsp; →
      </button>

      <button className="back-button" type="button" onClick={onBack}>
        ← &nbsp;Back to teams
      </button>
    </>
  )
}
