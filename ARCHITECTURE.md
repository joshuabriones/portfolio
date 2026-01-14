# Portfolio Architecture Visualization

## Component Hierarchy

```
App (page.tsx)
│
├── AnimatePresence
│   ├── SplashScreen
│   │   └── SVG animations
│   └── DustStormTransition (during transitions)
│
├── Motion.div (Progress Bar)
│
├── KeyboardHint
│   └── Lucide Icons
│
├── Navigation (Rune Menu)
│   └── Motion.div[s] (6 nav items with icons)
│
└── Main Container (Horizontal Scroll)
    ├── HomeSection
    │   ├── Motion elements
    │   ├── TypewriterEffect[s]
    │   └── Ember particles
    │
    ├── PathSection
    │   ├── SectionLabel
    │   ├── Timeline with Milestones
    │   └── Motion animated cards
    │
    ├── ForgeSection
    │   ├── SectionLabel
    │   ├── RelicCard[s] (4 items)
    │   └── Mouse tracking 3D effects
    │
    ├── MonumentsSection
    │   ├── SectionLabel
    │   ├── Category tabs
    │   ├── Project Cards[5]
    │   └── ProjectModal (AnimatePresence)
    │       ├── Image
    │       ├── Description
    │       └── Tech stack
    │
    ├── SignalSection
    │   ├── SectionLabel
    │   ├── Form with animated inputs
    │   └── Social media links
    │
    └── Footer
        └── Cycle indicator
```

## Data Flow

```
User Input (Keyboard/Click)
  ↓
startTransitionTo(index)
  ↓
setTransitioning(true) + setActiveIndex(newIndex)
  ↓
DustStormTransition appears
  ↓
handleTransitionCover()
  ↓
Container scrolls to new section
  ↓
Section component mounts with animations
  ↓
useInView triggers animations
```

## Component Communication

```
page.tsx (Parent)
  ├─ passes: enableAnimations → HomeSection
  ├─ passes: onCover callback → DustStormTransition
  ├─ passes: onClose callback → ProjectModal
  └─ manages: activeIndex, transitioning, showSplash
```

## Animation Timing

```
1. Initial Load (0s)
   SplashScreen appears
   ↓
2. Splash Complete (~3s)
   SplashScreen exits
   HomeSection animations begin
   ↓
3. User Navigation
   DustStormTransition covers (1.5s)
   Scroll to new section (auto)
   New section animates in
   ↓
4. Cycle
   Loop back to step 3
```

## Responsive Breakpoints

```
Mobile (< 768px)
  ├─ Vertical layout for some elements
  ├─ Reduced animation complexity
  ├─ No keyboard hints
  └─ Touch-friendly interactions

Tablet (768px - 1024px)
  ├─ Hybrid layout
  ├─ Full animations
  ├─ Simplified nav

Desktop (> 1024px)
  ├─ Full layout
  ├─ All animations
  ├─ Rune navigation visible
  ├─ Keyboard controls active
  └─ Mouse tracking effects enabled
```

## State Management

```
page.tsx Local State:
  ├─ activeIndex: number (0-5)
  ├─ transitioning: boolean
  ├─ showSplash: boolean
  └─ isTransitioningRef: useRef(boolean)

MonumentsSection Local State:
  ├─ activeTab: string ("All", "Web", "Mobile", "Design")
  └─ selectedProject: Project | null

ForgeSection Local State:
  └─ mouseX/mouseY: MotionValue (for 3D effect)
```

## Performance Optimization Opportunities

```
Current:
  ✓ Animations only run on visible sections
  ✓ Modular components reduce bundle size
  ✓ CSS handled by Tailwind (PurgeCSS)

Future Enhancements:
  → Lazy load image sections
  → Dynamic import for modals
  → Service Worker for caching
  → Image optimization
  → Route-based code splitting
```

## Styling Approach

```
Global Colors (Used throughout):
  ├─ Background: #0f0c08 (Dark brown)
  ├─ Primary: #d4b483 (Gold)
  ├─ Secondary: #a67c52 (Bronze)
  ├─ Accent: Orange (from lucide/hover states)
  ├─ Text: #e3d5c6 (Light cream)
  └─ Muted: #8c7b6c (Gray-brown)

Tailwind Utilities:
  ├─ Grid: grid-cols-1, md:grid-cols-2, lg:grid-cols-4
  ├─ Flex: flex-col, md:flex-row
  ├─ Animation: animate-spin-slow, group-hover
  ├─ Effects: blur-3xl, mix-blend-multiply, backdrop-blur-sm
  └─ Transforms: scale-110, translate-y-[-10px]
```

## Event Handlers

```
page.tsx:
  ├─ handleKeyDown (Arrow Up/Down) → startTransitionTo()
  ├─ handleTransitionCover → Scroll & Reset state
  └─ onClick (nav dots) → startTransitionTo()

Component Level:
  ├─ HomeSection: useInView → shouldAnimate
  ├─ ForgeSection: onMouseMove → mouseX/mouseY values
  ├─ MonumentsSection: onClick → setSelectedProject
  └─ ProjectModal: onClick → onClose callback
```

## File Import Dependencies

```
page.tsx imports from:
  ├─ ./components/transitions/SplashScreen
  ├─ ./components/transitions/DustStormTransition
  ├─ ./components/shared/KeyboardHint
  ├─ ./components/sections/HomeSection
  ├─ ./components/sections/PathSection
  ├─ ./components/sections/ForgeSection
  ├─ ./components/sections/MonumentsSection
  └─ ./components/sections/SignalSection

Each section imports from:
  ├─ react / framer-motion / lucide-react
  ├─ ../shared/ (SectionLabel, TypewriterEffect, etc.)
  └─ ../modals/ (ProjectModal for MonumentsSection)
```

## Browser APIs Used

```
Navigation:
  ├─ window.addEventListener('keydown')
  ├─ container.scrollTo()
  └─ window.innerWidth

Viewport:
  ├─ useInView (Framer Motion)
  ├─ getBoundingClientRect()
  └─ useScroll (Framer Motion)

Animations:
  ├─ requestAnimationFrame (Framer Motion)
  ├─ CSS Transforms
  └─ SVG Path animations
```

---

This architecture provides a solid foundation for a modern, animated portfolio with clear separation of concerns and easy maintainability! 🎨
