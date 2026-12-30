import { useState } from 'react'

export default function SizeSelector({ sizes, selected, onSelect }) {
    return (
        <div className="shop-sizes">
            {sizes.map((size) => (
                <button key={size} type="button" className="shop-size"
                        aria-pressed={selected === size} onClick={() => onSelect(size)}>
                    {size}
                </button>
            ))}
        </div>
    )
}