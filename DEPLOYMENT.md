# Deployment Guide

## Local Development

1. **Quick Start**
   ```bash
   npm run setup
   ```
   This will copy photos and start the development server.

2. **Manual Setup**
   ```bash
   npm install
   ./manage-photos.sh copy
   npm run dev
   ```

## Production Deployment

### Option 1: Static Hosting (Recommended)

**Netlify:**
1. Build the project: `npm run build`
2. Drag the `dist/` folder to Netlify
3. Your app will be live instantly!

**Vercel:**
1. Connect your GitHub repository to Vercel
2. Vercel will automatically build and deploy
3. Add `vercel.json` for custom settings if needed

**GitHub Pages:**
1. Run `npm run build`
2. Push the `dist/` folder to a `gh-pages` branch
3. Enable GitHub Pages in repository settings

### Option 2: Traditional Web Server

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Upload files:**
   - Upload the entire `dist/` folder to your web server
   - Ensure your server supports HTML5 routing (for SPA)

3. **Configure server:**
   - Add `.htaccess` for Apache:
     ```apache
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
     ```

## Environment Variables

For production, you may want to set:

```bash
NODE_ENV=production
VITE_APP_TITLE=PhotoFly 3D
```

## Performance Optimization

1. **Image Optimization:**
   - Compress photos before adding to the `photos/` folder
   - Use WebP format for better compression
   - Resize images to reasonable dimensions (1920x1080 max)

2. **Build Optimization:**
   - The Vite build is already optimized
   - Consider using a CDN for static assets

## Troubleshooting

**Photos not loading in production:**
- Ensure photos are in the `public/photos/` folder
- Check file permissions on your web server
- Verify file paths are correct

**Video recording not working:**
- Ensure you're using HTTPS (required for MediaRecorder)
- Check browser console for errors
- Try different browsers

**Performance issues:**
- Reduce number of photos
- Lower photo resolution
- Use fewer simultaneous animations
