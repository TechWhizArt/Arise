import { useState } from 'react'
import { useFallback } from '../../data/productOptions.jsx'

export default function ProductGallery({ images, name }) {
    const [active, setActive] = useState(0)

    return (
        <div className="shop-gallery">
            <img className="shop-gallery__main" src={images[active] ?? images[0]} alt={name} onError={useFallback} />
            {images.length > 1 && (
                <div className="shop-thumbs">
                    {images.map((src, i) => (
                        <button key={src + i} type="button" aria-label={`Photo ${i + 1}`}
                                aria-pressed={i === active} onClick={() => setActive(i)}>
                            <img src={src} alt="" onError={useFallback} />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}