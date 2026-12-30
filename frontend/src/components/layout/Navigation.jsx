import { useState } from 'react'

function Navigation({ menus, activeMenu, onMenuChange, mobileOpen }) {
  const [mobileActive, setMobileActive] = useState(null)

  const handleClick = (menuId) => {
    if (window.innerWidth <= 768) {
      setMobileActive(mobileActive === menuId ? null : menuId)
    } else {
      onMenuChange(activeMenu === menuId ? null : menuId)
    }
  }

  return (
      <nav
          className={`primary-navigation ${mobileOpen ? 'mobile-open' : ''}`}
          aria-label="Main navigation"
      >
        {menus.map((menu) => (
            <button
                key={menu.id}
                type="button"
                className={`nav-trigger ${
                    activeMenu === menu.id ||
                    mobileActive === menu.id ? 'active' : ''
                }`}
                aria-expanded={
                    activeMenu === menu.id ||
                    mobileActive === menu.id
                }
                onMouseEnter={() => {
                  if (window.innerWidth > 768) {
                    onMenuChange(menu.id)
                  }
                }}
                onClick={() => handleClick(menu.id)}
            >
              {menu.label}
              <span className="nav-chevron">⌄</span>
            </button>
        ))}

        <a href="/collections/new-arrivals" className="nav-direct-link">
          NEW ARRIVALS
        </a>

        <a href="/collections/sale" className="nav-direct-link sale-link">
          SALE
        </a>

        {mobileOpen && (
            <div className="mobile-menu-groups">
              {menus.map((menu) => (
                  mobileActive === menu.id && (
                      <div key={menu.id} className="mobile-menu-content">
                        {menu.groups.map((group) => (
                            <div key={group.title}>
                              <h3>{group.title}</h3>
                              {group.links.map((link) => (
                                  <a href={link.href} key={link.href}>
                                    {link.label}
                                  </a>
                              ))}
                            </div>
                        ))}
                      </div>
                  )
              ))}
            </div>
        )}
      </nav>
  )
}

export default Navigation