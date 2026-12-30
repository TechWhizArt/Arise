import { useState } from 'react'
import { Link } from 'react-router-dom'
import ColorSelector from './ColorSelector'
import '../../styles/products.css'

const BACKEND_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

function getImageUrl(imageUrl) {
    if (!imageUrl) return '/placeholder-product.png'

    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
        return imageUrl
    }

    return `${BACKEND_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`
}

export default function ProductCard({ product }) {
    const [color, setColor] = useState(product?.colors?.[0])
    const [index, setIndex] = useState(0)

    if (!product) return null

    const {
        name,
        slug,
        id,
        price,
        imageUrl,
        averageRating,
        reviewCount,
        colors = [],
        images = [],
        bestSeller
    } = product

    const photos = color?.images?.length ? color.images
        : images?.length ? images : [imageUrl]
    const link = `/products/${slug || id}`
    const stars = Math.round(averageRating ?? 0)

    return (
        <article className="shop-card">
            <div className="shop-card__media">
                <Link to={link}>
                    <img
                        src={getImageUrl(photos[index % photos.length])}
                        alt={name}
                        loading="lazy"
                        onError={(event) => {
                            event.currentTarget.onerror = null
                            event.currentTarget.src = '/placeholder-product.png'
                        }}
                    />
                </Link>

                {bestSeller && <span className="shop-badge">Best seller</span>}

                {photos.length > 1 && (
                    <button
                        type="button"
                        className="shop-next"
                        aria-label="Next photo"
                        onClick={() => setIndex((index + 1) % photos.length)}
                    >
                        ›
                    </button>
                )}
            </div>

            <h3><Link to={link}>{name}</Link></h3>

            <p className="shop-price">
                ₹{Number(price ?? 0).toLocaleString('en-IN')}
            </p>

            {colors?.length > 0 && (
                <ColorSelector
                    colors={colors}
                    selected={color}
                    onSelect={(c) => {
                        setColor(c)
                        setIndex(0)
                    }}
                />
            )}

            <div className="shop-rating">
                <span>{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
                <span>({reviewCount ?? 0})</span>
            </div>
        </article>
    )
}