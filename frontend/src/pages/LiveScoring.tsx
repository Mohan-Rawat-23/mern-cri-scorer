import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { QuickMatchState } from '../components/home/wizardTypes'
import { recordBall, undoBall } from '../services/api'

type EventKind = 'runs' | 'wide' | 'no-ball' | 'bye' | 'leg-bye' | 'wicket'
type BallEvent = { kind: EventKind; value: number; legal: boolean; label: string }
type ScoreState = { runs: number; wickets: number; legalBalls: number; events: BallEvent[]; strikerRuns: number; strikerBalls: number; fours: number; sixes: number }

const emptyScore: ScoreState = { runs: 0, wickets: 0, legalBalls: 0, events: [], strikerRuns: 0, strikerBalls: 0, fours: 0, sixes: 0 }

export default function LiveScoring() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = (location.state as { match?: QuickMatchState } | null)?.match ?? readMatch()
  const [score, setScore] = useState<ScoreState>(() => readScore() ?? emptyScore)
  const [striker, setStriker] = useState('Opening batsman')
  const [nonStriker] = useState('Non-striker')
  const [bowler, setBowler] = useState('Opening bowler')
  const [message, setMessage] = useState('Select a scoring option to record the first ball.')

  useEffect(() => { sessionStorage.setItem('cricketscore-live-score', JSON.stringify(score)) }, [score])
  if (!match) return <section className="container page-placeholder"><h1>No active match</h1><button className="button button-primary" onClick={() => navigate('/')}>Back home</button></section>

  const overs = `${Math.floor(score.legalBalls / 6)}.${score.legalBalls % 6}`
  const battingTeam = match.battingFirstTeam === 'A' ? match.teamA : match.teamB
  const bowlingTeam = match.bowlingFirstTeam === 'A' ? match.teamA : match.teamB
  const runRate = score.legalBalls ? (score.runs / score.legalBalls * 6).toFixed(2) : '0.00'
  const overBalls = score.events.slice(-6)

  const record = (kind: EventKind, value: number, legal: boolean, label: string) => {
    if (match.matchId) recordBall(match.matchId, { kind, value, legal, label }).catch(() => setMessage('Ball saved locally; backend could not be reached.'))
    setScore(current => ({
      ...current,
      runs: current.runs + value,
      wickets: current.wickets + (kind === 'wicket' ? 1 : 0),
      legalBalls: current.legalBalls + (legal ? 1 : 0),
      events: [...current.events, { kind, value, legal, label }],
      strikerRuns: current.strikerRuns + (kind === 'runs' ? value : 0),
      strikerBalls: current.strikerBalls + (legal ? 1 : 0),
      fours: current.fours + (kind === 'runs' && value === 4 ? 1 : 0),
      sixes: current.sixes + (kind === 'runs' && value === 6 ? 1 : 0),
    }))
    setMessage(kind === 'wicket' ? 'Wicket recorded. Select the incoming batsman.' : legal && (score.legalBalls + 1) % 6 === 0 ? 'End of over. Select the next bowler.' : 'Ball recorded.')
    if (legal && (score.legalBalls + 1) % 6 === 0) setTimeout(() => setStriker(current => current), 0)
  }

  const undo = () => { if (match.matchId) undoBall(match.matchId).catch(() => setMessage('Undo saved locally; backend could not be reached.')); setScore(current => current.events.length ? current.events.slice(0, -1).reduce((next, event) => applyEvent(next, event), emptyScore) : current) }

  return <main className="live-scoring-page"><div className="container live-scoring"><div className="score-topbar"><button className="back-button" onClick={() => navigate('/')}>← Home</button><span className="match-live">● MATCH IN PROGRESS</span><button className="undo-button" disabled={!score.events.length} onClick={undo}>↶ Undo</button></div><section className="score-header"><small>{match.teamA} vs {match.teamB} · {match.selectedOvers} overs</small><h1>{battingTeam}</h1><p>Batting · Bowling: {bowlingTeam}</p><strong>{score.runs}/{score.wickets}</strong><span>Overs {overs} / {match.selectedOvers} · CRR {runRate}</span></section><section className="score-grid"><div className="score-main"><div className="players-card"><Player name={striker} runs={score.strikerRuns} balls={score.strikerBalls} active /><Player name={nonStriker} runs={0} balls={0} /></div><div className="current-over"><div><strong>Current over</strong><span>{message}</span></div><div className="ball-history">{overBalls.length ? overBalls.map((event, index) => <b key={`${index}-${event.label}`}>{event.label}</b>) : <small>No balls yet</small>}</div></div><ScoringButtons onRecord={record} /></div><aside className="bowler-card"><span className="section-kicker">CURRENT BOWLER</span><h2>{bowler}</h2><p>0.0 overs · 0 runs · 0 wickets</p><button className="button button-secondary" onClick={() => setBowler(window.prompt('Bowler name', bowler) || bowler)}>Change bowler</button><div className="score-facts"><span>Target <b>—</b></span><span>RRR <b>—</b></span></div></aside></section></div></main>
}

function Player({ name, runs, balls, active }: { name: string; runs: number; balls: number; active?: boolean }) { return <div className={`player-row ${active ? 'active' : ''}`}><span className="player-dot">{active ? '●' : '○'}</span><strong>{name}</strong><span>{runs} ({balls})</span></div> }

function ScoringButtons({ onRecord }: { onRecord: (kind: EventKind, value: number, legal: boolean, label: string) => void }) { return <div className="scoring-buttons"><div className="run-buttons">{[0, 1, 2, 3, 4, 6].map(run => <button key={run} onClick={() => onRecord('runs', run, true, String(run))}>{run}</button>)}</div><div className="extra-buttons"><button onClick={() => onRecord('wide', 1, false, 'Wd')}>Wide</button><button onClick={() => onRecord('no-ball', 1, false, 'Nb')}>No ball</button><button onClick={() => onRecord('bye', 1, true, 'B')}>Bye</button><button onClick={() => onRecord('leg-bye', 1, true, 'Lb')}>Leg bye</button><button className="wicket-button" onClick={() => onRecord('wicket', 0, true, 'W')}>Wicket</button></div></div> }

function applyEvent(state: ScoreState, event: BallEvent): ScoreState { return { ...state, runs: state.runs + event.value, wickets: state.wickets + (event.kind === 'wicket' ? 1 : 0), legalBalls: state.legalBalls + (event.legal ? 1 : 0), events: [...state.events, event], strikerRuns: state.strikerRuns + (event.kind === 'runs' ? event.value : 0), strikerBalls: state.strikerBalls + (event.legal ? 1 : 0), fours: state.fours + (event.kind === 'runs' && event.value === 4 ? 1 : 0), sixes: state.sixes + (event.kind === 'runs' && event.value === 6 ? 1 : 0) } }
function readMatch(): QuickMatchState | null { const saved = sessionStorage.getItem('cricketscore-quick-match'); return saved ? JSON.parse(saved) as QuickMatchState : null }
function readScore(): ScoreState | null { const saved = sessionStorage.getItem('cricketscore-live-score'); return saved ? JSON.parse(saved) as ScoreState : null }
