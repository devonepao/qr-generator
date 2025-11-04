# 🎨 QR Code Generator - Visual UI Guide

## 📱 UI Layout Overview

### Application Structure

```
┌─────────────────────────────────────────────────┐
│  Safe Area Container (respects notch/home)      │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │            HEADER SECTION                 │ │
│  │   "QR Generator"                          │ │
│  │   "Create beautiful QR codes instantly"   │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │    GLASS CARD: INPUT SECTION              │ │
│  │  "Enter Content"             [0/500]      │ │
│  │  ┌─────────────────────────────────────┐  │ │
│  │  │  Text Area with placeholder         │  │ │
│  │  │  "Paste your URL, text, or phone... │  │ │
│  │  └─────────────────────────────────────┘  │ │
│  │                                           │ │
│  │  [🔗 URL] [📝 Text] [📱 Phone] [📡 WiFi] │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │    GLASS CARD: SETTINGS SECTION           │ │
│  │  "Settings"                               │ │
│  │  ┌──────────────┬──────────────┐          │ │
│  │  │ Error        │ Size         │          │ │
│  │  │ Correction   │ [◄────●────►]│          │ │
│  │  │ [Medium ▼]   │ 300px        │          │ │
│  │  │              │              │          │ │
│  │  │ Margin       │ Color Mode   │          │ │
│  │  │ [◄────●────►]│ [Default ▼] │          │ │
│  │  │ 10px         │              │          │ │
│  │  └──────────────┴──────────────┘          │ │
│  │  ┌─────────────────────────────────────┐  │ │
│  │  │ Color Customization (if custom)     │  │ │
│  │  │ [■ Dark] [■ Light]                  │  │ │
│  │  └─────────────────────────────────────┘  │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │    GLASS CARD: QR DISPLAY SECTION         │ │
│  │  "Your QR Code"                           │ │
│  │  ┌─────────────────────────────────────┐  │ │
│  │  │                                     │  │ │
│  │  │        [QR CODE IMAGE]              │  │ │
│  │  │     (or empty state with icon)      │  │ │
│  │  │                                     │  │ │
│  │  └─────────────────────────────────────┘  │ │
│  │  [⬇️ Download] [📋 Copy] [🗑️ Clear]      │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │    GLASS CARD: SHARE SECTION              │ │
│  │  "Share"                                  │ │
│  │  [𝕏 Twitter] [f Facebook] [in LinkedIn]   │ │
│  │  [💬 WhatsApp]                            │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │           FOOTER SECTION                  │ │
│  │  "Made with care • Open Source"           │ │
│  └───────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

## 🎨 Color States

### Glass Card States
```
DEFAULT STATE:
┌─────────────────────────┐
│ Surface: rgba(255,255  │
│          ,255,0.7)     │
│ Border: 1px solid      │
│         rgba(0,0,0,0.1)│
│ Shadow: Medium         │
└─────────────────────────┘

HOVER STATE:
┌─────────────────────────┐
│ Border: rgba(0,0,0,0.3)│
│ Shadow: Large           │
│ Transform: Y -2px       │
└─────────────────────────┘
```

### Button States

#### Primary Button (Download)
```
DEFAULT:
┌────────────────────────┐
│ Gradient #007AFF       │
│ → #0051D5              │
│ Color: White           │
│ Shadow: Blue glow      │
└────────────────────────┘

HOVER:
┌────────────────────────┐
│ Same but shadow +50%   │
│ Transform: Y -1px      │
└────────────────────────┘

ACTIVE:
┌────────────────────────┐
│ Transform: Scale 0.96  │
│ Shadow: Smaller        │
└────────────────────────┘

DISABLED:
┌────────────────────────┐
│ Opacity: 0.5           │
│ Cursor: not-allowed    │
└────────────────────────┘
```

#### Secondary Button (Copy, Clear)
```
DEFAULT:
┌────────────────────────┐
│ Background: rgba(0,0,0)│
│              ,0.05)    │
│ Border: 1px            │
│ Color: Black           │
└────────────────────────┘

