import { navigationItems } from '../../data/navigation.js'

export default function Navigation() {
  return (
    <nav aria-label="Main navigation">
      {navigationItems.map((item) => (
        <a key={item.label} href={item.href}>{item.label}</a>
      ))}
    </nav>
  )
}
