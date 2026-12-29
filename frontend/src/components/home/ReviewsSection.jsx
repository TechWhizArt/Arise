export default function ReviewsSection({ reviews = [] }) {
  return (
    <section className="reviews-section">
      <h2>Customer reviews</h2>
      {reviews.map((review) => (
        <blockquote key={review.id}>
          <p>{review.body}</p>
          <cite>{review.author}</cite>
        </blockquote>
      ))}
    </section>
  )
}
