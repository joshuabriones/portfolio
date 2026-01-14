# Portfolio Project Structure

This portfolio website has been organized into a clean, modular file structure. All critical code remains unchanged—only reorganized for maintainability.

## Folder Structure

```
app/
├── components/
│   ├── shared/                      # Reusable UI components
│   │   ├── SectionLabel.tsx         # Section header labels
│   │   ├── Ember.tsx                # Animated ember particles
│   │   ├── TypewriterEffect.tsx     # Typewriter animation
│   │   └── KeyboardHint.tsx         # Navigation keyboard hints
│   │
│   ├── sections/                    # Major page sections
│   │   ├── HomeSection.tsx          # Origin/Hero section
│   │   ├── PathSection.tsx          # The Path/Journey section
│   │   ├── ForgeSection.tsx         # Hall of Relics/Skills section
│   │   ├── MonumentsSection.tsx     # Projects showcase section
│   │   └── SignalSection.tsx        # Contact/Connect section
│   │
│   ├── transitions/                 # Page transition effects
│   │   ├── SplashScreen.tsx         # Initial loading animation
│   │   └── DustStormTransition.tsx  # Dust storm page transitions
│   │
│   └── modals/                      # Modal components
│       └── ProjectModal.tsx         # Project detail modal
│
├── lib/                             # Utility functions (for future use)
├── page.tsx                         # Main app component
├── layout.tsx                       # Next.js app layout
├── globals.css                      # Global styles
└── favicon.ico                      # Favicon

```

## Component Organization

### Shared Components (`/components/shared/`)
- **SectionLabel**: Reusable section header with decorative lines
- **Ember**: Particle animation for ambient effects
- **TypewriterEffect**: Text reveal animation for hero text
- **KeyboardHint**: Keyboard navigation indicator

### Sections (`/components/sections/`)
Each section is a full-screen page view:
- **HomeSection**: Hero section with splash animation
- **PathSection**: Career journey/timeline
- **ForgeSection**: Skills and tech artifacts
- **MonumentsSection**: Project showcase with filtering
- **SignalSection**: Contact form with abstract design

### Transitions (`/components/transitions/`)
- **SplashScreen**: Initial load animation
- **DustStormTransition**: Smooth section transition effect

### Modals (`/components/modals/`)
- **ProjectModal**: Detailed project information display

## Key Features

✓ **No Critical Code Changed** - All animations and functionality preserved  
✓ **Type-Safe** - Full TypeScript support  
✓ **Modular** - Easy to update individual components  
✓ **Scalable** - Simple to add new sections or features  
✓ **Maintainable** - Clear separation of concerns  

## Navigation

- **Keyboard**: Arrow Up/Down to navigate
- **Rune Navigation**: Click dots on the right side
- **Progress Bar**: Visual indicator at the top
- **Responsive**: Mobile-friendly on all devices

## Dependencies

- **framer-motion**: Animations and transitions
- **lucide-react**: Icon components
- **next.js**: React framework
- **tailwindcss**: Utility-first CSS

## Development

All components are client-side components (`'use client'`). The main app logic is in `page.tsx` which orchestrates the entire application.

To modify any section:
1. Locate the corresponding file in `/components/sections/`
2. Make your changes
3. The modular structure ensures no breaking changes to other components

---

**Project created with attention to architectural best practices while preserving all original creative and interactive elements.**
