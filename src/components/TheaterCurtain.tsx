import { useState, useEffect } from 'react'
import './TheaterCurtain.css'

interface TheaterCurtainProps {
  isOpen: boolean
  onOpenComplete?: () => void
}

const TheaterCurtain: React.FC<TheaterCurtainProps> = ({ isOpen, onOpenComplete }) => {
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false)

  useEffect(() => {
    if (isOpen && !hasOpenedOnce) {
      setHasOpenedOnce(true)
      // Call onOpenComplete after animation duration
      if (onOpenComplete) {
        setTimeout(() => {
          onOpenComplete()
        }, 1000) // Match the CSS transition duration
      }
    }
  }, [isOpen, hasOpenedOnce, onOpenComplete])

  return (
    <div className={`theater-curtain ${isOpen ? 'open' : ''}`}>
      <div className="curtain-panel curtain-left">
        <div className="curtain-stripes"></div>
        <div className="curtain-tassels">
          <div className="tassel"></div>
          <div className="tassel"></div>
          <div className="tassel"></div>
        </div>
      </div>
      <div className="curtain-panel curtain-right">
        <div className="curtain-stripes"></div>
        <div className="curtain-tassels">
          <div className="tassel"></div>
          <div className="tassel"></div>
          <div className="tassel"></div>
        </div>
      </div>
      <div className="curtain-rod"></div>
      <div className="curtain-valance"></div>
    </div>
  )
}

export default TheaterCurtain