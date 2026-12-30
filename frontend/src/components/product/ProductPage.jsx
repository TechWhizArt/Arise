import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts } from '../../services/productService'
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

function ProductView({ product, onAddToCart }) {
    const colors = product.colors ?? []
    const sizes = product.sizes ?? []
    const chart = product.sizeChart ?? []

    const [color, setColor] = useState(colors[0])
    const [size, setSize] = useState('')
    const [active, setActive] = useState(0)
    const [showChart, setShowChart] = useState(false)
    const [message, setMessage] = useState('')

    const photos = color?.images?.length ? color.images
        : product.images?.length ? product.images
            : [product.imageUrl]
    const stars = Math.round(product.averageRating ?? 0)

    function addToCart() {
        if (sizes.length && !size) return setMessage('Select a size first.')
        if (!onAddToCart) return setMessage('Cart is not connected yet.')
        onAddToCart({ ...product, color: color?.name, size, quantity: 1 })
        setMessage('Added to cart.')
    }

    const details = [
        ['Material', product.material],
        ['Fabric weight', product.fabricWeight],
        ['Fit', product.fit],
        ['Design', product.description],
    ]

    return (
        <section className="shop-detail">
            <div className="shop-gallery">
                <img className="shop-gallery__main" alt={product.name}
                     src={getImageUrl(photos[active])} onError={useFallback} />

                {photos.length > 1 && (
                    <div className="shop-thumbs">
                        {photos.map((photo, i) => (
                            <button key={photo + i} type="button"
                                    aria-label={`Photo ${i + 1}`}
                                    aria-pressed={i === active}
                                    onClick={() => setActive(i)}>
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

                {colors.length > 0 && (
                    <>
                        <p>Color: {color.name}</p>
                        <div className="shop-swatches">
                            {colors.map((c) => (
                                <button key={c.name} type="button" className="shop-swatch"
                                        style={{ '--swatch': c.hex }} aria-label={c.name}
                                        aria-pressed={c.name === color.name}
                                        onClick={() => { setColor(c); setActive(0) }} />
                            ))}
                        </div>
                    </>
                )}

                {sizes.length > 0 && (
                    <>
                        <p>Size:</p>
                        <div className="shop-sizes">
                            {sizes.map((s) => (
                                <button key={s} type="button" className="shop-size"
                                        aria-pressed={s === size}
                                        onClick={() => { setSize(s); setMessage('') }}>
                                    {s}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {chart.length > 0 && (
                    <>
                        <button type="button" className="shop-link"
                                onClick={() => setShowChart(!showChart)}>
                            Size chart
                        </button>
                        {showChart && (
                            <table className="shop-chart">
                                <thead>
                                <tr><th>Size</th><th>Length</th><th>Chest</th></tr>
                                </thead>
                                <tbody>
                                {chart.map((row) => (
                                    <tr key={row.size}>
                                        <td>{row.size}</td>
                                        <td>{row.length}</td>
                                        <td>{row.chest}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        )}
                    </>
                )}

                <button type="button" className="shop-add" onClick={addToCart}>
                    Add to cart
                </button>
                <p role="status">{message}</p>

                {details.map(([label, value]) => value && (
                    <p key={label}><b>{label}:</b> {value}</p>
                ))}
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