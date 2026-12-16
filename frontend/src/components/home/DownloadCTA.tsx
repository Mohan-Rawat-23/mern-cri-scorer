import { Link } from 'react-router-dom'

export default function DownloadCTA() {
  return (
    <section className="container download-cta">
      <div className="cta-icon">◒</div>

      <span className="section-kicker">IN FOUR TAPS</span>

      <h2>How to score a match online.</h2>

      <p>
        GullyCricket is a free cricket scoring website: a live cricket scoring
        app that runs in any web browser, with no download and no login.
      </p>

      <Link className="button button-primary" to="/matches">
        Start scoring <span>→</span>
      </Link>
    </section>
  )
}
