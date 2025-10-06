# 📸 PhotoBooth

A modern, interactive PhotoBooth application built with React + TypeScript. Take professional-looking photos with live filters and download them as a photo strip!

## ✨ Features

- **🎬 Start Screen**: Classic "Insert Coin" interface to begin your photo session
- **📷 Camera Integration**: Real-time camera preview using browser's getUserMedia API
- **🎨 Live Filters**: Multiple filter options applied in real-time:
  - Grayscale
  - Sepia
  - Brightness
  - Contrast
  - Blur
  - Vintage
  - Cool tone
- **⏰ Countdown Timer**: 3-2-1 countdown before each photo capture
- **📸 Auto-Capture**: Automatically takes 3 photos in sequence
- **🎞️ Photo Strip**: Displays captured photos in a classic photo booth strip layout
- **💾 Download**: Combine all photos into a single downloadable image file

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- A modern web browser with camera support
- Camera permissions (will be requested when starting camera)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PhotoBooth
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🎯 How to Use

1. **Start**: Click the "Insert Coin" button on the welcome screen
2. **Grant Permissions**: Allow camera access when prompted by your browser
3. **Choose Filter**: Select your preferred filter from the available options
4. **Take Photos**: Click "Click Photo" to start the countdown and capture sequence
5. **Auto-Capture**: The app will automatically take 3 photos with countdowns
6. **Review**: View your photo strip on the results screen
7. **Download**: Save your photos as a combined image file
8. **Repeat**: Click "Take More Photos" to start a new session

## 🏗️ Project Structure

```
src/
├── components/
│   ├── InsertCoin.tsx      # Welcome screen component
│   ├── CameraScreen.tsx    # Camera interface with filters and capture
│   └── ResultScreen.tsx    # Photo strip display and download
├── utils/
│   └── download.ts         # Photo processing and download utilities
├── App.tsx                 # Main navigation and state management
├── App.css                 # Global styles and animations
└── main.tsx               # Application entry point
```

## 🛠️ Technical Details

### Tech Stack
- **React 18** - UI library
- **TypeScript** - Type safety and better development experience
- **Vite** - Fast build tool and development server
- **CSS3** - Styling with filters and animations

### Key Features Implementation
- **Camera Access**: Uses `navigator.mediaDevices.getUserMedia()` API
- **Real-time Filters**: CSS filters applied to video element and canvas
- **Photo Capture**: HTML5 Canvas API for image processing
- **File Download**: Blob API for generating downloadable files
- **Responsive Design**: Works on desktop and mobile devices

### Browser Compatibility
- Chrome 53+
- Firefox 63+
- Safari 11+
- Edge 79+

*Note: Camera access requires HTTPS in production environments*

## 🎨 Customization

### Adding New Filters
Edit the `filters` array in `src/components/CameraScreen.tsx`:

```typescript
const filters: Filter[] = [
  { name: 'Your Filter', css: 'your-css-filter-here' },
  // ... existing filters
]
```

### Styling
Modify `src/App.css` to customize the appearance:
- Colors and gradients
- Button styles
- Layout and spacing
- Animations and transitions

## 📱 Mobile Support

The PhotoBooth is fully responsive and works on mobile devices. The camera will automatically use the front-facing camera on mobile devices for the best selfie experience.

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with React and TypeScript
- Powered by Vite for fast development
- Uses modern web APIs for camera access and file handling
