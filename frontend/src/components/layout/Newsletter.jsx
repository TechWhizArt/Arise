export default function Newsletter() {
  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <form className="newsletter" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email">Get updates from Arise</label>
      <div>
        <input id="newsletter-email" name="email" type="email" placeholder="Email address" required />
        <button type="submit">Subscribe</button>
      </div>
    </form>
  )
}
