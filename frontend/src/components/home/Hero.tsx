import { Link } from 'react-router-dom'

export default function Hero() {
  return <section className="hero"><div className="hero-copy"><span className="hero-badge"><b>FREE</b> Web cricket scorer</span><h1>The cricket<br /><em>scoring</em><br />website</h1><p>Score a live match ball-by-ball, right here in your browser: team names, overs, toss, first ball. No login, no download.</p><div className="hero-pills"><span>● &nbsp;Free</span><span>♙ &nbsp;No login</span><span>● &nbsp;No download</span><span>⚯ &nbsp;Ball-by-ball</span></div><small>Want saved matches and player stats? <Link to="/register">Get the free app</Link></small></div><QuickMatch /></section>
}

function QuickMatch() { return <div className="quick-match"><div className="quick-top"><h2>Quick Match</h2><span>Free · No login</span></div><div className="progress"><b>1<small>Teams</small></b><i /> <b>2<small>Overs</small></b><i /> <b>3<small>Toss</small></b><i /> <b>4<small>Score</small></b></div><h2>Who’s playing?</h2><p>Name both teams and tap the dot to pick a colour.</p><label className="team-input">♟ <input placeholder="Team A name" /><i className="blue-dot" /></label><label className="team-input">♟ <input placeholder="Team B name" /><i className="red-dot" /></label><button className="next-button" type="button">Next: overs&nbsp; →</button><small>Name both teams to continue.</small></div> }
