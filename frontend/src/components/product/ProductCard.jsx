import { useState } from 'react'
import { Link } from 'react-router-dom'
import ColorSelector from './ColorSelector'
import { getColors, getSizes, inStock } from '../../data/variants'
import '../../styles/products.css'

const BACKEND_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

function getImageUrl(imageUrl) {
    if (!imageUrl) return '/placeholder-product.png'
    if (/^https?:\/\//.test(imageUrl)) return imageUrl
    return `${BACKEND_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`
}

export default function ProductCard({ product, onAddToCart }) {
    const [colorName, setColorName] = useState('')
    const [message, setMessage] = useState('')

    if (!product) return null

    const colors = getColors(product)
    const color = colors.find((c) => c.name === colorName) ?? colors[0]
    const src = getImageUrl(color.images[0] || product.imageUrl)
    const link = `/products/${product.slug || product.id}`
    const stars = Math.round(product.averageRating ?? 0)

    function selectColor(c) {
        setColorName(c.name)
        setMessage('')
    }

    function addToCart(size) {
        if (!onAddToCart) return setMessage('Cart is not connected yet.')
        onAddToCart({ ...product, color: color.name, size, quantity: 1 })
        setMessage(`Added size ${size} to cart.`)
    }

    return (
        <article className="shop-card">
            <div className="shop-card__media">
                <Link to={link}>
                    <img
                        key={src}
                        src={src}
                        alt={`${product.name} in ${color.name}`}
                        loading="lazy"
                        onError={(event) => {
                            event.currentTarget.onerror = null
                            event.currentTarget.src = '/placeholder-product.png'
                        }}
                    />
                </Link>

                {product.bestSeller && <span className="shop-badge">Best seller</span>}

                <div className="shop-quick">
                    <strong>Add to cart</strong>
                    <ColorSelector colors={colors} selected={color} onSelect={selectColor} />
                    <div className="shop-quick__sizes">
                        {getSizes(product).map((size) => (
                            <button
                                key={size}
                                type="button"
                                disabled={!inStock(product, color.name, size)}
                                onClick={() => addToCart(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                    <small role="status">{message}</small>
                </div>
            </div>

            <h3><Link to={link}>{product.name}</Link></h3>
            <p className="shop-price">
                ₹{Number(product.price ?? 0).toLocaleString('en-IN')}
            </p>
            <ColorSelector colors={colors} selected={color} onSelect={selectColor} />
            <div className="shop-rating">
                <span>{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
                <span>({product.reviewCount ?? 0})</span>
            </div>
        </article>
    )
}