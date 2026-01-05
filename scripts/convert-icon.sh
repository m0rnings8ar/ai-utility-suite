#!/bin/bash
# Script to convert icon.svg to various formats
# Requires: ImageMagick or Inkscape

if command -v convert &> /dev/null; then
    echo "Converting icon.svg to PNG formats using ImageMagick..."
    convert public/icon.svg -resize 32x32 public/icon-32.png
    convert public/icon.svg -resize 64x64 public/icon-64.png
    convert public/icon.svg -resize 128x128 public/icon-128.png
    convert public/icon.svg -resize 256x256 public/icon-256.png
    convert public/icon.svg -resize 512x512 public/icon-512.png
    convert public/icon.svg -resize 192x192 public/icon.png
    echo "PNG icons created successfully!"
elif command -v inkscape &> /dev/null; then
    echo "Converting icon.svg to PNG formats using Inkscape..."
    inkscape public/icon.svg --export-type=png --export-filename=public/icon.png -w 192 -h 192
    echo "PNG icon created successfully!"
else
    echo "Error: Neither ImageMagick nor Inkscape found."
    echo "Please install one of them or manually convert icon.svg to PNG format."
    echo "Recommended sizes: 32x32, 64x64, 128x128, 256x256, 512x512"
fi

