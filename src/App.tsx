import { useState } from 'react'
import InsertCoin from './components/InsertCoin'
import CameraScreen from './components/CameraScreen'
import ResultScreen from './components/ResultScreen'
import './App.css'

type Screen = 'insert-coin' | 'camera' | 'result'

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('insert-coin')
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([])

  const handleInsertCoin = () => {
    setCurrentScreen('camera')
  }

  const handlePhotosComplete = (photos: string[]) => {
    setCapturedPhotos(photos)
    setCurrentScreen('result')
  }

  const handleRestart = () => {
    setCapturedPhotos([])
    setCurrentScreen('insert-coin')
  }

  return (
    <div className="app">
      {currentScreen === 'insert-coin' && (
        <InsertCoin onInsertCoin={handleInsertCoin} />
      )}
      {currentScreen === 'camera' && (
        <CameraScreen onPhotosComplete={handlePhotosComplete} />
      )}
      {currentScreen === 'result' && (
        <ResultScreen 
          photos={capturedPhotos} 
          onRestart={handleRestart} 
        />
      )}
    </div>
  )
}

export default App
