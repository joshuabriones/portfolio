# 🚀 Quick Start Guide

## Getting Started

### 1. Run the Project
```bash
npm run dev
```
Visit `http://localhost:3000`

### 2. Test Everything Works
- [ ] Splash screen animates
- [ ] Can navigate with arrow keys
- [ ] All 5 sections load
- [ ] Rune menu (right side) is clickable
- [ ] Project modal opens
- [ ] Dust transition appears
- [ ] No console errors

## 📂 Finding What You Need

### "I need to change the hero section"
→ Edit: `app/components/sections/HomeSection.tsx`

### "I need to add/remove projects"
→ Edit: `app/components/sections/MonumentsSection.tsx` (modify `projects` array)

### "I need to add/remove skills"
→ Edit: `app/components/sections/ForgeSection.tsx` (modify `artifacts` array)

### "I need to change colors"
→ Search for hex colors in individual component files
→ They're all listed in [BEFORE_AFTER.md](BEFORE_AFTER.md#color-scheme)

### "I need to change fonts/styles"
→ Each component uses Tailwind classes
→ Edit the `className` attributes

### "I need to change the contact form"
→ Edit: `app/components/sections/SignalSection.tsx`

### "I need to add a new section"
→ Create new file: `app/components/sections/NewSection.tsx`
→ Follow the pattern of existing sections
→ Import in `page.tsx`
→ Add to `navItems` array with icon and label

## 🎯 File Organization Cheat Sheet

```
Need to modify...          Go to...
─────────────────────────────────────────────────
Hero/Welcome section       sections/HomeSection.tsx
Career journey/timeline    sections/PathSection.tsx
Skills/artifacts          sections/ForgeSection.tsx
Projects showcase         sections/MonumentsSection.tsx
Contact form              sections/SignalSection.tsx
Project modal             modals/ProjectModal.tsx
Splash screen             transitions/SplashScreen.tsx
Section transition        transitions/DustStormTransition.tsx
Labels/text blocks        shared/SectionLabel.tsx
Keyboard navigation       shared/KeyboardHint.tsx
Animations                Each component (search for 'motion')
```

## 🛠️ Common Tasks

### Add a New Project
```typescript
// In app/components/sections/MonumentsSection.tsx

const projects: Project[] = [
  // ... existing projects
  {
    id: 6,
    title: "Your Project",
    category: "Web",
    image: "https://your-image-url.com",
    desc: "Brief description",
    tech: ["React", "TypeScript"],
    details: "Detailed description"
  }
];
```

### Change a Skill/Artifact
```typescript
// In app/components/sections/ForgeSection.tsx

const artifacts = [
  // ... 
  { 
    name: "Your Name", 
    icon: YourIcon, 
    desc: "Your description", 
    skills: ["Skill1", "Skill2"],
    image: "your-image-url"
  }
  // ...
];
```

### Modify Colors
All colors are Tailwind classes. Example:
```typescript
// Before
className="text-orange-500"

// Change to
className="text-blue-500"
```

### Change Typography
```typescript
// Before
className="text-6xl font-bold"

// Change to
className="text-4xl font-light"
```

## 📖 Reading Documentation

**Start with this order:**

1. **`STRUCTURE.md`** (2 min read)
   - Understand the folder layout

2. **`DEVELOPER_GUIDE.md`** (5 min read)
   - Quick reference for common tasks

3. **`BEFORE_AFTER.md`** (5 min read)
   - See the improvement

4. **`ARCHITECTURE.md`** (10 min read)
   - Deep dive into component architecture

5. **`CODE_MAPPING.md`** (Reference)
   - Find where code moved from original file

6. **`COMPLETION_CHECKLIST.md`** (Reference)
   - Verify everything works

## 🐛 Troubleshooting

### Component Not Showing
1. Check import in `page.tsx`
2. Verify component is exported from file
3. Check browser console for errors

### Styling Not Applied
1. Check class names spelled correctly
2. Verify Tailwind is building
3. Clear cache: `npm run dev` again

### Animation Not Working
1. Check Framer Motion import
2. Verify `motion` prefix on element
3. Check animation syntax

### State Not Updating
1. Verify useState hook is called
2. Check event handler is attached
3. Verify state variable is being set

## 💡 Tips & Tricks

### Quickly Find Components
Use VS Code search (`Ctrl+P`):
```
> components/sections/Home
(auto-completes to HomeSection.tsx)
```

### Search for Specific Code
Use `Ctrl+Shift+F` to search across all files:
```
Search: "Lumina"
→ Finds project in MonumentsSection.tsx
```

### Format Code
All files are TypeScript/TSX. Format with:
```bash
npx prettier --write "app/components/**/*.tsx"
```

### Check for Errors
```bash
npm run lint
```

## 🎨 Component Props Reference

### SectionLabel
```tsx
<SectionLabel text="Your Label Text" />
```

### TypewriterEffect
```tsx
<TypewriterEffect 
  text="Your text here" 
  delay={0.5}
  start={true}
/>
```

### KeyboardHint
```tsx
<KeyboardHint />
```

### ProjectModal
```tsx
<ProjectModal 
  project={projectObject}
  onClose={() => setSelectedProject(null)}
/>
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

## 📞 Need Help?

1. Check the relevant documentation
2. Search in component files
3. Look at similar implementations
4. Check `CODE_MAPPING.md` to see where code moved from

## ✅ Ready to Develop!

Your portfolio is now:
- ✨ Organized
- 🛠️ Maintainable  
- 📈 Scalable
- 🚀 Ready to deploy

**Happy coding!** 🎉

---

## Quick Reference Card

```
Navigation:
  Arrow Up/Down    → Change section
  Click dots       → Jump to section

Development:
  npm run dev      → Start dev server
  npm run build    → Production build
  npm start        → Run production
  npm run lint     → Check errors

File Locations:
  Main:            app/page.tsx
  Sections:        app/components/sections/
  Shared:          app/components/shared/
  Modals:          app/components/modals/
  Transitions:     app/components/transitions/
```

Keep this guide handy for quick lookups! 📌
