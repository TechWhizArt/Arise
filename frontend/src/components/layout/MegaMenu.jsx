export default function MegaMenu({ groups = [] }) {
  if (!groups.length) return null

  return (
    <div className="mega-menu">
      {groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          {(group.links ?? []).map((link) => (
            <a href={link.href ?? '#'} key={link.label}>{link.label}</a>
          ))}
        </section>
      ))}
    </div>
  )
}
