# Developer Quick Reference

## Project Structure Summary

### Before Reorganization
- **1 file**: Single `page.tsx` with 1,200+ lines of code
- Difficult to maintain and update
- Hard to locate specific components

### After Reorganization
- **14 separate files** organized by purpose
- Easy to find and modify components
- Clean separation of concerns
- **All code unchanged** - only reorganized

## File Organization Map

```
page.tsx (Main entry point)
  ├── Imports from: /components/transitions/
  ├── Imports from: /components/shared/
  └── Imports from: /components/sections/

/components/
  ├── shared/
  │   ├── SectionLabel.tsx (Line ~10 of old code)
  │   ├── Ember.tsx (Line ~24 of old code)
  │   ├── TypewriterEffect.tsx (Line ~32 of old code)
  │   └── KeyboardHint.tsx (Line ~61 of old code)
  │
  ├── sections/
  │   ├── HomeSection.tsx (Lines ~98-160 of old code)
  │   ├── PathSection.tsx (Lines ~162-242 of old code)
  │   ├── ForgeSection.tsx (Lines ~244-410 of old code)
  │   ├── MonumentsSection.tsx (Lines ~412-598 of old code)
  │   └── SignalSection.tsx (Lines ~600-750 of old code)
  │
  ├── transitions/
  │   ├── SplashScreen.tsx (Lines ~76-120 of old code)
  │   └── DustStormTransition.tsx (Lines ~122-160 of old code)
  │
  └── modals/
      └── ProjectModal.tsx (Lines ~296-350 of old code)
```

## Quick Edits Guide

### To Update the Hero Section
→ Edit: `app/components/sections/HomeSection.tsx`

### To Add/Remove Skills
→ Edit: `app/components/sections/ForgeSection.tsx`
→ Modify the `artifacts` array

### To Add/Remove Projects
→ Edit: `app/components/sections/MonumentsSection.tsx`
→ Modify the `projects` array

### To Update Contact Form
→ Edit: `app/components/sections/SignalSection.tsx`

### To Change Colors/Styling
→ Check individual component files (all use Tailwind CSS)
→ Color scheme is consistently used throughout

## Component Dependencies

```
page.tsx
  ├─ SplashScreen → (framer-motion)
  ├─ DustStormTransition → (framer-motion)
  ├─ KeyboardHint → (lucide-react, framer-motion)
  │
  ├─ HomeSection
  │   └─ TypewriterEffect
  │
  ├─ PathSection
  │   ├─ SectionLabel
  │   └─ lucide-react icons
  │
  ├─ ForgeSection
  │   ├─ SectionLabel
  │   └─ RelicCard (internal component)
  │
  ├─ MonumentsSection
  │   ├─ SectionLabel
  │   └─ ProjectModal
  │
  └─ SignalSection
      └─ SectionLabel
```

## Adding New Features

### Example: Add a new section

1. Create file: `app/components/sections/NewSection.tsx`
2. Create component with proper TypeScript types
3. Import in `page.tsx`: `import { NewSection } from './components/sections/NewSection';`
4. Add to `navItems` array with icon and label
5. Add `<NewSection />` to the main container

### Example: Reuse a shared component

```tsx
import { SectionLabel, TypewriterEffect } from '../shared/index';

// Use in your component
<SectionLabel text="Your Section Title" />
<TypewriterEffect text="Your text here" delay={0} start={true} />
```

## Build & Deploy

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Component not found | Check import path matches file name |
| TypeScript errors | Verify interface types match component props |
| Styling not applied | Ensure Tailwind CSS classes are spelled correctly |
| Animation lag | Check Framer Motion configuration in respective component |

## Maintenance Tips

1. **Before editing**: Identify which component file contains the code
2. **Component isolation**: Changes to one component won't affect others
3. **Testing**: Each section can be tested independently
4. **Version control**: Easier to track changes with separate files
5. **Collaboration**: Team members can work on different components simultaneously

---

**Need to add more sections? Follow the pattern in existing section components!**
