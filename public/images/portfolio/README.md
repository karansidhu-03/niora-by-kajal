# Portfolio Images Directory

This directory contains all the images for your portfolio gallery. Each design has its own subdirectory with multiple images.

## Directory Structure

```
portfolio/
├── floral-spring-design/     # Floral Spring Design
│   ├── f1.png
│   ├── f2.png
│   └── f3.png
├── beautiful-nail-art/       # Beautiful Nail Art
│   ├── b1.png
│   ├── b2.png
│   └── b3.png
├── custom-gel-pressons/      # Custom Gel Press-Ons
│   ├── g1.png
│   ├── g2.png
│   └── g3.png
├── wedding-elegance/         # Wedding Elegance
│   ├── w1.png
│   ├── w2.png
│   └── w3.png
└── README.md
```

## How to Add New Designs

1. **Create a new directory** for your design (e.g., `my-new-design/`)
2. **Add multiple images** to the directory (recommended: 3-5 images)
3. **Update the JavaScript** in `public/js/portfolio.js`:
   ```javascript
   'my-new-design': {
       title: 'My New Design',
       description: 'Description of your new design',
       images: [
           'images/portfolio/my-new-design/img1.png',
           'images/portfolio/my-new-design/img2.png',
           'images/portfolio/my-new-design/img3.png'
       ],
       category: 'nail-art' // or 'gel-pressons', 'manicure', etc.
   }
   ```
4. **Add the gallery item** in `public/portfolio.html`:
   ```html
   <div class="gallery-item" data-category="nail-art" data-design="my-new-design">
       <div class="gallery-image">
           <img src="images/portfolio/my-new-design/img1.png" alt="My New Design">
           <div class="gallery-overlay">
               <div class="overlay-content">
                   <h3>My New Design</h3>
                   <p>Description of your new design</p>
                   <button class="view-btn" onclick="openLightbox('my-new-design')">
                       <i class="fas fa-eye"></i> View Gallery
                   </button>
               </div>
           </div>
       </div>
   </div>
   ```

## Image Requirements

- **Format**: PNG, JPG, or JPEG
- **Size**: Recommended 800x600px or larger
- **Quality**: High quality, clear images
- **Quantity**: 3-5 images per design for best gallery experience

## Enhanced Lightbox Features

Your portfolio now includes an enhanced lightbox with:

- **Multiple Images**: Each design shows multiple images
- **Swipe Navigation**: Touch/swipe left/right on mobile
- **Thumbnail Navigation**: Click thumbnails to jump to specific images
- **Keyboard Navigation**: Use arrow keys to navigate
- **Image Counter**: Shows current image position (e.g., "2 / 5")
- **Responsive Design**: Works perfectly on all devices

## Categories

Available categories for organizing your designs:
- `nail-art` - Nail art designs
- `gel-pressons` - Gel press-on sets
- `manicure` - Manicure services
- `special-occasions` - Special occasion designs
- `seasonal` - Seasonal/holiday designs

## Tips for Best Results

1. **Consistent Sizing**: Keep all images in a design similar dimensions
2. **High Quality**: Use clear, well-lit photos
3. **Variety**: Show different angles and details of each design
4. **Descriptions**: Write engaging descriptions for each design
5. **Categories**: Use appropriate categories for easy filtering

## File Naming Convention

Use descriptive names for your images:
- `design-name-1.png`
- `design-name-2.png`
- `design-name-3.png`

This makes it easier to manage and update your portfolio.
