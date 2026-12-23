import { useEffect, useState } from 'react'
import { campaigns, profile } from './data/portfolio'
import type { WorkItem } from './data/portfolio'
import { ApproachSection } from './components/ApproachSection'
import { CampaignTabs } from './components/CampaignTabs'
import { FounderStoryModal } from './components/FounderStoryModal'
import { HeroSection } from './components/HeroSection'
import { SkillsSection } from './components/SkillsSection'
import './App.css'

function App() {
  const [activeImage, setActiveImage] = useState<string | null>(null)
  const [founderStories, setFounderStories] = useState<WorkItem['founderStories']>()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveImage(null)
        setFounderStories(undefined)
      }
    }
    if (activeImage || founderStories) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeImage, founderStories])

  const handleWorkItemClick = (item: WorkItem) => {
    if (item.founderStories?.length) {
      setFounderStories(item.founderStories)
      return
    }
    if (item.externalLink) {
      window.open(item.externalLink, '_blank', 'noopener,noreferrer')
      return
    }
    setActiveImage(item.image)
  }

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="logo">
          {profile.name}
        </a>
        <nav>
          <a href="#approach">About me</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#about">Capabilities</a>
          <a href="#contact" className="nav-cta">
            Contact
          </a>
        </nav>
      </header>

      <main>
        <HeroSection />

        <ApproachSection />

        <section id="work" className="work-section">
          {campaigns.map((campaign, index) => (
            <CampaignTabs
              key={campaign.id}
              campaign={campaign}
              index={index}
              onWorkItemClick={handleWorkItemClick}
            />
          ))}
        </section>

        <SkillsSection />

        <section id="about" className="about-section">
          <div className="about-inner">
            <h2>Core Capabilities</h2>
            <div className="capabilities">
              <div className="capability">
                <h3>Content & Collateral</h3>
                <ul>
                  <li>Develop marketing assets across multiple channels.</li>
                  <li>Tailor messaging and visuals for target audiences.</li>
                </ul>
              </div>
              <div className="capability">
                <h3>Production & Storytelling</h3>
                <ul>
                  <li>Produce engaging multimedia content across digital channels.</li>
                  <li>Craft visual stories to increase audience engagement.</li>
                </ul>
              </div>
              <div className="capability">
                <h3>Events & Activation</h3>
                <ul>
                  <li>Support end-to-end event planning and execution.</li>
                  <li>Create live content to maximise audience engagement.</li>
                </ul>
              </div>
              <div className="capability">
                <h3>Stakeholder Management</h3>
                <ul>
                  <li>Coordinate with internal and external stakeholders.</li>
                  <li>Manage cross-functional communication and project alignment.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-inner">
            <h2>Let's connect</h2>
            <p>
              Open to marketing, brand, and content roles. Reach out to discuss
              how I can contribute to your team.
            </p>
            <a href={`mailto:${profile.email}`} className="contact-email">
              {profile.email}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. Marketing Portfolio.
        </p>
      </footer>

      {activeImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close preview"
          >
            ×
          </button>
          <img
            src={activeImage}
            alt="Campaign work preview"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {founderStories && (
        <FounderStoryModal
          stories={founderStories}
          onClose={() => setFounderStories(undefined)}
        />
      )}
    </>
  )
}

export default App
