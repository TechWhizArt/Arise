// The API has no colors, sizes or gallery yet. Product fields win; these are demo fallbacks.
const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
const DEMO_COLORS = [
    { name: 'Black', hex: '#1c1c1e' },
    { name: 'Grey', hex: '#b9b9b6' },
    { name: 'Off-White', hex: '#e8e2d5' },
]
const DEMO_SIZES = ['Small', 'Medium', 'Large', 'XLarge', 'XXLarge']

export const PLACEHOLDER = '/placeholder-product.png'
export const getColors = (p) => p.colors?.length ? p.colors : DEMO_COLORS
export const getSizes = (p) => p.sizes?.length ? p.sizes : DEMO_SIZES
export const formatPrice = (v) => `₹${Number(v ?? 0).toLocaleString('en-IN')}`

export function getImageUrl(url) {
    if (!url) return PLACEHOLDER
    if (/^https?:\/\//.test(url)) return url
    return `${BACKEND_URL}${url.startsWith('/') ? '' : '/'}${url}`
}
export function getImages(product, color) {
    const list = color?.images?.length ? color.images
        : product.images?.length ? product.images : [product.imageUrl]
    return list.map(getImageUrl)
}
export function useFallback(e) {
    e.currentTarget.onerror = null
    e.currentTarget.src = PLACEHOLDER
}
export function Rating({ value, count }) {
    const filled = Math.round(value ?? 0)
    return (
        <div className="shop-rating" aria-label={`${filled} out of 5 stars, ${count ?? 0} reviews`}>
            <span aria-hidden="true">{'★'.repeat(filled)}{'☆'.repeat(5 - filled)}</span>
            <span>({count ?? 0})</span>
        </div>
    )
}