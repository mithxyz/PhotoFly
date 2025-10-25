import React from 'react'
import { Play, Square, Download } from 'lucide-react'

function Controls({ settings, onSettingsChange, photoCount }) {
  const handleRangeChange = (key, value) => {
    onSettingsChange({ [key]: parseFloat(value) })
  }

  const handleNumberChange = (key, value) => {
    onSettingsChange({ [key]: parseFloat(value) })
  }

  const handleCheckboxChange = (key, checked) => {
    onSettingsChange({ [key]: checked })
  }

  return (
    <div className="controls-panel">
      <h3>Animation Controls</h3>
      
      <div className="control-group">
        <label htmlFor="speed">Fly Away Speed: {settings.speed.toFixed(1)}</label>
        <input
          id="speed"
          type="range"
          min="0.1"
          max="5.0"
          step="0.1"
          value={settings.speed}
          onChange={(e) => handleRangeChange('speed', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="rotationSpeed">Rotation Speed: {settings.rotationSpeed.toFixed(2)}</label>
        <input
          id="rotationSpeed"
          type="range"
          min="0"
          max="0.2"
          step="0.01"
          value={settings.rotationSpeed}
          onChange={(e) => handleRangeChange('rotationSpeed', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="cameraDistance">Camera Distance: {settings.cameraDistance.toFixed(1)}</label>
        <input
          id="cameraDistance"
          type="range"
          min="5"
          max="50"
          step="1"
          value={settings.cameraDistance}
          onChange={(e) => handleRangeChange('cameraDistance', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="spread">Spread: {settings.spread.toFixed(1)}</label>
        <input
          id="spread"
          type="range"
          min="1"
          max="20"
          step="0.5"
          value={settings.spread}
          onChange={(e) => handleRangeChange('spread', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="depth">Spawn Distance Behind Camera: {settings.depth.toFixed(1)}</label>
        <input
          id="depth"
          type="range"
          min="5"
          max="50"
          step="1"
          value={settings.depth}
          onChange={(e) => handleRangeChange('depth', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="photoSize">Photo Size: {settings.photoSize.toFixed(1)}</label>
        <input
          id="photoSize"
          type="range"
          min="1"
          max="8"
          step="0.1"
          value={settings.photoSize}
          onChange={(e) => handleRangeChange('photoSize', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="spawnRate">Spawn Rate: {settings.spawnRate.toFixed(1)} photos/sec</label>
        <input
          id="spawnRate"
          type="range"
          min="0.1"
          max="10.0"
          step="0.1"
          value={settings.spawnRate}
          onChange={(e) => handleRangeChange('spawnRate', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="lifeDuration">Life Duration: {settings.lifeDuration.toFixed(1)} seconds</label>
        <input
          id="lifeDuration"
          type="range"
          min="1"
          max="60"
          step="0.5"
          value={settings.lifeDuration}
          onChange={(e) => handleRangeChange('lifeDuration', e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="opacity">Opacity: {settings.opacity.toFixed(1)}</label>
        <input
          id="opacity"
          type="range"
          min="0.1"
          max="1.0"
          step="0.1"
          value={settings.opacity}
          onChange={(e) => handleRangeChange('opacity', e.target.value)}
        />
      </div>

      <div className="control-group">
        <div className="checkbox-container">
          <input
            id="autoRotate"
            type="checkbox"
            checked={settings.autoRotate}
            onChange={(e) => handleCheckboxChange('autoRotate', e.target.checked)}
          />
          <label htmlFor="autoRotate">Auto Rotate Camera</label>
        </div>
      </div>

      <div className="photo-count">
        Source Photos: {photoCount}
      </div>
    </div>
  )
}

export default Controls
