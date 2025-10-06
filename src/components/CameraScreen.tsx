import { useState, useRef, useEffect, useCallback } from 'react'
import { 
  Camera, 
  Video, 
  AlertCircle, 
  RotateCcw, 
  Timer, 
  Sparkles,
  Palette,
  Eye,
  Sun,
  Contrast,
  Focus,
  Gauge,
  Zap,
  Snowflake
} from 'lucide-react'
import TheaterCurtain from './TheaterCurtain'

interface CameraScreenProps {
  onPhotosComplete: (photos: string[]) => void
}

type Filter = {
  name: string
  css: string
  icon: any
}

const filters: Filter[] = [
  { name: 'None', css: '', icon: Eye },
  { name: 'Grayscale', css: 'grayscale(100%)', icon: Palette },
  { name: 'Sepia', css: 'sepia(100%)', icon: Sun },
  { name: 'Brightness', css: 'brightness(1.5)', icon: Sun },
  { name: 'Contrast', css: 'contrast(1.5)', icon: Contrast },
  { name: 'Blur', css: 'blur(2px)', icon: Focus },
  { name: 'Vintage', css: 'sepia(50%) contrast(1.2) brightness(1.1)', icon: Gauge },
  { name: 'Cool', css: 'hue-rotate(90deg) saturate(1.5)', icon: Snowflake }
]

