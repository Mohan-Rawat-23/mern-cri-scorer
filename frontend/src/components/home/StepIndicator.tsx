import type { WizardStep } from './wizardTypes'

const steps: Array<{ number: WizardStep }> = [
  { number: 1 },
  { number: 2 },
  { number: 3 },
  { number: 4 },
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
            </b>

            {index < steps.length - 1 && <i />}
          </div>
        )
      })}
    </div>
  )
}
