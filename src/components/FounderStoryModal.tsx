import type { FounderStory } from '../data/portfolio'

interface FounderStoryModalProps {
  stories: FounderStory[]
  onClose: () => void
}

export function FounderStoryModal({ stories, onClose }: FounderStoryModalProps) {
  return (
    <div
      className="story-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Choose a founder story"
      onClick={onClose}
    >
      <div className="story-modal" onClick={(e) => e.stopPropagation()}>
        <div className="story-modal-header">
          <h3>Choose a founder story</h3>
          <button
            type="button"
            className="story-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <ul className="story-list">
          {stories.map((story) => (
            <li key={story.url}>
              <a href={story.url} target="_blank" rel="noopener noreferrer">
                <span className="story-name">{story.name}</span>
                <span className="story-company">Founder of {story.company}</span>
                <span className="story-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
