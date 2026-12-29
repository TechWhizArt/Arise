import Newsletter from './Newsletter.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Newsletter />
      <p>© {new Date().getFullYear()} Arise</p>
    </footer>
  )
}
