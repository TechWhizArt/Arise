export default function FeaturedCollections({ collections = [] }) {
  return (
    <section className="featured-collections">
      <h2>Featured collections</h2>
      <div className="featured-collections__grid">
        {collections.map((collection) => (
          <a href={collection.href ?? '#'} key={collection.id}>
            {collection.image && <img src={collection.image} alt="" />}
            <span>{collection.name}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