HOVER:
┌────────────────────────┐
│ Background: lighter    │
│ Border: #007AFF        │
│ Transform: Y -1px      │
└────────────────────────┘
```

## 📐 Spacing Example

```
Safe Area Padding (env-based)
↓
↓ --spacing-md (16px)
┌─────────────────────────────────────┐
│ ←──────── Main Container ──────────→│ 32px max-width from edge
│                                     │
│  ←─── Card Padding: 24px ───→       │
│  ┌─────────────────────────────────┐ │
│  │ ←─ Section Header Margin ──→    │ │ 16px margin-bottom
│  │ Title              [count]      │ │
│  │ ─────────────────────────────── │ │ 1px divider
│  │                                 │ │
│  │ ←─── Input: 16px padding ───→   │ │
│  │ ┌───────────────────────────┐   │ │
│  │ │ Textarea Input            │   │ │
│  │ └───────────────────────────┘   │ │
│  │ ←─ Margin bottom: 16px ──→      │ │
│  │                                 │ │
│  │ ← Gap: 8px → ← Gap: 8px →       │ │
│  │ [Button] [Button] [Button]      │ │
│  └─────────────────────────────────┘ │
│                                     │ ←── 16px gap between cards
│  ┌─────────────────────────────────┐ │
│  │ Next Card...                    │ │
│  └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

## 🎬 Animation Timeline

### Page Load Sequence
```
Time:  0ms  150ms  300ms  450ms  600ms
       |     |      |      |      |
       ▼     ▼      ▼      ▼      ▼
Header: ■────■
Input:        ■────■
Settings:          ■────■
QR Display:             ■────■
Share:                       ■────■

Each card: fadeInUp animation
Staggered: +100ms delay
Duration:  600ms each
Easing:    Decelerate
```

### Input Focus Animation
```
User Types:
1. Focus state:      150ms border color transition
2. Decoration line:  250ms scale-x expansion
3. Cursor appears:   Immediate
4. QR generates:     300ms debounce then ~100ms generation
5. Card appears:     600ms fadeInUp
```

## 🌐 Responsive Layouts

### Desktop (≥769px)
```
┌─────────────────────────────────────────────┐
│                  HEADER                      │
├─────────────────────────────────────────────┤
│ ┌──────────────────────────────────────┐    │
│ │        INPUT SECTION                  │    │
│ │   (Full width)                        │    │
│ └──────────────────────────────────────┘    │
├─────────────────────────────────────────────┤
│ ┌─────────────────┬────────────────────┐    │
│ │   SETTINGS      │   QR DISPLAY       │    │
│ │   (Multi-column)│   (Preview)        │    │
│ │                 │                    │    │
│ │ Error Correct   │                    │    │
│ │ Size      Margin│  ┌──────────────┐ │    │
│ │ Color Mode      │  │  QR Image    │ │    │
│ │                 │  └──────────────┘ │    │
│ └─────────────────┴────────────────────┘    │
├─────────────────────────────────────────────┤
│ SHARE SECTION (Full width)                  │
├─────────────────────────────────────────────┤
│ FOOTER                                      │
└─────────────────────────────────────────────┘
```

### Tablet (481px - 768px)
```
┌────────────────────────────────────┐
│         HEADER                      │
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │   INPUT SECTION (Full width)   │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │  SETTINGS (Single column)      │ │
│ │  Error Correction              │ │
│ │  Size                          │ │
│ │  Margin                        │ │
│ │  Color Mode                    │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │  QR DISPLAY (Full width)       │ │
│ │  ┌──────────────────────────┐  │ │
│ │  │     QR Preview           │  │ │
│ │  └──────────────────────────┘  │ │
│ │  [Download] [Copy] [Clear]     │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ SHARE                              │
├────────────────────────────────────┤
│ FOOTER                             │
└────────────────────────────────────┘
```

