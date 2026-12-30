
function FooterIcon({ name }) {
    const iconProps = {
        width: 34,
        height: 34,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
    }

    if (name === 'instagram') {
        return (
            <svg {...iconProps}>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
        )
    }

    if (name === 'mail') {
        return (
            <svg {...iconProps}>
                <rect x="2.5" y="4.5" width="19" height="15" rx="1" />
                <path d="m3 6 9 7 9-7" />
            </svg>
        )
    }

    return (
        <svg {...iconProps}>
            <path d="m12 2.5 2.9 6 6.6 1-4.8 4.7 1.1 6.7-5.8-3.2-5.8 3.2 1.1-6.7-4.8-4.7 6.6-1 2.9-6Z" />
        </svg>
    )
}

function FooterCard({ icon, title, to, external = false }) {
    const cardContent = (
        <>
            <div className="footer-card-icon">
                <FooterIcon name={icon} />
            </div>

            <div className="footer-card-label">
                {title}
            </div>
        </>
    )

    if (external) {
        return (
            <a
                className="footer-card"
                href={to}
                target="_blank"
                rel="noopener noreferrer"
            >
                {cardContent}
            </a>
        )
    }

    return (
        <a className="footer-card" href={to}>
            {cardContent}
        </a>
    )
}

export default FooterCard
