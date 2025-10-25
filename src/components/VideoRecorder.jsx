import React, { useRef, useState, useEffect } from 'react'
import { Play, Square, Download } from 'lucide-react'

function VideoRecorder({ isRecording, progress, duration, onStartRecording, onStopRecording }) {
  const [recordingDuration, setRecordingDuration] = useState(duration)
  const [mediaRecorder, setMediaRecorder] = useState(null)
  const [recordedChunks, setRecordedChunks] = useState([])
  const canvasRef = useRef()
  
  const handleDurationChange = (value) => {
    const newDuration = Math.max(1, Math.min(3600, parseFloat(value) || 1)) // Up to 1 hour
    setRecordingDuration(newDuration)
  }

  const startRecording = async () => {
    try {
      // Get the canvas element
      const canvas = document.querySelector('canvas')
      if (!canvas) {
        console.error('Canvas not found')
        return
      }

      // Create a stream from the canvas
      const stream = canvas.captureStream(30) // 30 FPS
      
      // Create MediaRecorder with adaptive bitrate for longer recordings
      const bitrate = recordingDuration > 300 ? 1500000 : 2500000 // Lower bitrate for recordings > 5 minutes
      const recorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9',
        videoBitsPerSecond: bitrate
      })

      const chunks = []
      
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data)
        }
      }

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' })
        const url = URL.createObjectURL(blob)
        
        // Create download link
        const a = document.createElement('a')
        a.href = url
        a.download = `photo-fly-${Date.now()}.webm`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        
        URL.revokeObjectURL(url)
        setRecordedChunks([])
      }

      recorder.start()
      setMediaRecorder(recorder)
      onStartRecording()

      // Auto-stop after duration
      setTimeout(() => {
        if (recorder.state === 'recording') {
          recorder.stop()
          onStopRecording()
          setMediaRecorder(null)
        }
      }, recordingDuration * 1000)

    } catch (error) {
      console.error('Error starting recording:', error)
      alert('Error starting recording. Please try again.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop()
      setMediaRecorder(null)
    }
    onStopRecording()
  }

  // Update progress during recording
  useEffect(() => {
    if (isRecording && mediaRecorder) {
      const interval = setInterval(() => {
        // This is a simplified progress calculation
        // In a real implementation, you'd track actual recording time
      }, 100)
      
      return () => clearInterval(interval)
    }
  }, [isRecording, mediaRecorder])

  return (
    <div className="video-recorder">
      <h3>Video Recording</h3>
      
      <div className="control-group">
        <label className="duration-label" htmlFor="duration">Duration (seconds)</label>
        <input
          id="duration"
          type="number"
          className="duration-input"
          min="1"
          max="3600"
          value={recordingDuration}
          onChange={(e) => handleDurationChange(e.target.value)}
        />
      </div>

      <div className="recording-controls">
        {!isRecording ? (
          <button 
            className="start-recording"
            onClick={startRecording}
          >
            <Play size={16} style={{ marginRight: '8px' }} />
            Start Recording
          </button>
        ) : (
          <button 
            className="stop-recording"
            onClick={stopRecording}
          >
            <Square size={16} style={{ marginRight: '8px' }} />
            Stop Recording
          </button>
        )}
      </div>

      {isRecording && (
        <>
          <div className="recording-progress">
            <div 
              className="recording-progress-bar"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className={`recording-status ${isRecording ? 'recording' : ''}`}>
            {isRecording ? 'Recording...' : 'Ready to record'}
          </div>
        </>
      )}

      <div style={{ marginTop: '15px', fontSize: '12px', color: '#888' }}>
        <p>• Recording will capture the animation for {recordingDuration} seconds ({Math.round(recordingDuration/60)} minutes)</p>
        <p>• Video will be downloaded automatically when complete</p>
        <p>• Adjust settings before recording for best results</p>
        <p>• Supported formats: WebM (Chrome/Edge), MP4 (Safari)</p>
        <p>• Long recordings may require significant disk space</p>
      </div>
    </div>
  )
}

export default VideoRecorder