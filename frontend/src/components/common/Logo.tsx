import { Link } from 'react-router-dom'

export default function Logo() {
  return <Link className="brand" to="/" aria-label="CricketScore home"><span className="brand-mark">◉</span><span>Cricket<span className="brand-light">Score</span></span></Link>
}
