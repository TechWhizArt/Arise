import Button from '../common/Button.jsx'
import ColorSelector from './ColorSelector.jsx'
import SizeSelector from './SizeSelector.jsx'

export default function ProductDetails({ product }) {
  if (!product) return <p>Product details are not available.</p>

  return (
    <section className="product-details">
      <h1>{product.name}</h1>
      {product.price != null && <p>${Number(product.price).toFixed(2)}</p>}
      <ColorSelector colors={product.colors ?? []} />
      <SizeSelector sizes={product.sizes ?? []} />
      <Button type="button">Add to cart</Button>
    </section>
  )
}
