import ProductGrid from '../product/ProductGrid.jsx'

export default function NewArrivals({ products = [] }) {
  return (
    <section className="new-arrivals">
      <h2>New arrivals</h2>
      <ProductGrid products={products} />
    </section>
  )
}
