import type { QuickMatchState } from './wizardTypes'

type MatchInProgressProps = {
  state: QuickMatchState
  onResume: () => void
  onDiscard: () => void
}

export default function MatchInProgress({
  state,
  onResume,
  onDiscard,
}: MatchInProgressProps) {
  const teamName = state.battingFirstTeam === 'A'
    ? state.teamA
    : state.teamB

  return (
    <div className="match-in-progress">
      <span className="match-live">● MATCH IN PROGRESS</span>

      <h2>
        {state.teamA} <span>vs</span> {state.teamB}
      </h2>

      <p>
        Batting first: <b>{teamName}</b>
      </p>

      <div className="match-score">
        <strong>
          {state.totalRuns}/{state.totalWickets}
        </strong>

        <span>
          First innings · {state.currentOver}.{state.currentBall} /{' '}
          {state.selectedOvers} overs
        </span>
      </div>

      <small>✓ Saved in this tab</small>

      <button
        className="next-button active-button"
        type="button"
        onClick={onResume}
      >
        Resume scoring&nbsp; →
      </button>

      <button
        className="back-button"
        type="button"
        onClick={onDiscard}
      >
        Discard and start a new match
      </button>
    </div>
  )
}
