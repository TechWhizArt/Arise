
import { Link } from 'react-router-dom'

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
    if (!product) return null

    const {
        name,
        slug,
        id,
        price,
        imageUrl,
        averageRating,
        reviewCount
    } = product

    return (
        <article className="product-card">
            <Link
                to={`/products/${slug || id}`}
                className="product-card__link"
            >
                <div className="product-card__image-container">
                    <img
                        src={getImageUrl(imageUrl)}
                        alt={name}
                        className="product-card__image"
                        loading="lazy"
                        onError={(event) => {
                            event.currentTarget.onerror = null
                            event.currentTarget.src = '/placeholder-product.png'
                        }}
                    />
                </div>

                <div className="product-card__info">
                    <h3 className="product-card__name">
                        {name}
                    </h3>

                    <p className="product-card__price">
                        ₹{Number(price ?? 0).toLocaleString('en-IN')}
                    </p>

                    <div className="product-card__rating">
                        <span>★</span>
                        <span>{Number(averageRating ?? 0).toFixed(1)}</span>
                        <span className="product-card__reviews">
                            ({reviewCount ?? 0} reviews)
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    )
}
