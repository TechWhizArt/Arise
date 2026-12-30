import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts } from '../../services/productService'
import { formatPrice, getColors, getImages, getSizes, Rating } from '../../data/productOptions.jsx'
import ProductGallery from './ProductGallery'
import ColorSelector from './ColorSelector'
import SizeSelector from './SizeSelector'
import '../../styles/shop.css'

function Info({ product, onAddToCart }) {
    const [color, setColor] = useState(getColors(product)[0])
    const [size, setSize] = useState('')
    const [message, setMessage] = useState('')

    function add() {
        if (!size) return setMessage('Select a size first.')
        if (!onAddToCart) return setMessage('Cart is not connected yet.')
        onAddToCart({ ...product, color: color.name, size, quantity: 1 })
        setMessage('Added to cart.')
    }

    return (
        <section className="shop-detail">
            <ProductGallery key={color.name} images={getImages(product, color)} name={product.name} />
            <div>
                <h1>{product.name}</h1>
                <Rating value={product.averageRating} count={product.reviewCount} />
                <p className="shop-price">{formatPrice(product.price)}</p>
                <hr />
                <p>Color: {color.name}</p>
                <ColorSelector colors={getColors(product)} selected={color} onSelect={setColor} />
                <p>Size:</p>
                <SizeSelector sizes={getSizes(product)} selected={size}
                              onSelect={(s) => { setSize(s); setMessage('') }} />
                <button type="button" className="shop-add" onClick={add}>Add to cart</button>
                <p role="status">{message}</p>
                {product.material && <p><b>Material:</b> {product.material}</p>}
                {product.fit && <p><b>Fit:</b> {product.fit}</p>}
                {product.description && <p>{product.description}</p>}
            </div>
        </section>
    )
}

export default function ProductDetails({ onAddToCart }) {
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
    return <Info key={product.id} product={product} onAddToCart={onAddToCart} />
}