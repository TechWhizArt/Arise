import Navigation from './Navigation.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <a className="site-logo" href="/" aria-label="Arise home">ARISE</a>
      <Navigation />
    </header>
  )
}
