# Design Guidelines: Krichelle Anniversary Landing Page

## Design Approach: Reference-Based with Custom Romantic Aesthetic
This is a deeply personal anniversary gift requiring a unique romantic aesthetic that feels intimate and celebratory. Drawing inspiration from premium digital experiences like Netflix's interface polish combined with the warm intimacy of personal photo apps.

## Core Design Elements

### Color Palette
**Dark Mode Primary:**
- Background: `11 100% 5%` (deep charcoal #0b0f14)
- Text Primary: `35 40% 94%` (warm cream #f5efe6) 
- Accent: `45 100% 50%` (golden amber #ffaf00)
- Secondary Text: `35 20% 70%` (muted warm gray)

### Typography
- **Primary Font:** Google Fonts "Playfair Display" for headings (romantic serif)
- **Secondary Font:** Google Fonts "Inter" for body text (clean readability)
- **Broadway Effect:** Large display text with golden glow effects using CSS text-shadow

### Layout System
**Tailwind Spacing:** Consistent use of units 4, 8, 12, 16, 24 for harmonious vertical rhythm
- Mobile-first approach with generous padding
- Full-width sections with contained content (max-w-4xl)

### Component Library

**Gift Wrap Animation:**
- Ornate wrapping paper texture with ribbon elements
- Smooth unwrapping reveal with tear effects
- Golden accent highlights on interactive elements

**Quote Display Cards:**
- Elegant typography with generous whitespace
- Subtle golden border accents
- Staggered entrance animations

**Article Modal System:**
- Full-screen overlay with blurred backdrop
- Clean typography hierarchy
- Smooth slide-up entrance

**Social Feed Cards:**
- Instagram-inspired layout with rounded corners
- Hover states with subtle golden glow
- Infinite scroll with loading states

**Photo Slideshow:**
- Horizontal scroll with momentum
- Subtle navigation dots in golden accent
- Touch-friendly with smooth transitions

### Animations
**Sparingly Applied:**
- Gift unwrapping: One-time dramatic reveal
- Text reveals: Gentle fade-in with slight upward motion
- Scroll triggers: Subtle entrance effects for content sections
- Broadway lights: Gentle pulsing glow effect

## Images
**Hero Background Video/Image:**
- Romantic, soft-focused background (sunset, city lights, or abstract golden particles)
- Low opacity overlay to ensure text readability
- Fallback static image for performance

**Photo Slideshow:**
- Personal photos provided by user
- Automatic aspect ratio handling
- Lazy loading for performance

**Article Thumbnails:**
- Small preview images for article cards
- Consistent aspect ratios (16:9 recommended)

## Key Design Principles
1. **Intimacy Over Scale:** Personal, warm feeling rather than corporate polish
2. **Progressive Revelation:** Content unfolds naturally through scroll
3. **Golden Hour Aesthetic:** Warm, romantic lighting throughout
4. **Mobile-First Romance:** Touch-friendly interactions optimized for phone viewing
5. **Reduced Motion Respect:** All animations respect user preferences

## Critical Constraints
- Single-page application with smooth section transitions
- Dark theme consistency across all components
- Performance optimization for mobile devices
- Accessibility compliance with romantic aesthetic intact