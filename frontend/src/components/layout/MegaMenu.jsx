function MegaMenu({ menu, onClose }) {
  if (!menu) return null

  return (
      <div
          className="mega-menu"
          onMouseLeave={onClose}
      >
        <div className="mega-menu-inner">

          {menu.groups.map((group) => (
              <div className="mega-menu-column" key={group.title}>

                <h3>{group.title}</h3>

                <div className="mega-menu-links">
                  {group.links.map((link) => (
                      <a
                          href={link.href}
                          key={link.href}
                          onClick={onClose}
                      >
                        {link.label}
                      </a>
                  ))}
                </div>

              </div>
          ))}

          <div className="mega-menu-promo">
            <div className="promo-image">
              <img
                  src="/images/campaigns/menu-campaign.jpg"
                  alt="Explore the latest Arise collection"
              />
            </div>

            <p>THE ARISE COLLECTION</p>

            <a href="/collections/new-arrivals">
              EXPLORE NEW ARRIVALS ↗
            </a>
          </div>

        </div>
      </div>
  )
}

export default MegaMenu