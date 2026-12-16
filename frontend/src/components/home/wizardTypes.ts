export type WizardStep =
  | 1
  | 2
  | 3
  | 4

export type GullyRulesState = {
  noRunsForWidesAndNoBalls: boolean
  noFreeHits: boolean
  changeOversMidMatch: boolean
}

export type QuickMatchState = {
  // Current step in the Quick Match wizard.
  currentStep: WizardStep

  // Team names selected in the Teams step.
  teamA: string
  teamB: string

  // Team colors selected from the color picker.
  teamAColor: string
  teamBColor: string

  // Overs selected in the Overs step.
  selectedOvers: number
  customOvers: string

  // Optional Gully Rules settings.
  rules: GullyRulesState
}
