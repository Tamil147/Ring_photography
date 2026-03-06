# Real Images Integration Guide

## How to Add Real Images to Your Photography Portfolio

### 1. **Hero Section Background Image**
Replace the placeholder `src/assets/hero.jpg` with your own high-resolution hero image:
- **Recommended size**: 1920x1080px or larger
- **Format**: JPG or WebP (optimized)
- **Content**: Your best photography work that represents your style

**File**: `src/assets/hero.jpg`
**Used in**: `src/components/Hero.js`

### 2. **Profile Photo (About Section)**
Replace `src/assets/profile.jpg` with a professional headshot:
- **Recommended size**: 500x500px
- **Format**: JPG with high quality
- **Content**: Professional portrait of the photographer
- **Aspect ratio**: Square (1:1)

**File**: `src/assets/profile.jpg`
**Used in**: `src/components/About.js`

### 3. **Portfolio Gallery Images**
Replace the portfolio placeholder images with your photography samples:
- **Files**: `src/assets/image1.jpg`, `image2.jpg`, `image3.jpg`, `image4.jpg`
- **Recommended size**: 600x400px (landscape) or 400x600px (portrait)
- **Format**: JPG or WebP (optimized)
- **Content**: Your best photography samples (weddings, portraits, nature, fashion)

**Used in**: `src/components/Portfolio.js`

---

## Quick Steps to Add Images

1. Open `src/assets/` folder
2. Replace placeholder images (hero.jpg, profile.jpg, image1-4.jpg, etc.)
3. Make sure image names match the imports in components
4. Restart the dev server: `npm start`

---

## Image Optimization Tips

### For Web Performance:
- Use **JPG** or **WebP** format
- Compress images using tools like:
  - TinyJPG (online)
  - ImageOptim (Mac)
  - FileOptimizer (Windows)
- Target sizes:
  - Portfolio grid: 600x400px (800KB max)
  - Hero: 1920x1080px (2MB max)
  - Profile: 500x500px (400KB max)

### Image Tools (Free):
- **Cloudinary** - Cloud image optimization
- **ImageKit** - Dynamic image resizing
- **Unsplash** / **Pexels** - Free stock photos (if needed)

---

## Smooth Transitions Added

✅ All images now have smooth transitions:
- **Portfolio items**: Smooth zoom on hover (0.5s)
- **Profile image**: Smooth scale and rotate on hover
- **Icons**: Smooth color and scale transitions
- **Buttons**: Smooth color and lift effects
- **Forms**: Smooth border color and glow on focus
- **All sections**: Fade-in animations on load

### Animation Details:
- Fade-in sections: 0.8s ease-out
- Image zoom: 0.5s cubic-bezier
- Button hover lift: 0.3s transition
- Form inputs: 0.4s focus animations

---

## Component Image Usage Reference

### Hero.js
```javascript
import heroImage from '../assets/hero.jpg';
// Used as background-image
```

### About.js
```javascript
import profilePic from '../assets/profile.jpg';
// Used as <img src={profilePic} />
```

### Portfolio.js
```javascript
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';
import image4 from '../assets/image4.jpg';
// Used in portfolio grid
```

---

## Tips for Professional Results

1. **Color Consistency**: Ensure images have consistent color grading
2. **Image Quality**: Use high-quality, sharp images
3. **Aspect Ratios**: Keep portfolio images in consistent aspect ratios
4. **File Size**: Optimize for fast loading (<100KB per image)
5. **Responsive**: Images automatically scale for mobile/tablet

---

## Troubleshooting

### Images not showing?
- Check file names match imports exactly (case-sensitive)
- Verify files are in `src/assets/` folder
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server

### Images slow to load?
- Compress images using TinyJPG or similar
- Use WebP format instead of JPG
- Reduce image dimensions

### Images look blurry?
- Use higher resolution source images
- Ensure images are not stretched in CSS
- Test on different devices
