export default function ProductGallery({ images = [], productName = 'Product' }) {
  return (
    <div className="product-gallery">
      {images.map((image, index) => (
        <img key={image.src ?? index} src={image.src} alt={image.alt ?? `${productName}, view ${index + 1}`} />
      ))}
    </div>
  )
}
