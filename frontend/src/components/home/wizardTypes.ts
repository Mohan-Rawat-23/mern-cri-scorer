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
  matchId?: string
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

  tossMethod: 'coin' | 'record' | 'manual' | null
  tossResult: 'heads' | 'tails' | null
  tossWinner: 'A' | 'B' | null
  tossDecision: 'bat' | 'bowl' | null
  battingFirstTeam: 'A' | 'B' | null
  bowlingFirstTeam: 'A' | 'B' | null
  matchStatus: 'setup' | 'starting' | 'in-progress'
  totalRuns: number
  totalWickets: number
  currentOver: number
  currentBall: number
}