### Mobile (≤480px)
```
┌──────────────────────┐
│    HEADER            │
├──────────────────────┤
│ INPUT SECTION        │
│ ┌──────────────────┐ │
│ │  Textarea        │ │
│ └──────────────────┘ │
│ [🔗] [📝]           │
│ [📱] [📡]           │
├──────────────────────┤
│ SETTINGS             │
│ ┌──────────────────┐ │
│ │ Error: [Med ▼]  │ │
│ │ Size: [●────]   │ │
│ │ Margin: [●──]   │ │
│ │ Color: [Def ▼]  │ │
│ └──────────────────┘ │
├──────────────────────┤
│ QR DISPLAY           │
│ ┌──────────────────┐ │
│ │   QR Image       │ │
│ └──────────────────┘ │
│ [Download]           │
│ [Copy]               │
│ [Clear]              │
├──────────────────────┤
│ SHARE                │
│ [𝕏] [f] [in] [💬]    │
├──────────────────────┤
│ FOOTER               │
└──────────────────────┘
```

## 🎨 Color Usage Throughout

### Text Hierarchy
```
Title (32px)
└─ --color-text (#000000)
   └─ Background: Linear gradient to secondary

Section Headers (19px)
└─ --color-text (#000000)

Body Text (17px)
└─ --color-text (#000000)

Secondary Text (15px)
└─ --color-text-secondary (#666666)

Tertiary Text (13px)
└─ --color-text-tertiary (#999999)
```

### Interactive Color Feedback
```
Button Interactions:
Hover    → Border changes to --color-primary
Focus    → Box-shadow with --color-primary
Active   → Dark overlay (20% opacity)
Disabled → Opacity reduced to 50%

Input Interactions:
Focus    → Border-color to --color-primary
          → Box-shadow with --color-primary at 10%
          → Background tint of --color-primary
```

## 📊 Component Dimensions

### Buttons
```
Height:          44px (touch-friendly)
Padding:         12px vertical, 20px horizontal
Min Touch Width: 44px
Min Touch Height: 44px
Gap Between:     8px minimum
```

### Inputs
```
Height:          120px minimum (textarea)
Padding:         16px
Border Radius:   12px
Focus Outline:   3px offset
Line Height:     1.6
```

### Range Sliders
```
Track Height:    4px
Thumb Size:      24px
Hover Scale:     1.1 (to 26.4px)
Touch Area:      44x44px minimum
```

### Cards
```
Padding:         24px (desktop) / 16px (mobile)
Border Radius:   16px
Border Width:    1px
Gap Between:     24px (desktop) / 16px (mobile)
Min Width:       100%
Max Width:       800px
```

## 🌟 Safe Area Implementation

### iPhone Notch Compensation
```
┌──────────────────────────────────┐
│ ┌────────────────────────────────┐│  ↑
│ │ Safe Area (notch height)       ││  safe-area-inset-top
│ ├────────────────────────────────┤│
│ │ Content Area                   ││
│ │                                ││
│ │                                ││
│ ├────────────────────────────────┤│
│ │ Safe Area (home indicator)     ││  ↓
│ └────────────────────────────────┘│  safe-area-inset-bottom
└──────────────────────────────────┘
```

### Landscape Mode
```
┌─────────────────────────────────────────┐
│ ←─────────────────────────────────────→ │
│ Safe Area  Content Area  Safe Area      │
│ (left)     (middle 70%)  (right)        │
└─────────────────────────────────────────┘
   ↑                                ↑
safe-area-inset-left    safe-area-inset-right
```

## 🎬 Hover State Animations

### Glass Card Hover
```
Timeline:
0ms:        Default state (opacity 0.7)
150ms:      Border: #666666, Shadow: large
250ms:      Transform: Y -2px (peak)
Rest:       Smooth ease back on mouse out
```

### Button Hover
```
Primary Button:
0ms:        Base gradient
75ms:       Shadow expand (50% larger)
150ms:      Transform Y -1px
Mouse out:  Instant reset with 150ms animation
```

## 📱 Safe Area in Landscape

### Small Screen Landscape
```
Height < 600px

┌─────────────────────────────────┐
│ [HEADER - COMPACT]              │
├─────────────────────────────────┤
│ ┌──────────────┬──────────────┐ │
│ │   INPUT      │   QR DISPLAY │ │
│ │              │              │ │
│ │              │              │ │
│ └──────────────┴──────────────┘ │
│ [Buttons compressed]            │
└─────────────────────────────────┘
```

---

**This visual guide shows the exact structure and styling of every UI element in the application.**

For more details, see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) and [ARCHITECTURE.md](ARCHITECTURE.md).
