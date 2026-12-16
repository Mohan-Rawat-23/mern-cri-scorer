import { useState } from 'react'
import type { GullyRulesState } from './wizardTypes'

type Props = {
  value: GullyRulesState
  onChange: (value: GullyRulesState) => void
}

export default function GullyRules({ value, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const enabled = Object.values(value).filter(Boolean).length
  const summary = enabled === 0
    ? 'None on'
    : `${enabled} rule${enabled === 1 ? '' : 's'} on`

  const toggle = (key: keyof GullyRulesState) => {
    onChange({
      ...value,
      [key]: !value[key],
    })
  }

  return (
    <>
      <button
        className="rules-card"
        type="button"
        onClick={() => setOpen(true)}
      >
        <span className="rules-icon">☷</span>

        <span>
          <strong>Gully rules</strong>
          <small>Optional. Wides, free hits and mid-match overs.</small>
        </span>

        <b>{summary}</b>
      </button>

      {open && (
        <div className="rules-backdrop" onClick={() => setOpen(false)}>
          <div
            className="rules-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rules-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="picker-close"
              type="button"
              onClick={() => setOpen(false)}
            >
              ×
            </button>

            <h2 id="rules-title">Gully rules</h2>

            <RuleToggle
              title="No runs for wides & no-balls"
              description="Still re-bowled, but no extra penalty run is added."
              checked={value.noRunsForWidesAndNoBalls}
              onChange={() => toggle('noRunsForWidesAndNoBalls')}
            />

            <RuleToggle
              title="No free hits"
              description="A no-ball doesn't award a free hit."
              checked={value.noFreeHits}
              onChange={() => toggle('noFreeHits')}
            />

            <RuleToggle
              title="Change overs mid-match"
              description="Adjust the total overs after the match has started."
              checked={value.changeOversMidMatch}
              onChange={() => toggle('changeOversMidMatch')}
            />

            <button
              className="rules-done"
              type="button"
              onClick={() => setOpen(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  )
}

type RuleToggleProps = {
  title: string
  description: string
  checked: boolean
  onChange: () => void
}

function RuleToggle({
  title,
  description,
  checked,
  onChange,
}: RuleToggleProps) {
  return (
    <div className="rule-row">
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>

      <button
        className={`toggle ${checked ? 'on' : ''}`}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
      >
        <i />
      </button>
    </div>
  )
}
