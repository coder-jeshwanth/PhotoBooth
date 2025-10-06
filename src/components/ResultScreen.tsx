import { useRef, useState, useEffect } from 'react'
import { Download, RotateCcw, Sparkles, Heart, Camera, Star } from 'lucide-react'
import { downloadPhotoStrip } from '../utils/download'

interface ResultScreenProps {
  photos: string[]
  onRestart: () => void
}

const ResultScreen: React.FC<ResultScreenProps> = ({ photos, onRestart }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [currentQuote, setCurrentQuote] = useState(0)

  const smileQuotes = [
    "A smile is the best makeup any girl can wear. - Marilyn Monroe",
    "Life is like a camera: focus on what's important, capture the good times.",
    "Smile, it's free therapy.",
    "Every moment matters. Make it picture perfect.",
    "A picture is worth a thousand words, but a smile says it all.",
    "Keep smiling, because life's a beautiful thing.",
    "Capture moments, not things."
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % smileQuotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleDownload = () => {
    downloadPhotoStrip(photos)
  }

  return (
    <div className="result-screen">
      {/* Floating decorative elements */}
      <div className="floating-decorations">
        <Sparkles className="floating-sparkle sparkle-1" size={24} />
        <Heart className="floating-sparkle sparkle-2" size={20} />
        <Star className="floating-sparkle sparkle-3" size={18} />
        <Camera className="floating-sparkle sparkle-4" size={22} />
      </div>

      {/* Header Section */}
      <div className="result-header">
        <div className="success-icon-container">
          <div className="success-icon">
            <Sparkles size={32} />
          </div>
        </div>
        <h2 className="result-title">Picture Perfect!</h2>
        <p className="result-subtitle">Your amazing photo memories are ready</p>
      </div>
      
      {/* Photo Strip */}
      <div className="professional-photo-strip">
        <div className="photo-container">
          {photos.map((photo, index) => (
            <div key={index} className="photo-frame">
              <img 
                src={photo} 
                alt={`Memory ${index + 1}`}
                className="photo-image"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Quote Section */}
      <div className="quote-section">
        <div className="quote-container">
          <div className="quote-icon">
            <Heart size={20} />
          </div>
          <p className="smile-quote">
            {smileQuotes[currentQuote]}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="result-actions">
        <button className="professional-btn primary-btn" onClick={handleDownload}>
          <Download size={20} />
          <span>Download Photos</span>
        </button>
        <button className="professional-btn secondary-btn" onClick={onRestart}>
          <RotateCcw size={20} />
          <span>Create New Memories</span>
        </button>
      </div>

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  )
}

export default ResultScreen