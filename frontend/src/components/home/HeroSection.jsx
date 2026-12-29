export default function HeroSection({ title = 'Your next chapter starts here', image, children }) {
  return (
    <section className="hero-section">
      {image && <img src={image} alt="" />}
      <div className="hero-section__content">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}
