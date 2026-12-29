export default function ProductCard({ product }) {
  if (!product) return null

  return (
    <article className="product-card">
      <a href={`/products/${product.slug ?? product.id}`}>
        {product.image && <img src={product.image} alt={product.name} loading="lazy" />}
        <h3>{product.name}</h3>
      </a>
      {product.price != null && <p>${Number(product.price).toFixed(2)}</p>}
    </article>
  )
}
