import React, { useState, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import PhotoScene from './components/PhotoScene'
import Controls from './components/Controls'
import VideoRecorder from './components/VideoRecorder'
import './App.css'

function App() {
  const [photos, setPhotos] = useState([])
  const [animationSettings, setAnimationSettings] = useState({
    speed: 1.0,
    rotationSpeed: 0.05,
    cameraDistance: 10,
    spread: 5,
    depth: 20,
    photoSize: 3,
    autoRotate: false,
    duration: 30,
    spawnRate: 1.0,
    lifeDuration: 5.0,
    opacity: 1.0
  })
  
  const canvasRef = useRef()
  const [isRecording, setIsRecording] = useState(false)
  const [recordingProgress, setRecordingProgress] = useState(0)

  // Load photos from the images folder
  useEffect(() => {
    const loadPhotos = async () => {
      try {
        // Generate list of image files (img_1.jpg to img_100.jpg)
        const photoFiles = []
        for (let i = 1; i <= 100; i++) {
          photoFiles.push(`img_${i}.jpg`)
        }
        
        const loadedPhotos = await Promise.all(
          photoFiles.map(async (filename) => {
            try {
              const response = await fetch(`/images/${filename}`)
              if (response.ok) {
                const blob = await response.blob()
                const url = URL.createObjectURL(blob)
                return { url, filename }
              }
            } catch (error) {
              console.warn(`Failed to load ${filename}:`, error)
            }
            return null
          })
        )
        
        setPhotos(loadedPhotos.filter(photo => photo !== null))
      } catch (error) {
        console.error('Error loading photos:', error)
      }
    }
    
    loadPhotos()
  }, [])

  const handleSettingsChange = (newSettings) => {
    setAnimationSettings(prev => ({ ...prev, ...newSettings }))
  }

  const startRecording = () => {
    setIsRecording(true)
    setRecordingProgress(0)
  }

  const stopRecording = () => {
    setIsRecording(false)
    setRecordingProgress(0)
  }

  return (
    <div className="app">
      <div className="canvas-container">
        <Canvas
          ref={canvasRef}
          camera={{ position: [0, 0, animationSettings.cameraDistance], fov: 75 }}
          gl={{ preserveDrawingBuffer: true }}
        >
          <Environment preset="sunset" />
          <PhotoScene 
            photos={photos} 
            settings={animationSettings}
            isRecording={isRecording}
            onRecordingProgress={setRecordingProgress}
          />
          <OrbitControls 
            enablePan={false}
            enableZoom={true}
            enableRotate={!isRecording}
            autoRotate={animationSettings.autoRotate}
            autoRotateSpeed={animationSettings.rotationSpeed}
          />
        </Canvas>
      </div>
      
      <div className="ui-overlay">
        <Controls 
          settings={animationSettings}
          onSettingsChange={handleSettingsChange}
          photoCount={photos.length}
        />
        
        <VideoRecorder
          isRecording={isRecording}
          progress={recordingProgress}
          duration={animationSettings.duration}
          onStartRecording={startRecording}
          onStopRecording={stopRecording}
        />
      </div>
    </div>
  )
}

export default App
