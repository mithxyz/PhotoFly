# PhotoFly 3D

A web-based 3D photo animation app that creates stunning flying photo effects. Photos fly towards the camera in 3D space with customizable animations, and you can export the result as a video file.

## Features

- 🎬 **Generative Animation**: Automatically loads photos from a folder
- 🎮 **Interactive Controls**: Adjust speed, rotation, camera position, and more
- 📹 **Video Export**: Record animations as downloadable video files
- 🌐 **Web-Based**: Easy to share and run in any modern browser
- 🎨 **Real-time Preview**: See changes instantly as you adjust settings

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Your Photos**
   - Place your photos in the `images/` folder
   - Supported formats: PNG, JPG, JPEG
   - Photos will be automatically copied to the public folder

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - The app will open automatically at `http://localhost:3000`
   - If not, manually navigate to the URL

## Controls

### Animation Settings
- **Speed**: Controls how fast photos fly towards the camera
- **Rotation Speed**: Controls photo rotation during flight
- **Camera Distance**: Adjusts the initial camera position
- **Spread**: Controls how spread out the photos are in 3D space
- **Depth**: Controls the initial distance of photos from camera
- **Photo Size**: Adjusts the size of individual photos
- **Auto Rotate**: Enables automatic camera rotation

### Video Recording
- **Duration**: Set recording length (1-60 seconds)
- **Start/Stop**: Control recording with the buttons
- **Auto Download**: Videos are automatically downloaded when complete

## Technical Details

- Built with **React** + **Three.js** + **Vite**
- Uses **@react-three/fiber** for React integration
- Video recording via **MediaRecorder API**
- Responsive design with modern CSS
- No server required - runs entirely in the browser

## Browser Support

- **Chrome/Edge**: Full support including WebM video export
- **Firefox**: Full support with WebM video export
- **Safari**: Full support with MP4 video export (may need format adjustment)

## Customization

The app is designed to be easily customizable:

- Modify `PhotoScene.jsx` to change animation patterns
- Update `Controls.jsx` to add new control parameters
- Adjust `VideoRecorder.jsx` for different export formats
- Customize styling in `App.css`

## Troubleshooting

**Photos not loading?**
- Ensure photos are in the `images/` folder
- Check that file names don't contain special characters
- Verify photos are valid image files

**Video recording not working?**
- Make sure you're using HTTPS (required for MediaRecorder)
- Try a different browser if recording fails
- Check browser permissions for camera/microphone

**Performance issues?**
- Reduce the number of photos
- Lower the photo size setting
- Close other browser tabs

## License

MIT License - feel free to use and modify for your projects!
