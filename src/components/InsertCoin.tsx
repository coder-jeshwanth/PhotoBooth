import { useState } from 'react'
import { 
  Camera, 
  Sparkles, 
  Stars, 
  Zap, 
  Play, 
  Download,
  Share2,
  Filter,
  Wand2
} from 'lucide-react'

interface InsertCoinProps {
  onInsertCoin: () => void
}

const InsertCoin: React.FC<InsertCoinProps> = ({ onInsertCoin }) => {
  const [isStarting, setIsStarting] = useState(false)
  const [floatingElements, setFloatingElements] = useState<number[]>([])

  const handleStartSession = () => {
    setIsStarting(true)
    
    // Add floating sparkle animation
    const newElement = Date.now()
    setFloatingElements(prev => [...prev, newElement])
    
    // Remove element after animation and proceed
    setTimeout(() => {
      setFloatingElements(prev => prev.filter(el => el !== newElement))
      setIsStarting(false)
      onInsertCoin()
    }, 1200)
  }

  const backgroundIcons = [
    { icon: Camera, delay: '0s', position: { top: '15%', left: '10%' } },
    { icon: Sparkles, delay: '2s', position: { top: '25%', right: '15%' } },
    { icon: Stars, delay: '4s', position: { top: '70%', left: '8%' } },
    { icon: Zap, delay: '1.5s', position: { top: '60%', right: '12%' } },
    { icon: Wand2, delay: '3s', position: { top: '80%', right: '20%' } },
  ]

  const features = [
    { icon: Filter, text: 'AI Filters', delay: '0.2s' },
    { icon: Download, text: 'Instant Download', delay: '0.4s' },
    { icon: Share2, text: 'Share Ready', delay: '0.6s' },
  ]

  return (
    <div className="screen insert-coin-screen">
      {/* Animated background elements */}
      <div className="floating-icons">
        {backgroundIcons.map((item, index) => {
          const IconComponent = item.icon
          return (
            <div
              key={index}
              className="floating-icon"
              style={{
                animationDelay: item.delay,
                ...item.position
              }}
            >
              <IconComponent size={24} />
            </div>
          )
        })}
      </div>

      {/* Floating sparkles on button click */}
      {floatingElements.map(element => (
        <div key={element} className="floating-sparkle">
          <Sparkles size={20} />
        </div>
      ))}

      {/* Main content */}
      <div className="welcome-content">
        <div className="logo-container">
          <div className="logo-icon">
            <Camera size={48} />
          </div>
          <h1 className="title animated-title">PhotoBooth</h1>
          <div className="title-glow"></div>
        </div>
        
        <p className="subtitle animated-subtitle">
          Capture magical moments with AI-powered filters
        </p>
        
        <div className="start-button-container">
          <button 
            className={`start-btn ${isStarting ? 'starting' : ''}`}
            onClick={handleStartSession}
            disabled={isStarting}
          >
            <div className="btn-background"></div>
            <div className="btn-content">
              {isStarting ? (
                <>
                  <div className="loading-spinner">
                    <Sparkles size={20} />
                  </div>
                  <span className="btn-text">Starting...</span>
                </>
              ) : (
                <>
                  <Play size={20} />
                  <span className="btn-text">Start Photo Session</span>
                </>
              )}
            </div>
            <div className="btn-shine"></div>
          </button>
        </div>
        
        <div className="features-section">
          <div className="features-grid">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={index}
                  className="feature-item"
                  style={{ animationDelay: feature.delay }}
                >
                  <div className="feature-icon">
                    <IconComponent size={18} />
                  </div>
                  <span className="feature-text">{feature.text}</span>
                </div>
              )
            })}
          </div>
          
          <p className="instruction-text">
            Click the button above to begin your photo experience!
          </p>
        </div>
      </div>
    </div>
  )
}

export default InsertCoin