import { useEffect } from 'react'

export default function ImageOverlay({ isOpen, onClose, imageSrc, imageAlt, caption }) {
  // Hooks must run on every render, so these stay above the early return.
  // Otherwise closing the overlay skips their cleanup and the page stays locked.
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Prevent body scroll while the overlay is open
  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="image-overlay" onClick={handleBackdropClick}>
      <div className="image-overlay-content">
        <button className="image-overlay-close" onClick={onClose}>
          ×
        </button>
        <div className="image-overlay-image-container">
          <img 
            src={imageSrc} 
            alt={imageAlt} 
            className="image-overlay-image"
          />
          {caption && (
            <div className="image-overlay-caption">
              {caption}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}