import { useEffect, useState, type CSSProperties } from 'react'
import type { QuickMatchState } from './wizardTypes'

type TeamKey = 'A' | 'B'
type Decision = 'bat' | 'bowl'

type TossResult = Pick<
  QuickMatchState,
  | 'tossMethod'
  | 'tossResult'
  | 'tossWinner'
  | 'tossDecision'
  | 'battingFirstTeam'
  | 'bowlingFirstTeam'
>

type Props = {
  state: QuickMatchState
  onComplete: (result: TossResult) => void
  onStart: () => void
  onBack: () => void
}

export default function TossSelection({
  state,
  onComplete,
  onStart,
  onBack,
}: Props) {
  const [coinOpen, setCoinOpen] = useState(false)
  const [recordOpen, setRecordOpen] = useState(false)
  const [flipping, setFlipping] = useState(false)
  const [coin, setCoin] = useState<'heads' | 'tails' | null>(state.tossResult)
  const [winner, setWinner] = useState<TeamKey | null>(state.tossWinner)

  const teamName = (team: TeamKey) => (
    team === 'A' ? state.teamA : state.teamB
  )

  const otherTeam = (team: TeamKey): TeamKey => (
    team === 'A' ? 'B' : 'A'
  )

  const saveToss = (
    team: TeamKey,
    decision: Decision,
    method: TossResult['tossMethod'],
    result: TossResult['tossResult'] = null,
  ) => {
    onComplete({
      tossMethod: method,
      tossResult: result,
      tossWinner: team,
      tossDecision: decision,
      battingFirstTeam: decision === 'bat' ? team : otherTeam(team),
      bowlingFirstTeam: decision === 'bat' ? otherTeam(team) : team,
    })
  }

  useEffect(() => {
    if (!flipping) return

    const timer = window.setTimeout(() => {
      setCoin(Math.random() < 0.5 ? 'heads' : 'tails')
      setWinner(Math.random() < 0.5 ? 'A' : 'B')
      setFlipping(false)
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [flipping])

  const startCoin = () => {
    setCoin(null)
    setWinner(null)
    setCoinOpen(true)
    setFlipping(true)
  }

  const completeCoin = (decision: Decision) => {
    if (!winner) return

    saveToss(winner, decision, 'coin', coin)
    setCoinOpen(false)
  }

  const manualSelect = (team: TeamKey) => {
    saveToss(team, 'bat', 'manual')
  }

  return (
    <div className="toss-selection">
      <h2>Who bats first?</h2>
      <p>
        Flip the coin, enter a toss you already did, or just pick a team.
      </p>

      <div className="toss-actions">
        <button type="button" onClick={startCoin}>
          ◎ &nbsp;Toss a coin
        </button>
        <button type="button" onClick={() => setRecordOpen(true)}>
          ☷ &nbsp;Record toss
        </button>
      </div>

      <div className="team-choice-label">Or pick a team</div>

      <div className="team-choice-list">
        <button
          className={state.battingFirstTeam === 'A' ? 'chosen' : ''}
          type="button"
          style={{ '--team-color': state.teamAColor } as CSSProperties}
          onClick={() => manualSelect('A')}
        >
          {state.teamA}
        </button>

        <button
          className={state.battingFirstTeam === 'B' ? 'chosen' : ''}
          type="button"
          style={{ '--team-color': state.teamBColor } as CSSProperties}
          onClick={() => manualSelect('B')}
        >
          {state.teamB}
        </button>
      </div>

      {state.tossWinner && (
        <div className="toss-summary">
          <strong>
            {teamName(state.tossWinner)} won the toss and chose to{' '}
            {state.tossDecision === 'bat' ? 'bat first' : 'bowl first'}.
          </strong>

          <span>
            Batting first: <b>{teamName(state.battingFirstTeam ?? 'A')}</b>
          </span>

          <button type="button" onClick={() => setRecordOpen(true)}>
            Edit
          </button>
        </div>
      )}

      <button
        className="next-button active-button"
        type="button"
        disabled={!state.battingFirstTeam}
        onClick={onStart}
      >
        Start match&nbsp; →
      </button>

      <button className="back-button" type="button" onClick={onBack}>
        ← &nbsp;Back to overs
      </button>

      {coinOpen && (
        <CoinTossScreen
          coin={coin}
          winnerName={winner ? teamName(winner) : ''}
          flipping={flipping}
          onDecision={completeCoin}
          onAgain={startCoin}
          onClose={() => setCoinOpen(false)}
        />
      )}

      {recordOpen && (
        <RecordToss
          state={state}
          onSave={(team, decision) => {
            saveToss(team, decision, 'record')
            setRecordOpen(false)
          }}
          onClose={() => setRecordOpen(false)}
        />
      )}
    </div>
  )
}

type CoinTossScreenProps = {
  coin: 'heads' | 'tails' | null
  winnerName: string
  flipping: boolean
  onDecision: (decision: Decision) => void
  onAgain: () => void
  onClose: () => void
}

function CoinTossScreen({
  coin,
  winnerName,
  flipping,
  onDecision,
  onAgain,
  onClose,
}: CoinTossScreenProps) {
  return (
    <div className="coin-screen">
      <button className="coin-close" type="button" onClick={onClose}>
        ×
      </button>

      <div className={`coin ${flipping ? 'flipping' : ''}`}>
        {flipping ? '?' : coin === 'heads' ? 'H' : 'T'}
      </div>

      {flipping ? (
        <h2>Flipping...</h2>
      ) : (
        <>
          <h2>{coin?.toUpperCase()}!</h2>
          <p>{winnerName} won the toss!</p>
          <strong>What do they choose?</strong>

          <div className="coin-choice">
            <button type="button" onClick={() => onDecision('bat')}>
              Bat first
            </button>
            <button type="button" onClick={() => onDecision('bowl')}>
              Bowl first
            </button>
          </div>

          <button className="coin-again" type="button" onClick={onAgain}>
            Toss again
          </button>
        </>
      )}
    </div>
  )
}

type RecordTossProps = {
  state: QuickMatchState
  onSave: (team: TeamKey, decision: Decision) => void
  onClose: () => void
}

function RecordToss({ state, onSave, onClose }: RecordTossProps) {
  const [team, setTeam] = useState<TeamKey | null>(state.tossWinner)
  const [decision, setDecision] = useState<Decision | null>(state.tossDecision)

  return (
    <div className="rules-backdrop" onClick={onClose}>
      <div
        className="record-modal"
        role="dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="picker-close" type="button" onClick={onClose}>
          ×
        </button>

        <h2>Record the toss</h2>
        <p>
          Tossed already? Note who won, and the scorecard will show it.
        </p>

        <strong>Who won the toss?</strong>
        <div className="record-options">
          <button
            className={team === 'A' ? 'selected' : ''}
            type="button"
            onClick={() => setTeam('A')}
          >
            {state.teamA}
          </button>
          <button
            className={team === 'B' ? 'selected' : ''}
            type="button"
            onClick={() => setTeam('B')}
          >
            {state.teamB}
          </button>
        </div>

        <strong>Choose to:</strong>
        <div className="record-options">
          <button
            className={decision === 'bat' ? 'selected' : ''}
            type="button"
            onClick={() => setDecision('bat')}
          >
            Bat first
          </button>
          <button
            className={decision === 'bowl' ? 'selected' : ''}
            type="button"
            onClick={() => setDecision('bowl')}
          >
            Bowl first
          </button>
        </div>

        <button
          className="rules-done"
          type="button"
          disabled={!team || !decision}
          onClick={() => team && decision && onSave(team, decision)}
        >
          Save toss
        </button>
      </div>
    </div>
  )
}
