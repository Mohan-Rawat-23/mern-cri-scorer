import type { WizardStep } from './wizardTypes'

const steps: Array<{ number: WizardStep; label: string }> = [
  { number: 1, label: 'Teams' },
  { number: 2, label: 'Overs' },
  { number: 3, label: 'Toss' },
  { number: 4, label: 'Score' },
]

type StepIndicatorProps = {
  currentStep: WizardStep
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="progress">
      {steps.map((step, index) => {
        const isComplete = step.number < currentStep
        const isCurrent = step.number === currentStep
        const stateClass = isComplete
          ? 'complete'
          : isCurrent
            ? 'current'
            : ''

        return (
          <div className="progress-step" key={step.number}>
            <b className={stateClass}>
              {isComplete ? '✓' : step.number}
              <small>{step.label}</small>
            </b>

            {index < steps.length - 1 && <i />}
          </div>
        )
      })}
    </div>
  )
}
