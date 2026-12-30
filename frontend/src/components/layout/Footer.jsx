
import FooterCard from '../footer/FooterCard'
import '../../styles/footer.css'

const footerSections = [
    {
        title: 'HELP',
        links: [
            { label: 'FAQs', path: '/faq' },
            { label: 'Shipping and Delivery Policy', path: '/shipping-policy' },
            { label: 'Returns & Exchange', path: '/returns' },
            { label: 'Size Guide', path: '/size-guide' },
            { label: 'Track Your Order', path: '/track-order' },
            { label: 'Contact Us', path: '/contact' },
        ],
    },
    {
        title: 'SHOP WITH US',
        links: [
            { label: 'Search', path: '/search' },
            { label: 'All Products', path: '/products' },
            { label: 'For Him Lookbook', path: '/lookbook/men' },
            { label: 'For Her Lookbook', path: '/lookbook/women' },
            { label: 'Shipping Protection', path: '/shipping-protection' },
        ],
    },
    {
        title: 'EXPLORE',
        links: [
            { label: 'Our Story', path: '/our-story' },
            { label: 'Our Fabric', path: '/our-fabric' },
            { label: 'Customer Reviews', path: '/customer-reviews' },
            { label: 'Services', path: '/services' },
            { label: 'Pricing', path: '/pricing' },
            { label: 'Store Locations', path: '/store-locations' },
        ],
    },
]

function Footer() {
    return (
        <footer className="site-footer">

            {/* Main Footer */}
            <div className="footer-main">

                {/* Navigation Columns */}
                {footerSections.map((section) => (
                    <div className="footer-column" key={section.title}>
                        <h3>{section.title}</h3>

                        <ul>
                            {section.links.map((link) => (
                                <li key={link.path}>
                                    <a href={link.path}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                {/* More About Arise */}
                <div className="footer-about">
                    <h2>More About Arise</h2>

                    <div className="footer-cards">

                        <FooterCard
                            icon="instagram"
                            title="Instagram"
                            external
                            to="https://www.instagram.com/"
                        />

                        <FooterCard
                            icon="mail"
                            title="Email Sign Up"
                            to="/newsletter"
                        />

                        <FooterCard
                            icon="star"
                            title="Customer Reviews"
                            to="/customer-reviews"
                        />

                    </div>
                </div>

            </div>

            {/* Payment and Social Section */}
            <div className="footer-extra">

                <div className="footer-payments">
                    <span>VISA</span>
                    <span>Mastercard</span>
                    <span>UPI</span>
                    <span>PayPal</span>
                </div>

                <div className="footer-socials">
                    <a href="https://www.instagram.com/"
                       target="_blank"
                       rel="noreferrer"
                       aria-label="Instagram">
                        ◎
                    </a>
                </div>

            </div>

            {/* Bottom Footer */}
            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} ARISE. All Rights Reserved.</p>
            </div>

        </footer>
    )
}

export default Footer
