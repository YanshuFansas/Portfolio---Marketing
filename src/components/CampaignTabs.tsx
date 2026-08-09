import { useEffect, useState, type CSSProperties } from 'react'
import type { Campaign, WorkItem } from '../data/portfolio'

interface CampaignTabsProps {
  campaign: Campaign
  index: number
  onWorkItemClick: (item: WorkItem) => void
}

function getImageActionLabel(item: WorkItem, hasGallery: boolean) {
  if (hasGallery) return 'Switch image'
  if (item.founderStories?.length) return 'Choose story'
  if (item.externalLink) return 'Open link'
  return 'View full size'
}

export function CampaignTabs({ campaign, index, onWorkItemClick }: CampaignTabsProps) {
  const [activeTab, setActiveTab] = useState(0)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const activeItem = campaign.workItems[activeTab]
  const gallery = activeItem.gallery
  const hasGallery = Boolean(gallery?.length)
  const currentImage = hasGallery ? gallery![galleryIndex] : null
  const isLinked = Boolean(
    !hasGallery && (activeItem.externalLink || activeItem.founderStories?.length),
  )

  useEffect(() => {
    setGalleryIndex(0)
  }, [activeTab])

  const handleImageClick = () => {
    if (gallery?.length) {
      setGalleryIndex((prev) => (prev + 1) % gallery.length)
      return
    }
    onWorkItemClick(activeItem)
  }

  const displayImage = currentImage?.image ?? activeItem.image
  const displayAlt = currentImage?.imageAlt ?? activeItem.imageAlt
  const displayFit = currentImage?.imageFit ?? activeItem.imageFit ?? 'cover'
  const displayPosition =
    currentImage?.imagePosition ?? activeItem.imagePosition ?? 'center center'
  const currentLink = currentImage?.externalLink

  return (
    <article
      id={campaign.id}
      className="campaign"
      style={
        {
          '--accent': campaign.accent,
          '--accent-light': campaign.accentLight,
        } as CSSProperties
      }
    >
      <div className="campaign-header">
        <span className="campaign-index">{String(index + 1).padStart(2, '0')}</span>
        <div className="campaign-meta">
          {campaign.clientUrl ? (
            <a
              href={campaign.clientUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="campaign-client campaign-client-link"
            >
              {campaign.client}
              <span className="external-icon" aria-hidden="true">
                ↗
              </span>
            </a>
          ) : (
            <p className="campaign-client">{campaign.client}</p>
          )}
          <h3>{campaign.title}</h3>
          <span className="campaign-role">{campaign.role}</span>
        </div>
      </div>

      <div className="campaign-intro">
        <p className="campaign-overview">{campaign.overview}</p>
        {campaign.stat && (
          <figure className="campaign-figure">
            <span className="campaign-figure-value">{campaign.stat.value}</span>
            <figcaption className="campaign-figure-label">{campaign.stat.label}</figcaption>
          </figure>
        )}
      </div>

      <div className="campaign-tabs">
        <div className="tab-list" role="tablist" aria-label={`${campaign.client} work items`}>
          {campaign.workItems.map((item, tabIndex) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={activeTab === tabIndex}
              className={`tab-btn ${activeTab === tabIndex ? 'active' : ''}`}
              onClick={() => setActiveTab(tabIndex)}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="tab-panel" role="tabpanel">
          <div className="tab-media">
            <button
              type="button"
              className={`tab-image-wrap ${isLinked || hasGallery ? 'is-linked' : ''}`}
              onClick={handleImageClick}
              aria-label={`${getImageActionLabel(activeItem, hasGallery)}: ${activeItem.title}`}
            >
              <img
                src={displayImage}
                alt={displayAlt}
                style={{
                  objectFit: displayFit,
                  objectPosition: displayPosition,
                }}
              />
              <span className="work-zoom">
                {getImageActionLabel(activeItem, hasGallery)}
              </span>
            </button>

            {hasGallery && gallery && (
              <div className="gallery-controls">
                <div className="gallery-dots" role="tablist" aria-label="Select deliverable">
                  {gallery.map((item, i) => (
                    <button
                      key={item.label}
                      type="button"
                      className={`gallery-dot ${galleryIndex === i ? 'active' : ''}`}
                      aria-label={`Show ${item.label}`}
                      aria-selected={galleryIndex === i}
                      onClick={() => setGalleryIndex(i)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {currentLink && (
                  <a
                    href={currentLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gallery-open-link"
                  >
                    Open {currentImage?.label} ↗
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="tab-content">
            <h4>{activeItem.title}</h4>
            <ul className="work-bullets">
              {activeItem.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}
