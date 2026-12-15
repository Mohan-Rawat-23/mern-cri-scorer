import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import './App.css'

type LiveMatch = {
  league: string
  home: string
  away: string
  homeCode: string
  awayCode: string
  score: string
  overs: string
  note: string
  colors: [string, string]
}

type UpcomingMatch = {
  time: string
  home: string
  away: string
  h: string
  a: string
  color: string
}

type Result = {
  event: string
  home: string
  away: string
  score: string
}

type TeamColorStyle = CSSProperties & { '--team-color': string }

const liveMatches: LiveMatch[] = [
  { league: 'LOCAL PREMIER LEAGUE · FINAL', home: 'Rajasthan Royals', away: 'Gujarat Titans', homeCode: 'RR', awayCode: 'GT', score: '168/4', overs: '18.2', note: 'GT need 11 runs in 10 balls', colors: ['#e454a2', '#6287f5'] },
]

const upcoming: UpcomingMatch[] = [
  { time: 'TODAY · 7:30 PM', home: 'Chennai Super Kings', away: 'Gujarat Titans', h: 'CSK', a: 'GT', color: '#f2c94c' },
  { time: 'TOMORROW · 3:30 PM', home: 'Mumbai Indians', away: 'Punjab Kings', h: 'MI', a: 'PBKS', color: '#438bd2' },
]

const results: Result[] = [
  { event: 'RCB won by 6 wickets', home: 'RCB', away: 'PBKS', score: '172/4 · 168/8' },
  { event: 'CSK won by 18 runs', home: 'CSK', away: 'MI', score: '194/6 · 176/9' },
]

function Brand() {
  return <Link className="brand" to="/" aria-label="CricketScore home"><span className="brand-mark">◉</span><span>Cricket<span className="brand-light">Score</span></span></Link>
}

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          {['Home', 'Matches', 'Tournaments', 'Teams', 'Players', 'Points Table'].map((item, index) => <a className={index === 0 ? 'nav-link active' : 'nav-link'} href={index === 0 ? '#home' : `#${item.toLowerCase().replaceAll(' ', '-')}`} key={item}>{item}</a>)}
        </nav>
        <div className="nav-actions"><button className="icon-button" aria-label="Search">⌕</button><Link className="login-link" to="/login">Log in</Link><Link className="register-button" to="/register">Register</Link><button className="menu-button" aria-label="Open menu">☰</button></div>
      </header>

      <main id="home" className="page-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy"><span className="eyebrow"><span className="live-dot" /> THE GAME, LIVE</span><h1 id="hero-title">Local Premier<br /><span>League 2025</span></h1><p>Live scores <i /> Match updates <i /> Stats that matter</p><a className="hero-cta" href="#live">Follow the action <span>↗</span></a></div>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-ball">✦</div><div className="hero-stamp">PLAY<br />BOLD<span>EST. 2025</span></div>
        </section>

        <div className="section-heading"><div><span className="section-kicker">THE LATEST</span><h2>Match centre</h2></div><a href="#matches" className="text-link">All matches <span>→</span></a></div>
        <div className="match-grid">
          <section className="panel live-panel" id="live"><div className="panel-heading"><div><span className="live-pill"><span /> LIVE NOW</span><h3>{liveMatches[0].league}</h3></div><button className="more-button" aria-label="More live match options">···</button></div>
            {liveMatches.map((match) => <article className="score-card" key={match.homeCode}>
              <div className="score-meta"><span>🏏 &nbsp;{match.home} vs {match.away}</span><span className="innings">2ND INNINGS</span></div>
              <div className="teams-score"><div className="team-side"><span className="team-crest" style={{ '--team-color': match.colors[0] } as TeamColorStyle}>{match.homeCode.slice(0, 1)}</span><div><span className="team-code">{match.homeCode}</span><strong>{match.score}<small> ({match.overs})</small></strong></div></div><span className="versus">VS</span><div className="team-side away"><div><span className="team-code">{match.awayCode}</span><small className="team-label">{match.away}</small></div><span className="team-crest" style={{ '--team-color': match.colors[1] } as TeamColorStyle}>{match.awayCode.slice(0, 1)}</span></div></div>
              <div className="match-status"><span className="status-line" />{match.note}<span className="status-line" /></div>
              <div className="score-footer"><span>CRR <b>9.16</b></span><span>RRR <b>6.60</b></span><a href="#live-match">Match centre <span>→</span></a></div>
            </article>)}
            <div className="live-extra"><span className="mini-live">●</span> Last over <div className="ball-row"><span>1</span><span className="ball-four">4</span><span>0</span><span className="ball-six">6</span><span>1</span><span>1</span></div><a href="#commentary">Commentary →</a></div>
          </section>

            <div className="side-stack"><section className="panel compact-panel"><div className="panel-heading"><div><span className="section-kicker">UP NEXT</span><h3>Upcoming matches</h3></div><a className="small-arrow" href="#upcoming" aria-label="View upcoming matches">↗</a></div>{upcoming.map((match) => <article className="fixture-row" key={match.h}><div className="fixture-time">{match.time}</div><div className="fixture-teams"><span><i className="tiny-crest" style={{ '--team-color': match.color } as TeamColorStyle}>{match.h.slice(0, 1)}</i>{match.h}</span><b>vs</b><span>{match.a}<i className="tiny-crest blue">{match.a.slice(0, 1)}</i></span></div></article>)}</section>
            <section className="panel compact-panel results-panel"><div className="panel-heading"><div><span className="section-kicker">RECENT ACTION</span><h3>Results</h3></div><a className="small-arrow" href="#results" aria-label="View all results">↗</a></div>{results.map((result) => <article className="result-row" key={result.home}><span className="result-icon">✓</span><div><strong>{result.event}</strong><div className="result-teams">{result.home}<span>{result.score}</span>{result.away}</div></div></article>)}</section></div>
        </div>
        <footer className="site-footer"><Brand /><span>Every ball tells a story.</span><span>© 2025 CricketScore</span></footer>
      </main>
    </div>
  )
}

export default App
