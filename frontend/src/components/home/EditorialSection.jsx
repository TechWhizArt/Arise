export default function EditorialSection({ title = 'The Arise story', image, children }) {
  return (
    <section className="editorial-section">
      {image && <img src={image} alt="" />}
      <div><h2>{title}</h2>{children}</div>
    </section>
  )
}
