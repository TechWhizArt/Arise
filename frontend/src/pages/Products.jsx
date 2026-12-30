import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/product/ProductGrid'
import { getProducts } from '../services/productService'
import '../styles/products.css'

export default function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [params, setParams] = useSearchParams()
    const gender = params.get('gender') || ''
    const category = params.get('category') || ''
    const sort = params.get('sort') || ''

    useEffect(() => {
        getProducts()
            .then(setProducts)
            .catch((err) => {
                console.error('Failed to load products:', err)
                setError('Unable to load products. Please try again later.')
            })
            .finally(() => setLoading(false))
    }, [])

    function update(key, value) {
        const next = new URLSearchParams(params)
        value ? next.set(key, value) : next.delete(key)
        setParams(next)
    }

    const categories = [...new Set(products
        .filter((p) => !gender || p.gender === gender)
        .map((p) => p.categoryName))]
    const visible = products.filter((p) =>
        (!gender || p.gender === gender) && (!category || p.categoryName === category))
    if (sort) visible.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)

    const tab = (key, value, label, current) => (
        <button key={label} type="button" aria-pressed={current === value}
                onClick={() => update(key, value)}>{label}</button>
    )

    return (
        <section className="shop-page">
            <h1>{category || 'All products'}</h1>
            <nav className="shop-filters" aria-label="Shop by">
                {tab('gender', '', 'Everyone', gender)}
                {tab('gender', 'MEN', 'For him', gender)}
                {tab('gender', 'WOMEN', 'For her', gender)}
            </nav>
            <nav className="shop-filters" aria-label="Categories">
                {tab('category', '', 'All', category)}
                {categories.map((c) => tab('category', c, c, category))}
                <select value={sort} aria-label="Sort" onChange={(e) => update('sort', e.target.value)}>
                    <option value="">Featured</option>
                    <option value="low">Price: low to high</option>
                    <option value="high">Price: high to low</option>
                </select>
            </nav>
            {error ? <p className="home-message">{error}</p>
                : <ProductGrid products={visible} loading={loading} />}
        </section>
    )
}