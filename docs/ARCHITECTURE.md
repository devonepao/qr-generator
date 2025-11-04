# QR Code Generator - Architecture & Design Documentation

## 📐 Project Architecture

### Overview

The QR Code Generator is a client-side single-page application (SPA) built with vanilla HTML, CSS, and JavaScript. It follows modern web development best practices with a focus on performance, accessibility, and Apple Design System principles.

```
┌─────────────────────────────────────────────┐
│            Browser Environment              │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │         User Interface              │   │
│  │  (HTML Structure + CSS Styling)     │   │
│  └─────────────────────────────────────┘   │
│           ▲              ▲                  │
│           │              │                  │
│  ┌────────┴──────┬───────┴────────┐        │
│  │                                │        │
│  ▼                                ▼        │
│  QRGenerator Class          Service Worker │
│  (app.js)                   (sw.js)        │
│  • Event Handling           • Caching      │
│  • QR Generation            • Offline      │
│  • State Management         • PWA Features │
│  • User Feedback                          │
│                                             │
│  └─────────────────────────────────────┘   │
│           ▲              ▲                  │
│           │              │                  │
│  ┌────────┴──────┬───────┴────────┐        │
│  │                                │        │
│  ▼                                ▼        │
│  QRCode.js Library         Web APIs        │
│  (External CDN)            • Clipboard    │
│  • QR Generation           • Vibration    │
│  • Canvas Rendering        • Blob API     │
│                                             │
└─────────────────────────────────────────────┘
```

## 🏗️ File Structure

```
qr-generator/
│
├── index.html              # Semantic HTML structure
│   ├── Header section      # Title and subtitle
│   ├── Input section       # QR content input
│   ├── Settings section    # Customization options
│   ├── Display section     # QR code preview
│   ├── Share section       # Social sharing
│   └── Footer              # Credits
│
├── styles.css              # Apple Design System styling
│   ├── CSS Variables       # Colors, spacing, typography
│   ├── Base Styles         # Global styles
│   ├── Layout Components   # Grid, flexbox layouts
│   ├── Glass Cards         # Glassmorphism effect
│   ├── Buttons             # Interactive elements
│   ├── Responsive Design   # Mobile/tablet/desktop
│   └── Animations          # Transitions and keyframes
│
├── app.js                  # Main application logic
│   ├── QRGenerator Class   # Core functionality
│   ├── Event Listeners     # User interaction handling
│   ├── QR Generation       # QRCode.js integration
│   ├── State Management    # Application state
│   └── Haptic Feedback     # User feedback
│
├── sw.js                   # Service Worker
│   ├── Cache Management    # Static asset caching
│   ├── Network Strategy    # Cache-first approach
│   └── Offline Support     # Fallback handling
│
├── manifest.json           # PWA manifest
│   ├── App Metadata        # Name, description
│   ├── Icons               # Various sizes and purposes
│   ├── Display Mode        # Standalone app
│   └── App Shortcuts       # Quick actions
│
├── _config.yml             # Jekyll/GitHub Pages config
├── .nojekyll               # Skip Jekyll processing
├── .gitignore              # Git ignore patterns
├── LICENSE                 # MIT License
├── README.md               # User documentation
├── DEPLOYMENT.md           # Deployment guide
└── ARCHITECTURE.md         # This file

```

## 🎨 Design System Implementation

### 1. Typography System

**Font Stack**
```css
--font-stack: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 
              'Segoe UI', Roboto, sans-serif;
```