const CameraScreen: React.FC<CameraScreenProps> = ({ onPhotosComplete }) => {
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([])
  const [selectedFilter, setSelectedFilter] = useState<Filter>(filters[0])
  const [error, setError] = useState<string | null>(null)
  const [cameraStarted, setCameraStarted] = useState(false)
  const [isCapturing, setIsCapturing] = useState(false)
  const [shouldStartNext, setShouldStartNext] = useState(false)
  const [curtainOpen, setCurtainOpen] = useState(false)
  const [showCurtainOpenButton, setShowCurtainOpenButton] = useState(true)
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } 
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setCameraStarted(true)
      setError(null)
    } catch (err) {
      setError('Unable to access camera. Please ensure camera permissions are granted.')
      console.error('Error accessing camera:', err)
    }
  }, [])

  useEffect(() => {
    if (!cameraStarted) {
      startCamera()
    }
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [startCamera, stream, cameraStarted])

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return null

    const canvas = canvasRef.current
    const video = videoRef.current
    const context = canvas.getContext('2d')
    
    if (!context) return null

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Apply filter to canvas
    context.filter = selectedFilter.css
    context.drawImage(video, 0, 0)
    
    return canvas.toDataURL('image/jpeg', 0.8)
  }, [selectedFilter])

  const startCountdownAndCapture = useCallback(() => {
    if (isCapturing) return // Prevent multiple captures
    
    setIsCapturing(true)
    setShouldStartNext(false)
    let count = 3
    setCountdown(count)
    
    const countdownInterval = setInterval(() => {
      count--
      if (count > 0) {
        setCountdown(count)
      } else {
        setCountdown(null)
        clearInterval(countdownInterval)
        
        // Capture photo
        const photo = capturePhoto()
        if (photo) {
          setCapturedPhotos(prevPhotos => {
            const newPhotos = [...prevPhotos, photo]
            
            if (newPhotos.length >= 3) {
              // All photos captured
              setTimeout(() => {
                onPhotosComplete(newPhotos)
              }, 500)
            } else {
              // Schedule next photo capture
              setShouldStartNext(true)
            }
            
            return newPhotos
          })
        }
        
        setIsCapturing(false)
      }
    }, 1000)
  }, [capturePhoto, onPhotosComplete])

  // Auto-start next photo capture
  useEffect(() => {
    if (shouldStartNext && capturedPhotos.length < 3 && !isCapturing) {
      const timer = setTimeout(() => {
        setShouldStartNext(false)
        startCountdownAndCapture()
      }, 2000)
      
      return () => clearTimeout(timer)
    }
  }, [shouldStartNext, capturedPhotos.length, isCapturing, startCountdownAndCapture])

  const handleOpenCurtain = () => {
    setCurtainOpen(true)
    setShowCurtainOpenButton(false)
  }

  const handleCurtainOpenComplete = () => {
    // Optional: Add any logic to run after curtain is fully opened
    console.log('Curtain opening animation complete!')
  }

  if (error) {
    return (
      <div className="screen camera-error-screen">
        <div className="error-content">
          <div className="error-icon">
            <AlertCircle size={48} />
          </div>
          <h2 className="error-title">Camera Access Required</h2>
          <div className="error-message">{error}</div>
          <button className="retry-btn" onClick={startCamera}>
            <RotateCcw size={20} />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    )
  }

  if (!cameraStarted) {
    return (
      <div className="screen camera-loading-screen">
        <div className="loading-content">
          <div className="loading-icon">
            <Video size={48} />
          </div>
          <h2 className="loading-title">Initializing Camera</h2>
          <p className="loading-subtitle">Please allow camera access when prompted</p>
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="screen camera-screen">
      <div className="camera-header">
        <div className="session-info">
          <Camera size={24} />
          <h2 className="session-title">Photo Session</h2>
        </div>
        
        <div className="progress-indicator">
          <div className="progress-text">
            Photo {capturedPhotos.length + 1} of 3
          </div>
          <div className="progress-bar">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className={`progress-dot ${
                  num <= capturedPhotos.length + 1 ? 'active' : ''
                } ${
                  num <= capturedPhotos.length ? 'completed' : ''
                }`}
              >
                {num <= capturedPhotos.length ? (
                  <Camera size={12} />
                ) : (
                  <span>{num}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="camera-container">
        <div className="video-wrapper">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="video-preview"
            style={{ filter: selectedFilter.css }}
          />
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          
          {/* Theater Curtain Overlay */}
          <TheaterCurtain 
            isOpen={curtainOpen} 
            onOpenComplete={handleCurtainOpenComplete}
          />
          
          {countdown !== null && (
            <div className="countdown-overlay">
              <div className="countdown-circle">
                <Timer size={24} />
                <span className="countdown-number">{countdown}</span>
              </div>
              <div className="countdown-text">Get Ready!</div>
            </div>
          )}
          
          <div className="camera-frame"></div>
        </div>
      </div>

      {!showCurtainOpenButton && (
        <div className="filters-section">
          <div className="filters-header">
            <Sparkles size={18} />
            <span>Filters</span>
          </div>
          <div className="filters-grid">
            {filters.map((filter) => {
              const IconComponent = filter.icon
              return (
                <button
                  key={filter.name}
                  className={`filter-btn-new ${
                    selectedFilter.name === filter.name ? 'active' : ''
                  }`}
                  onClick={() => setSelectedFilter(filter)}
                  disabled={countdown !== null}
                >
                  <div className="filter-icon">
                    <IconComponent size={16} />
                  </div>
                  <span className="filter-name">{filter.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="camera-controls">
        {showCurtainOpenButton && (
          <button 
            className="curtain-btn" 
            onClick={handleOpenCurtain}
          >
            <div className="curtain-btn-inner">
              <Sparkles size={24} />
              <span>Open the Show!</span>
            </div>
            <div className="curtain-btn-shine"></div>
          </button>
        )}

        {!showCurtainOpenButton && capturedPhotos.length === 0 && countdown === null && !isCapturing && (
          <button 
            className="capture-btn" 
            onClick={startCountdownAndCapture}
          >
            <div className="capture-btn-inner">
              <Camera size={24} />
              <span>Capture Photo</span>
            </div>
            <div className="capture-btn-ring"></div>
          </button>
        )}

        {capturedPhotos.length > 0 && countdown === null && capturedPhotos.length < 3 && !isCapturing && (
          <div className="next-photo-info">
            <div className="next-photo-icon">
              <Zap size={20} />
            </div>
            <div className="next-photo-text">
              Get ready for photo {capturedPhotos.length + 1}...
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CameraScreen