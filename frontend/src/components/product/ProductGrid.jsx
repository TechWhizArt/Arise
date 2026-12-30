
import ProductCard from './ProductCard'

export default function ProductGrid({ products = [], loading = false }) {

  if (loading) {
    return (
        <p className="home-message">
          Loading products...
        </p>
    )
  }

  if (products.length === 0) {
    return (
        <p className="home-message">
          No products available right now.
        </p>
    )
  }

  return (
      <div className="product-grid">
        {products.map((product) => (
            <ProductCard
                key={product.id}
                product={product}
            />
        ))}
      </div>
  )
}