**Size Scale** (Based on Apple's HIG)
- Micro: 13px (captions, hints)
- Small: 15px (secondary text)
- Base: 17px (body text)
- Large: 19px (section headers)
- XL: 28px (page titles)
- Title: 32px (main heading)

**Line Height**
- Tight: 1.2 (headlines)
- Normal: 1.4 (body)
- Relaxed: 1.6 (read-heavy content)

### 2. Color Palette

**Light Mode**
- Background: #FFFFFF
- Surface: rgba(255, 255, 255, 0.7)
- Text: #000000
- Text Secondary: #666666
- Primary: #007AFF (Apple Blue)

**Dark Mode**
- Background: #000000
- Surface: rgba(255, 255, 255, 0.1)
- Text: #FFFFFF
- Text Secondary: #999999
- Primary: #007AFF (unchanged)

### 3. Spacing System

Based on 4px unit (iOS standard):
- 4px - micro spacing
- 8px - XS
- 12px - small
- 16px - medium (base)
- 20px - large
- 24px - XL
- 32px - 2XL

### 4. Glassmorphism Effect

**Components**
```css
.glass-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid rgba(0, 0, 0, 0.1);
}
```

**Key Properties**
- Blur: 20px (medium frosted effect)
- Saturation: 180% (slightly vibrant)
- Border: Semi-transparent 1px
- Shadow: Subtle depth
- Hover: Elevated with border color change

### 5. Animation System

**Easing Functions**
- Standard: `cubic-bezier(0.4, 0, 0.2, 1)` (default)
- Decelerate: `cubic-bezier(0, 0, 0.2, 1)` (ease-in)
- Accelerate: `cubic-bezier(0.4, 0, 1, 1)` (ease-out)

**Duration Scale**
- Fast: 150ms (micro-interactions)
- Normal: 250ms (standard transitions)
- Slow: 350ms (elaborate animations)

**Common Animations**
- `fadeIn`: Opacity + presence
- `fadeInUp`: Entrance from bottom
- `fadeInDown`: Entrance from top
- `zoomIn`: Scale + opacity
- `float`: Subtle vertical movement

### 6. Safe Area Support

**CSS Variables** (iOS-specific)
```css
--safe-area-inset-top: env(safe-area-inset-top, 0);
--safe-area-inset-bottom: env(safe-area-inset-bottom, 0);
--safe-area-inset-left: env(safe-area-inset-left, 0);
--safe-area-inset-right: env(safe-area-inset-right, 0);
```

**Applied to**
- Notch area (top padding)
- Home indicator (bottom padding)
- Portrait mode (left/right padding)
- Landscape mode (proper adjustment)

## 💻 JavaScript Architecture

### QRGenerator Class

**Responsibilities**
1. DOM Management - Element selection and updates
2. Event Handling - User interactions
3. State Management - Application state tracking
4. QR Generation - Integration with QRCode.js
5. User Feedback - Toasts, haptic feedback

**Key Methods**

```javascript
init()                  // Initialize app
attachEventListeners()  // Attach all event handlers
updateQRCode()         // Generate QR code
handleInput()          // Input processing with debounce
downloadQRCode()       // Export as PNG
copyQRCode()          // Copy to clipboard
clearForm()           // Reset form
handleQuickButton()   // Template buttons
handleShareButton()   // Social sharing
showToast()          // Notification display
addHapticFeedback()  // Vibration feedback
```

**Debouncing Pattern**
```javascript
handleInput() {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
        this.updateQRCode();
    }, 300); // 300ms delay for performance
}
```

## 🌐 Responsive Design Strategy

### Breakpoints

**Desktop** (768px+)
- Full layout with 3-column settings grid
- Wide QR preview area
- All features visible

**Tablet** (481px - 768px)
- Single-column settings
- Full-width inputs
- Adjusted spacing

**Mobile** (≤480px)
- Compact layout
- 2-column quick buttons
- Stacked action buttons
- Reduced padding

### Safe Area Adjustments

**Landscape Mode** (≤600px height)
- Reduced header size
- Smaller QR preview
- Compact padding

**Notch Support**
- Uses `viewport-fit=cover` meta tag
- Applies safe-area padding
- Maintains readability

## 🔄 Service Worker Pattern

**Strategy: Cache-First**

1. **Installation** - Cache essential assets
2. **Fetch Event** - Check cache first, fallback to network
3. **Network Fallback** - Fetch from network if cache miss
4. **Error Handling** - Return cached version or offline message

**Benefits**
- Works offline
- Faster loading times
- Reduced server load
- Better user experience

## ♿ Accessibility Features

### Semantic HTML
- Proper heading hierarchy
- Form labels for inputs
- Button elements for actions
- ARIA attributes where needed

### Keyboard Navigation
- Tab order follows visual flow
- Focus visible on all interactive elements
- Accessible forms with proper labeling
- No keyboard traps

### Color & Contrast
- WCAG AA compliant contrast ratios
- No color-only information
- Focus indicators visible
- Text remains readable in all modes

### Screen Readers
- Semantic elements for context
- Descriptive button labels
- Form instructions
- Skip links available

## 🎬 Performance Optimization

### Loading Performance
- Minimal dependencies (only QRCode.js)
- External library from CDN
- Inline SVG icons (no image files)
- CSS variables for theming (no duplication)

### Runtime Performance
- Debounced input handling (300ms)
- Efficient DOM manipulation
- CSS animations (GPU-accelerated)
- Lazy loading of PWA manifest

### Bundle Size
- HTML: ~20KB
- CSS: ~30KB
- JS: ~10KB
- Total: ~60KB (without external library)

## 🔐 Security Considerations

### Client-Side Processing
- All QR generation happens in browser
- No server communication for QR data
- No tracking or analytics (unless added)
- No cookies set by default

### HTTPS by Default
- GitHub Pages provides HTTPS
- Service Worker requires HTTPS
- Secure by default

### Content Security
- No external scripts except QRCode.js
- Inline styles and scripts
- No dangerous APIs used
- Safe DOM manipulation

## 📱 PWA Implementation

### Manifest Features
```json
{
    "name": "QR Code Generator",
    "display": "standalone",
    "scope": "/qr-generator/",
    "icons": [/* Various sizes */],
    "shortcuts": [/* Quick actions */]
}
```

### Installation
- iOS: Share → Add to Home Screen
- Android: Menu → Install App
- Desktop: Browser menu → Install

### Capabilities
- Works offline
- App-like interface
- Native feel
- Fast loading

## 🚀 Deployment Architecture

### GitHub Pages Setup
1. Repository on GitHub
2. Branch: `main`
3. Folder: `/` (root)
4. HTTPS automatic

### CI/CD
- GitHub Actions (automatic)
- No build step needed
- Deploy on every push
- Instant availability

## 📊 Data Flow Diagram

```
User Input
    ↓
Input Event
    ↓
Validation & Debounce
    ↓
Generate QR Code
    ↓
Update Canvas
    ↓
Enable Action Buttons
    ↓
Display QR Preview
    ↓
User Action (Download/Copy/Share)
    ↓
Process Action
    ↓
Show Feedback
    ↓
(Haptic + Toast)
```

## 🔄 State Management

**Application State**
```javascript
{
    qrText: string,           // Current QR content
    errorCorrection: string,  // Error correction level
    size: number,             // QR code dimensions
    margin: number,           // White space around QR
    colorMode: string,        // Color scheme
    darkColor: string,        // Custom dark color
    lightColor: string,       // Custom light color
    qrInstance: QRCode,       // QRCode.js instance
    debounceTimer: number     // Input debounce timer
}
```

## 🎯 Future Enhancements

### Possible Features
- History/favorites
- Batch QR generation
- Custom branding/logo in QR code
- Different output formats (SVG, PDF)
- Advanced analytics
- Internationalization (i18n)
- Theme customization
- Social media integration

### Performance Improvements
- Code splitting
- Dynamic imports
- Compression
- Image optimization

### Accessibility
- Multiple language support
- Voice control
- Better screen reader support
- Customizable contrast levels

---

## 📚 References

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Web Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
- [Service Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Progressive Web Apps](https://web.dev/progressive-web-apps/)
- [CSS Best Practices](https://developer.mozilla.org/en-US/docs/Web/CSS)

---

**Version**: 1.0.0  
**Last Updated**: November 2025  
**Maintainers**: QR Generator Contributors
