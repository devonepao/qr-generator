# QR Code Generator - Design System Reference

## 🎨 Apple Design System Implementation

### Color Palette

#### Light Mode
```
Background:        #FFFFFF (White)
Surface:           rgba(255, 255, 255, 0.7)
Text Primary:      #000000 (Black)
Text Secondary:    #666666 (Gray)
Text Tertiary:     #999999 (Light Gray)
Primary Action:    #007AFF (Apple Blue)
Secondary Action:  #34C759 (Apple Green)
Border:            rgba(0, 0, 0, 0.1)
Divider:           rgba(0, 0, 0, 0.06)
Shadow:            rgba(0, 0, 0, 0.08)
```

#### Dark Mode
```
Background:        #000000 (Black)
Surface:           rgba(255, 255, 255, 0.1)
Text Primary:      #FFFFFF (White)
Text Secondary:    #999999 (Gray)
Text Tertiary:     #666666 (Dark Gray)
Primary Action:    #007AFF (Apple Blue - unchanged)
Secondary Action:  #34C759 (Apple Green - unchanged)
Border:            rgba(255, 255, 255, 0.1)
Divider:           rgba(255, 255, 255, 0.06)
Shadow:            rgba(0, 0, 0, 0.3)
```

### Typography

#### Font Stack
```css
-apple-system,           /* macOS, iOS, iPadOS */
BlinkMacSystemFont,      /* Older Safari */
'SF Pro Display',        /* Explicit Apple font */
'Segoe UI',              /* Windows fallback */
Roboto,                  /* Android fallback */
sans-serif               /* Generic fallback */
```

#### Size Scale
```
Micro:    13px  (captions, help text)
Small:    15px  (secondary text)
Base:     17px  (body text, default)
Large:    19px  (section headers)
XL:       28px  (larger headers)
Title:    32px  (main heading)
```

#### Line Heights
```
Tight:    1.2   (headlines, titles)
Normal:   1.4   (body text)
Relaxed:  1.6   (read-heavy content)
```

### Spacing System (4px Grid)

```
4px   - --spacing-micro   (micro adjustments)
8px   - --spacing-xs      (extra small)
12px  - --spacing-sm      (small)
16px  - --spacing-md      (medium - base)
20px  - --spacing-lg      (large)
24px  - --spacing-xl      (extra large)
32px  - --spacing-2xl     (double extra large)
```

### Border Radius

```
8px   - --radius-sm       (small buttons, inputs)
12px  - --radius-md       (cards, modals)
16px  - --radius-lg       (large cards, sections)
20px  - --radius-xl       (extra large elements)
```

### Shadows

```
Small:   0 1px 2px rgba(0, 0, 0, 0.08)
Medium:  0 4px 12px rgba(0, 0, 0, 0.08)
Large:   0 12px 28px rgba(0, 0, 0, 0.12)
```

### Glassmorphism Properties

```
backdrop-filter: blur(20px) saturate(180%)
Border:         1px solid rgba(0, 0, 0, 0.1)
Background:     rgba(255, 255, 255, 0.7)
Shadow:         Medium shadow for depth
```

## 🎬 Animation System

### Easing Functions

```
Standard:    cubic-bezier(0.4, 0, 0.2, 1)    // Default smooth
Decelerate:  cubic-bezier(0, 0, 0.2, 1)      // Ease-in effect
Accelerate:  cubic-bezier(0.4, 0, 1, 1)      // Ease-out effect
```

### Duration Scale

```
Fast:     150ms    (micro-interactions, hovers)
Normal:   250ms    (standard transitions)
Slow:     350ms    (elaborate animations)
```

### Animation Types

#### Entrance Animations
```
fadeIn:      Opacity 0 → 1
fadeInUp:    Translate Y 12px → 0, Opacity 0 → 1
fadeInDown:  Translate Y -12px → 0, Opacity 0 → 1
zoomIn:      Scale 0.95 → 1, Opacity 0 → 1
```

#### Interactive Animations
```
Hover:      Border color change, shadow increase, Y -2px
Click:      Scale 0.96
Disabled:   Opacity 0.5
Focus:      Border color primary, box-shadow highlight
```

#### Micro-animations
```
float:      Y -8px oscillation (3s loop)
Slide:      X translation on entry
Bounce:     Spring-like effect
Pulse:      Opacity pulsing
```

## 🔲 Component Specifications

### Glass Card
```
Background:     rgba(255, 255, 255, 0.7)
Backdrop Filter: blur(20px) saturate(180%)
Border:         1px solid rgba(0, 0, 0, 0.1)
Border Radius:  16px
Padding:        24px
Shadow:         Medium
Transition:     All properties (250ms)
Hover State:    Border darker, shadow larger, Y -2px
```

### Primary Button
```
Padding:        12px 20px
Background:     Linear gradient #007AFF → #0051D5
Color:          White
Border:         None
Border Radius:  12px
Font Weight:    500
Shadow:         0 4px 12px rgba(0, 122, 255, 0.3)
Hover:          Shadow increase, Y -1px
Active:         Scale 0.96
Disabled:       Opacity 0.5
```

