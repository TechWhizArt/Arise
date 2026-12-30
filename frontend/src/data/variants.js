const SIZES = ['S', 'M', 'L', 'XL', 'XXL']
const HEX = { Black: '#1c1c1e', White: '#f4f2ec' }

// Demo only: used while the backend sends no variants
function demoColors(product) {
    const black = { name: 'Black', hex: HEX.Black, images: [product.imageUrl] }
    if (product.gender !== 'WOMEN') return [black]

    return [
        { ...black, images: [product.imageUrl || '/images/womanblack.jpeg'] },
        { name: 'White', hex: HEX.White, images: ['/images/womanwhite.avif'] },
    ]
}

export function getColors(product) {
    if (!product.variants?.length) return demoColors(product)

    const colors = new Map()
    product.variants.forEach((v) => {
        if (!colors.has(v.color)) {
            colors.set(v.color, {
                name: v.color,
                hex: v.hex,
                images: v.imageUrl ? [v.imageUrl] : [],
            })
        }
    })
    return [...colors.values()]
}

export function getSizes(product) {
    if (!product.variants?.length) return SIZES
    return [...new Set(product.variants.map((v) => v.size))]
}

export function inStock(product, color, size) {
    if (!product.variants?.length) return true
    return product.variants.some(
        (v) => v.color === color && v.size === size && v.stock > 0
    )
}