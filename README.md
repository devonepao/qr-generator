# QR Code Generator - Apple Design System

A beautiful, minimalist QR code generator website following Apple's Human Interface Guidelines and Design System principles. Create, customize, and download QR codes with a stunning modern interface.

## ✨ Features

### Design & UX
- 🎨 **Apple Design System** - SF Pro Display font, minimalism, and generous white space
- 🌐 **Glassmorphism** - Frosted glass effect with backdrop blur for modern aesthetics
- 📱 **Responsive Design** - Seamlessly works on mobile, tablet, and desktop
- 🎯 **Safe Areas** - Respects iOS notch and home indicator regions
- ✨ **Smooth Animations** - Carefully crafted transitions and interactions
- 🌓 **Dark Mode** - Automatic support for system dark mode preference

### Functionality
- 📲 **QR Code Generation** - Instantly create QR codes from URLs, text, phone numbers, and WiFi credentials
- 🎛️ **Customization** - Adjust size, error correction level, and transparent background option
- 💾 **Download** - Save QR codes as PNG images with timestamps
- 📋 **Copy to Clipboard** - Quick copy of generated QR codes
- 📤 **Share** - Share on Twitter, Facebook, LinkedIn, and WhatsApp
- ⌨️ **Quick Templates** - Pre-configured buttons for common QR code types
- 🔢 **Character Counter** - Real-time character count with 500-character limit
- 📵 **Offline Support** - Service Worker for offline functionality
- 📱 **PWA** - Installable as a progressive web app on iOS and Android

### Haptic & Visual Feedback
- 👆 **Haptic Feedback** - Vibration patterns for different interactions (requires device support)
- ✅ **Toast Notifications** - User-friendly feedback messages
- 🎬 **Micro-interactions** - Hover states, button press animations, and transitions

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Safari, Firefox, Edge)
- Git (for cloning and deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/qr-generator.git
   cd qr-generator
   ```

2. **Open locally**
   - Using Python 3:
     ```bash
     python3 -m http.server 8000
     ```
   - Using Python 2:
     ```bash
     python -m SimpleHTTPServer 8000
     ```
   - Using Node.js (http-server):
     ```bash
     npx http-server
     ```
   - Or simply open `index.html` directly in your browser

3. **Access the application**
   - Open `http://localhost:8000` in your browser

## 🌐 GitHub Pages Deployment

This project is configured to be hosted on GitHub Pages.

### Setup

1. **Fork or clone the repository**
   ```bash
   git clone https://github.com/devonepao/qr-generator.git
   ```

2. **Go to Settings → Pages**
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`

3. **Wait for deployment**
   - GitHub Pages will build and deploy your site
   - Access it at: `https://yourusername.github.io/qr-generator/`

### Update your site
- Simply push changes to the `main` branch
- GitHub Pages will automatically deploy within seconds

## 📁 Project Structure

```
qr-generator/
├── index.html          # Main HTML file with structure
├── styles.css          # Styling with Apple Design System principles
├── app.js              # Core QR generation and interaction logic
├── sw.js               # Service Worker for offline support
├── README.md           # This file
├── agents.md           # Agent integration and automation guide
├── docs/               # Documentation files
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   ├── DESIGN_SYSTEM.md
│   └── ... (other docs)
└── .gitignore          # Git ignore file
```

## 🛠️ Technology Stack

- **HTML5** - Semantic markup with proper meta tags
- **CSS3** - Advanced features (CSS Grid, Flexbox, Backdrop Filter, CSS Variables)
- **JavaScript (ES6+)** - Object-oriented implementation with debouncing
- **QRCode.js** - Lightweight QR code generation library
- **Service Workers** - For offline support and PWA functionality

## 🎨 Design Highlights

### Typography
- **Font Stack**: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif`
- Carefully chosen font sizes and line heights for readability
- Letter spacing for a premium feel

### Color Palette
- **Light Mode**: Clean white backgrounds with subtle shadows
- **Dark Mode**: Deep blacks with elevated surfaces
- **Primary Color**: Apple Blue (#007AFF) for interactive elements
- Semantic colors for success, error, and secondary actions

### Spacing
- **Generous white space** for a clean, uncluttered appearance
- **Consistent spacing system**: 4px, 8px, 12px, 16px, 20px, 24px, 32px
- Proper padding and margins following Apple's guidelines

### Glass Effect
- **Backdrop Filter**: Blur (20px) + Saturation (180%)
- **Semi-transparent surfaces**: Frosted glass appearance
- **Border styling**: Subtle 1px borders with strategic opacity
- **Shadows**: Layered shadows for depth perception

### Safe Areas
- **Responsive padding** for notches and home indicators
- **iOS safe-area-inset** CSS variables
- Proper landscape mode support
- Works seamlessly on all device sizes

## 🎯 Usage

### Generate QR Code
1. Enter content in the text area or use quick templates
2. Customize settings (size, margin, error correction, colors)
3. View the generated QR code instantly
4. Download, copy, or share

### Customization Options
- **Error Correction**: Low, Medium, Quartile, High (affects data recovery)
- **Size**: 200px - 600px (adjustable with slider)
- **Transparent Background**: Option to download QR codes with transparent backgrounds

### Quick Templates
- 🔗 **URL**: Pre-filled with `https://`
- 📝 **Text**: Plain text content
- 📱 **Phone**: `tel:` format for phone calls
- 📡 **WiFi**: WIFI connection string format

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Safari 14+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)

## ♿ Accessibility

- **WCAG 2.1 Level AA** compliant
- Keyboard navigation support
- Focus indicators on interactive elements
- Semantic HTML structure
- Proper color contrast ratios
- Screen reader friendly

## 🔒 Privacy & Security

- ✅ All processing happens client-side
- ✅ No data is sent to external servers
- ✅ No cookies or tracking
- ✅ No ads or analytics
- ✅ Open source code

## 🎬 Performance

- **Optimized loading**: Minimal dependencies (QRCode.js only)
- **Fast generation**: Real-time QR code generation with debouncing
- **Smooth animations**: GPU-accelerated transforms
- **Small bundle**: <50KB total (including external library)
- **Offline capable**: Full functionality without internet

## 🐛 Known Limitations

- Maximum text length: 500 characters (QR code capability limit)
- QR code copying requires modern browser with Clipboard API support
- Haptic feedback only works on supported devices

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs and issues
- Suggest new features
- Submit pull requests
- Improve documentation

### Development Guidelines
- Follow the existing code style
- Test on multiple devices and browsers
- Maintain Apple Design System principles
- Keep changes focused and well-documented

### Agent Integration
For information about automating QR code generation or integrating with AI agents and automated systems, see [`agents.md`](agents.md).

## 📄 License

This project is open source and available under the MIT License. See `LICENSE` file for details.

## 🙏 Credits

- **QRCode.js** - For the lightweight QR code generation library
- **Apple Design System** - For design principles and guidelines
- **San Francisco Font** - Apple's system font stack

## 📞 Support

If you encounter any issues or have questions:
- Create an issue on GitHub
- Check existing issues for solutions
- Review the code comments for more details

## 🎉 Changelog

### v1.0.0 (Initial Release)
- Initial QR code generator launch
- Full Apple Design System implementation
- Mobile and desktop responsive design
- Offline support with Service Workers
- PWA capabilities

---

**Made with care following Apple Design System principles** 🍎

Built for speed, designed for beauty, open for everyone.
