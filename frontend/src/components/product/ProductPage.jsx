import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProducts } from '../../services/productService'
import ColorSelector from '../product/ColorSelector'
import { getColors, getSizes, inStock } from '../../data/variants'
import '../../styles/products.css'

const BACKEND_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

function getImageUrl(url) {
    if (!url) return '/placeholder-product.png'
    if (/^https?:\/\//.test(url)) return url
    return `${BACKEND_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

function useFallback(event) {
    event.currentTarget.onerror = null
    event.currentTarget.src = '/placeholder-product.png'
}

function ProductInfo() {
    return (
        <>
            <ul className="shop-perks">
                <li>🚚 Free shipping across India on orders over ₹1,999. Ships in 1–2 business days.</li>
                <li>📅 7-day returns and size exchanges.</li>
            </ul>

            <details className="shop-accordion" open>
                <summary>Shipping &amp; returns</summary>
                <p>
                    Orders ship in 1–2 business days and usually arrive in 3–7
                    business days. Free shipping over ₹1,999, otherwise ₹99.
                </p>
                <p>
                    Unworn items with tags can be returned or exchanged within
                    7 days. <Link to="/refund-policy">Read the refund policy</Link>.
                </p>
            </details>
        </>
    )
}

function ProductView({ product, onAddToCart }) {
    const colors = getColors(product)
    const [color, setColor] = useState(colors[0])
    const [size, setSize] = useState('')
    const [active, setActive] = useState(0)
    const [message, setMessage] = useState('')

    const photos = color.images?.length ? color.images : [product.imageUrl]
    const stars = Math.round(product.averageRating ?? 0)

    function selectColor(next) {
        setColor(next)
        setSize('')
        setActive(0)
        setMessage('')
    }

    function addToCart() {
        if (!size) return setMessage('Select a size first.')
        if (!onAddToCart) return setMessage('Cart is not connected yet.')
        onAddToCart({ ...product, color: color.name, size, quantity: 1 })
        setMessage('Added to cart.')
    }

    return (
        <section className="shop-detail">
            <div className="shop-gallery">
                <img className="shop-gallery__main" alt={`${product.name} in ${color.name}`}
                     src={getImageUrl(photos[active])} onError={useFallback} />

                {photos.length > 1 && (
                    <div className="shop-thumbs">
                        {photos.map((photo, i) => (
                            <button key={photo} type="button" aria-label={`Photo ${i + 1}`}
                                    aria-pressed={i === active} onClick={() => setActive(i)}>
                                <img src={getImageUrl(photo)} alt="" onError={useFallback} />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div>
                <h1>{product.name}</h1>
                <div className="shop-rating">
                    <span>{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
                    <span>({product.reviewCount ?? 0})</span>
                </div>
                <p className="shop-price">
                    ₹{Number(product.price ?? 0).toLocaleString('en-IN')}
                </p>
                <hr />

                <p>Color: {color.name}</p>
                <ColorSelector colors={colors} selected={color} onSelect={selectColor} />

                <p>Size:</p>
                <div className="shop-sizes">
                    {getSizes(product).map((s) => (
                        <button key={s} type="button" className="shop-size"
                                aria-pressed={s === size}
                                disabled={!inStock(product, color.name, s)}
                                onClick={() => { setSize(s); setMessage('') }}>
                            {s}
                        </button>
                    ))}
                </div>
                <small>Crossed-out sizes are sold out in this color.</small>

                <button type="button" className="shop-add" onClick={addToCart}>
                    Add to cart
                </button>
                <p role="status">{message}</p>

                <details className="shop-accordion" open>
                    <summary>Description</summary>
                    <p>{product.description || 'Product details coming soon.'}</p>
                </details>

                <ProductInfo />
            </div>
        </section>
    )
}

export default function ProductPage({ onAddToCart }) {
    const { slug } = useParams()
    const [products, setProducts] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        getProducts().then(setProducts).catch(() => setError(true))
    }, [])

    if (error) return <p className="home-message">Unable to load this product.</p>
    if (!products) return <p className="home-message">Loading product...</p>

    const product = products.find((p) => p.slug === slug || String(p.id) === slug)
    if (!product) return <p className="home-message">Product not found.</p>

    return <ProductView key={product.id} product={product} onAddToCart={onAddToCart} />
}