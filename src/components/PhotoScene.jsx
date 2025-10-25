import React, { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

function PhotoPlane({ photo, settings, onDestroy }) {
  const meshRef = useRef()
  const texture = useTexture(photo.url)
  const [isAlive, setIsAlive] = useState(true)
  const [lifeProgress, setLifeProgress] = useState(0)
  
  // Random spawn position behind camera
  const spawnPosition = useMemo(() => {
    const radius = settings.spread * Math.random()
    const angle = Math.random() * Math.PI * 2
    
    return new THREE.Vector3(
      radius * Math.cos(angle),
      radius * Math.sin(angle),
      settings.depth + Math.random() * settings.spread
    )
  }, [settings.spread, settings.depth])

  useFrame((state, delta) => {
    if (!meshRef.current || !isAlive) return
    
    // Update life progress
    const newLifeProgress = lifeProgress + delta / settings.lifeDuration
    setLifeProgress(newLifeProgress)
    
    // Move away from camera (flying into the distance)
    meshRef.current.position.z -= delta * settings.speed * 2
    
    // Scale based on distance and life progress
    const distance = Math.abs(meshRef.current.position.z)
    const distanceScale = Math.max(0.1, Math.min(1, 10 / distance))
    const lifeScale = Math.max(0.1, 1 - newLifeProgress) // Fade out over life
    meshRef.current.scale.setScalar(distanceScale * lifeScale * settings.photoSize)
    
    // Make photo face the camera
    meshRef.current.lookAt(state.camera.position)
    
    // Add minimal rotation
    meshRef.current.rotation.z += delta * settings.rotationSpeed * 0.01
    
    // Destroy when life is over or too far away
    if (newLifeProgress >= 1 || meshRef.current.position.z < -settings.depth - settings.spread - 50) {
      setIsAlive(false)
      onDestroy()
    }
  })

  if (!isAlive) return null

  return (
    <mesh ref={meshRef} position={spawnPosition}>
      <planeGeometry args={[1, texture.image.height / texture.image.width]} />
      <meshBasicMaterial 
        map={texture} 
        transparent 
        opacity={Math.max(0.1, (1 - lifeProgress) * settings.opacity)} 
      />
    </mesh>
  )
}

function PhotoScene({ photos, settings, isRecording, onRecordingProgress }) {
  const groupRef = useRef()
  const [activePhotos, setActivePhotos] = useState([])
  const [nextSpawnTime, setNextSpawnTime] = useState(0)
  const [photoCounter, setPhotoCounter] = useState(0)
  
  useFrame((state, delta) => {
    if (isRecording && onRecordingProgress) {
      const progress = (state.clock.getElapsedTime() % settings.duration) / settings.duration
      onRecordingProgress(progress * 100)
    }
    
    // Spawn new photos based on spawn rate
    const currentTime = state.clock.getElapsedTime()
    if (currentTime >= nextSpawnTime && photos.length > 0) {
      const randomPhoto = photos[Math.floor(Math.random() * photos.length)]
      const newPhoto = {
        ...randomPhoto,
        id: `photo-${photoCounter}`,
        spawnTime: currentTime
      }
      
      setActivePhotos(prev => [...prev, newPhoto])
      setPhotoCounter(prev => prev + 1)
      setNextSpawnTime(currentTime + (1 / settings.spawnRate))
    }
  })

  const handlePhotoDestroy = (photoId) => {
    setActivePhotos(prev => prev.filter(photo => photo.id !== photoId))
  }

  return (
    <group ref={groupRef}>
      {activePhotos.map((photo) => (
        <PhotoPlane
          key={photo.id}
          photo={photo}
          settings={settings}
          onDestroy={() => handlePhotoDestroy(photo.id)}
        />
      ))}
    </group>
  )
}

export default PhotoScene