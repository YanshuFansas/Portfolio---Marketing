import { tools, platforms } from '../data/portfolio'

function IconGrid({
  items,
  variant,
}: {
  items: { name: string; icon: string }[]
  variant: 'tools' | 'platforms'
}) {
  return (
    <div className={`icon-grid icon-grid-${variant}`}>
      {items.map((item) => (
        <div key={item.name} className="icon-item" title={item.name}>
          <div className="icon-badge">
            <img src={item.icon} alt="" loading="lazy" />
          </div>
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-inner">
        <div className="skills-block">
          <h2>Tools I Use</h2>
          <IconGrid items={tools} variant="tools" />
        </div>
        <div className="skills-block">
          <h2>Platform Experience</h2>
          <IconGrid items={platforms} variant="platforms" />
        </div>
      </div>
    </section>
  )
}
