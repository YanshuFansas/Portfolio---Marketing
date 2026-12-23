const aboutNoteAlt =
  "Marketing is where I put art to work. My bachelor's in TV & Broadcasting put a camera in my hands, and the master's in Digital Communication took me upstream, to the strategy behind the story. Off the clock, I like playing diverse instruments and reading psychology books. They show me how feelings move and why. That's also how I contribute to a brand's presence: Feel it first, reason it thru, and let intuition have the final note."

export function ApproachSection() {
  return (
    <section id="approach" className="approach-section">
      <div className="approach-inner">
        <h2>About me</h2>
        <picture>
          <source
            media="(min-width: 769px)"
            srcSet="/images/about-me-with-in.png"
            width={2108}
            height={1625}
          />
          <img
            className="about-note"
            src="/images/about-me-mobile.png"
            width={930}
            height={3035}
            alt={aboutNoteAlt}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    </section>
  )
}
