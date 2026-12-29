export default function GenderSection({ categories = [] }) {
  return (
    <section className="gender-section" aria-label="Shop by category">
      {categories.map((category) => (
        <a className="gender-card" href={category.href ?? '#'} key={category.label}>
          {category.image && <img src={category.image} alt="" />}
          <span>{category.label}</span>
        </a>
      ))}
    </section>
  )
}
