
import { useEffect, useState } from 'react'
import ProductGrid from '../components/product/ProductGrid'
import { getProducts } from '../services/productService'
import '../styles/products.css'

export default function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await getProducts()
                setProducts(data)
            } catch (err) {
                console.error('Failed to load products:', err)
                setError('Unable to load products. Please try again later.')
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    return (
        <section className="home-products">
            <div className="home-products__header">
                <p className="home-products__eyebrow">
                    EXPLORE THE COLLECTION
                </p>

                <h1>All Products</h1>

                <p>Discover your next everyday essential.</p>
            </div>

            {loading && (
                <p className="home-message">Loading products...</p>
            )}

            {error && (
                <p className="home-message">{error}</p>
            )}

            {!loading && !error && (
                <ProductGrid products={products} />
            )}
        </section>
    )
}
