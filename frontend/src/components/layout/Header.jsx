import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navigation from './Navigation'
import MegaMenu from './MegaMenu'
import { getNavigation } from '../../services/navigationService'
import { useCart } from '../../context/CartContext.jsx'


function Icon({ name }) {
    const common = {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.6,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true
    }

    if (name === 'search') {
        return (
            <svg {...common}>
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
            </svg>
        )
    }

    if (name === 'bag') {
        return (
            <svg {...common}>
                <path d="M5 8h14l1 13H4L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
        )
    }

    return (
        <svg {...common}>
            <circle cx="12" cy="7.5" r="3.5" />
            <path d="M4.5 21c.7-4.1 3.2-6.2 7.5-6.2s6.8 2.1 7.5 6.2" />
        </svg>
    )
}

function Header() {
    const { openCart, count } = useCart()
    const [menus, setMenus] = useState([])
    const [activeMenu, setActiveMenu] = useState(null)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [menuError, setMenuError] = useState(false)

    useEffect(() => {
        let cancelled = false

        getNavigation()
            .then((data) => {
                if (!cancelled) {
                    setMenus(data)
                    setMenuError(false)
                }
            })
            .catch((error) => {
                console.error('Unable to load navigation:', error)

                if (!cancelled) {
                    setMenuError(true)
                }
            })

        return () => {
            cancelled = true
        }
    }, [])

    const selectedMenu = menus.find(
        (menu) => menu.id === activeMenu
    )

    return (
        <header
            className="site-header"
            onMouseLeave={() => setActiveMenu(null)}
        >

            {/* Main header */}
            <div className="header-main">

                <a href="tel:+910000000000" className="contact-link">
                    QUESTIONS? <span></span>
                </a>

                <a href="/" className="brand-logo" aria-label="Arise home">
                    <img src = "../src/assets/ariselogo.png" alt="ARISE"/>

                </a>

                <div className="header-actions">

                    <Link to="/login" aria-label="Create account">
                        <Icon name="user" />
                    </Link>

                    <a href="/search" aria-label="Search">
                        <Icon name="search" />
                    </a>

                    <button type="button" aria-label="Shopping bag" className="cart-action" onClick={openCart}>
                        <Icon name="bag" />
                        <span className="cart-count">{count}</span>
                    </button>

                    <button
                        type="button"
                        className="mobile-menu-button"
                        aria-expanded={mobileOpen}
                        onClick={() => {
                            setMobileOpen(!mobileOpen)
                            setActiveMenu(null)
                        }}
                    >
                        {mobileOpen ? 'CLOSE' : 'MENU'}
                    </button>

                </div>
            </div>

            {/* Navigation */}
            <Navigation
                menus={menus}
                activeMenu={activeMenu}
                onMenuChange={setActiveMenu}
                mobileOpen={mobileOpen}
            />

            {/* Desktop mega menu */}
            {selectedMenu && !mobileOpen && (
                <MegaMenu
                    menu={selectedMenu}
                    onClose={() => setActiveMenu(null)}
                />
            )}

            {menuError && (
                <p className="navigation-error" role="status">
                    Navigation is temporarily unavailable.
                </p>
            )}

        </header>
    )
}

export default Header