import { useState } from 'react'

export default function ColorSelector({ colors = [], onChange }) {
  const [selectedColor, setSelectedColor] = useState('')

  function selectColor(color) {
    setSelectedColor(color)
    onChange?.(color)
  }

  return (
    <fieldset className="color-selector">
      <legend>Color</legend>
      {colors.map((color) => (
        <button type="button" aria-pressed={selectedColor === color} key={color} onClick={() => selectColor(color)}>{color}</button>
      ))}
    </fieldset>
  )
}
