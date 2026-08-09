import { approaches } from '../data/portfolio'

export function ApproachSection() {
  return (
    <section id="approach" className="approach-section">
      <div className="approach-inner">
        <h2>My North Star</h2>
        <div className="approach-grid">
          {approaches.map((item) => (
            <article key={item.title} className="approach-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
