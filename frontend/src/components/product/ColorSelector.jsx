export default function ColorSelector({ colors, selected, onSelect }) {
    return (
        <div className="shop-swatches">
            {colors.map((color) => (
                <button
                    key={color.name}
                    type="button"
                    className="shop-swatch"
                    style={{ '--swatch': color.hex }}
                    aria-label={color.name}
                    aria-pressed={selected?.name === color.name}
                    onClick={() => onSelect(color)}
                />
            ))}
        </div>
    )
}