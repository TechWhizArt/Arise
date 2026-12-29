import { useState } from 'react'

export default function SizeSelector({ sizes = [], onChange }) {
  const [selectedSize, setSelectedSize] = useState('')

  function selectSize(size) {
    setSelectedSize(size)
    onChange?.(size)
  }

  return (
    <fieldset className="size-selector">
      <legend>Size</legend>
      {sizes.map((size) => (
        <button type="button" aria-pressed={selectedSize === size} key={size} onClick={() => selectSize(size)}>{size}</button>
      ))}
    </fieldset>
  )
}
