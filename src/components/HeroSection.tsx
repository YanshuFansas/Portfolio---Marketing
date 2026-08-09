import type { CSSProperties } from 'react'
import { profile } from '../data/portfolio'
import { LinkedInIcon } from './LinkedInIcon'

const heroPreviews = [
  {
    image: 'images/tribe-edm.png',
    label: 'Tribe Global Ventures',
    accent: '#E85D4C',
    href: '#tribe',
  },
  {
    image: 'images/nongfu-tvc.png',
    label: 'Nongfu Spring',
    accent: '#C8102E',
    href: '#nongfu',
  },
  {
    image: 'images/parallelu-social-media.png',
    label: 'ParallelU',
    accent: '#D4845C',
    href: '#parallelu',
  },
]

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-identity">
            <p className="hero-name">{profile.name}</p>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-linkedin"
              aria-label="Yanshu Fan on LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </div>
          <h1>{profile.headline}</h1>
          <p className="hero-bio">{profile.bio}</p>
          <a href="#approach" className="hero-cta">
            View campaigns
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero-visual">
          {heroPreviews.map((preview, index) => (
            <a
              key={preview.label}
              href={preview.href}
              className={`hero-card hero-card-${index + 1}`}
              style={{ '--card-accent': preview.accent } as CSSProperties}
              aria-label={`View ${preview.label} campaign`}
            >
              <img src={preview.image} alt="" />
              <span>{preview.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
