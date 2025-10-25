#!/bin/bash

# PhotoFly 3D - Photo Management Script
# This script helps manage photos for the PhotoFly 3D application

echo "PhotoFly 3D - Photo Management"
echo "==============================="

# Check if images directory exists
if [ ! -d "images" ]; then
    echo "Creating images directory..."
    mkdir images
fi

# Check if public/images directory exists
if [ ! -d "public/images" ]; then
    echo "Creating public/images directory..."
    mkdir -p public/images
fi

# Function to copy photos
copy_photos() {
    echo "Copying photos from images/ to public/images/..."
    cp images/*.jpg public/images/ 2>/dev/null || true
    cp images/*.JPG public/images/ 2>/dev/null || true
    cp images/*.png public/images/ 2>/dev/null || true
    cp images/*.PNG public/images/ 2>/dev/null || true
    cp images/*.jpeg public/images/ 2>/dev/null || true
    cp images/*.JPEG public/images/ 2>/dev/null || true
    
    # Count copied files
    count=$(ls public/images/ 2>/dev/null | wc -l)
    echo "Copied $count photos to public/images/"
}

# Function to add new photos
add_photos() {
    echo "Add your photos to the 'images' folder, then run:"
    echo "  ./manage-photos.sh copy"
    echo ""
    echo "Supported formats: PNG, JPG, JPEG"
    echo "Current photos in images/ folder:"
    ls -la images/ 2>/dev/null || echo "No photos found in images/ folder"
}

# Function to clean up
clean() {
    echo "Cleaning up public/images/ directory..."
    rm -f public/images/*
    echo "Cleaned up!"
}

# Function to show status
status() {
    echo "PhotoFly 3D Status:"
    echo "=================="
    echo "Photos in source folder (images/):"
    ls images/ 2>/dev/null | wc -l | xargs echo "  Count:"
    echo "Photos in public folder (public/images/):"
    ls public/images/ 2>/dev/null | wc -l | xargs echo "  Count:"
    echo ""
    echo "To start the app: npm run dev"
    echo "To build for production: npm run build"
}

# Main script logic
case "$1" in
    "copy")
        copy_photos
        ;;
    "add")
        add_photos
        ;;
    "clean")
        clean
        ;;
    "status")
        status
        ;;
    *)
        echo "Usage: $0 {copy|add|clean|status}"
        echo ""
        echo "Commands:"
        echo "  copy   - Copy photos from images/ to public/images/"
        echo "  add    - Show instructions for adding new photos"
        echo "  clean  - Clean up public/images/ directory"
        echo "  status - Show current status"
        echo ""
        echo "Quick start:"
        echo "  1. Add photos to the 'images' folder"
        echo "  2. Run: $0 copy"
        echo "  3. Run: npm run dev"
        ;;
esac