### Secondary Button
```
Padding:        12px 20px
Background:     rgba(0, 0, 0, 0.05)
Color:          Black
Border:         1px solid rgba(0, 0, 0, 0.1)
Border Radius:  12px
Font Weight:    500
Hover:          Background lighter, border primary blue
Active:         Scale 0.95
```

### Input Fields
```
Padding:        16px
Border:         1px solid rgba(0, 0, 0, 0.1)
Border Radius:  12px
Background:     rgba(0, 0, 0, 0.05)
Font:           System font stack
Font Size:      17px

Focus State:
  Border Color: #007AFF
  Box Shadow:   0 0 0 3px rgba(0, 122, 255, 0.1)
  Background:   rgba(0, 122, 255, 0.02)
```

### Range Slider
```
Track Height:   4px
Track Color:    rgba(0, 0, 0, 0.05)
Thumb Size:     24px
Thumb Color:    #007AFF
Thumb Shadow:   0 2px 6px rgba(0, 122, 255, 0.3)

Thumb Hover:
  Scale:        1.1
  Shadow:       0 4px 12px rgba(0, 122, 255, 0.4)
```

## 📱 Responsive Breakpoints

### Mobile First Approach
```
Base:           ≤480px      (Mobile phones)
Tablet:         481-768px   (Tablets)
Desktop:        ≥769px      (Large screens)

Special Cases:
Landscape:      ≤600px height
High DPI:       ≥192dpi     (Retina displays)
Reduced Motion: prefers-reduced-motion
```

### Safe Area Variables
```
--safe-area-inset-top:      env(safe-area-inset-top, 0)
--safe-area-inset-bottom:   env(safe-area-inset-bottom, 0)
--safe-area-inset-left:     env(safe-area-inset-left, 0)
--safe-area-inset-right:    env(safe-area-inset-right, 0)
```

## ♿ Accessibility Standards

### WCAG 2.1 Level AA Compliance

#### Color Contrast
```
Normal Text:       4.5:1 (black on white)
Large Text (18+):  3:1
UI Components:     3:1
Focus Indicator:   3:1
```

#### Touch Targets
```
Minimum Size:      44x44px (iOS standard)
Spacing:           8px minimum between targets
```

#### Focus Indicators
```
Style:             2px solid #007AFF
Outline Offset:    2px
Visible:           Always visible
Consistency:       Uniform across app
```

## 🎯 Grid Systems

### CSS Grid Layouts
```
Settings Grid:     repeat(auto-fit, minmax(200px, 1fr))
Action Buttons:    1fr 1fr 1fr (3 equal columns)
Quick Buttons:     repeat(auto-fit, minmax(100px, 1fr))
Share Buttons:     flex with wrap

Mobile Override:
Settings:          1 column
Actions:           1 column
Quick:             2 columns
Share:             2 column grid
```

### Flexbox Patterns
```
Main Container:    flex-direction: column (vertical stack)
Header:            flex with centering
Section Header:    space-between for title and count
Button Group:      flex with gap and wrap
```

## 🎨 Visual Hierarchy

### Emphasis Levels
```
Level 1:  32px title
Level 2:  19px section header
Level 3:  17px body text
Level 4:  15px secondary
Level 5:  13px tertiary/caption
```

### Weight Hierarchy
```
700:  Headlines, titles
600:  Section headers, labels
500:  Buttons, important text
400:  Body text, standard
```

### Color Hierarchy
```
Primary:     #007AFF (actions, focus)
Secondary:   #34C759 (success, alternative)
Black:       #000000 (primary text)
Gray:        #666666 (secondary text)
Light Gray:  #999999 (tertiary text)
```

## 📊 Z-Index Stacking

```
Toast:           1000  (top notifications)
Dropdown:        900   (menus, overlays)
Sticky:          100   (sticky headers)
Default:         1     (normal flow)
Background:      0     (base layer)
```

## 🔄 State Styles

### Interactive Elements
```
Default:   Normal appearance
Hover:     Highlight, shadow increase
Active:    Scale reduction, deeper shadow
Disabled:  Reduced opacity, no interaction
Focus:     Border/outline highlight
Error:     Red border, error color text
Success:   Green accent, confirmation
```

## 🎪 Animation Combinations

### Card Entrance
```
Duration:  600ms
Easing:    Decelerate
Animation: fadeInUp
Delay:     Staggered per card (100ms increments)
```

### Button Press
```
Duration:  150ms
Animation: Scale 0.96
Easing:    Accelerate
Followed:  Haptic feedback
```

### Input Focus
```
Duration:  250ms
Animation: Border color change, box-shadow
Easing:    Standard
Plus:      Bottom line grow animation
```

---

## 💻 CSS Custom Properties Reference

```css
/* All values used in the design system */
--font-stack: /* Font definition */
--color-primary: /* Main action color */
--color-background: /* Base background */
--color-surface: /* Card backgrounds */
--color-text: /* Primary text */
--color-border: /* Borders */
--spacing-md: /* Base spacing unit */
--radius-lg: /* Border radius */
--shadow-md: /* Standard shadow */
--duration-normal: /* Default animation */
--easing-standard: /* Default easing */
```

---

**This design system ensures consistency, accessibility, and beauty across the entire application.**

All colors, spacing, typography, and animation values follow Apple's Human Interface Guidelines and modern web standards.
