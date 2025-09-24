# Design Guidelines for Full-Stack Node.js + React Project

## Design Approach: Design System Foundation
**Selected Approach:** Design System (Tailwind CSS + shadcn/ui components)
**Justification:** As a development-focused project without specific aesthetic requirements, prioritizing consistency, maintainability, and development efficiency through established design patterns.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light mode: 222 84% 5% (deep slate)
- Dark mode: 210 40% 98% (soft white)

**Background:**
- Light mode: 0 0% 100% (pure white)
- Dark mode: 222 84% 5% (deep slate)

**Accent:** 221 83% 53% (professional blue)
**Muted:** 210 40% 96% (light gray) / 217 33% 17% (dark gray)

### Typography
**Primary Font:** Inter (Google Fonts)
**Headings:** Font weights 600-700
**Body:** Font weight 400-500
**Scale:** text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl

### Layout System
**Spacing Units:** Tailwind classes using multiples of 4 (p-4, m-8, gap-6, space-y-4)
**Common Spacing:** 4, 6, 8, 12, 16 for consistent rhythm
**Container:** max-w-7xl with responsive padding

### Component Library

**Navigation:**
- Clean header with subtle shadow
- Responsive hamburger menu for mobile
- Active state indicators

**Forms:**
- Input fields with rounded corners (rounded-md)
- Focus states with blue ring
- Error states with red accent
- Proper label positioning

**Buttons:**
- Primary: filled blue with hover states
- Secondary: outline with blue border
- Variants: sm, default, lg sizes

**Data Display:**
- Clean tables with alternating row colors
- Card components with subtle shadows
- List items with proper spacing

**Feedback:**
- Toast notifications (top-right positioning)
- Loading states with subtle animations
- Success/error messaging

### Responsive Design
**Breakpoints:** sm (640px), md (768px), lg (1024px), xl (1280px)
**Mobile-first:** Start with mobile layouts, enhance for larger screens
**Grid System:** CSS Grid and Flexbox for layouts

## Development-Focused Features

**Developer Experience:**
- Consistent component naming
- Reusable utility classes
- Clear state management patterns
- Type-safe prop interfaces

**Performance:**
- Minimal custom CSS
- Utility-first approach
- Lazy loading for route components
- Optimized bundle sizes

## Accessibility Standards
- WCAG 2.1 AA compliance
- Proper heading hierarchy
- Keyboard navigation support
- Screen reader compatibility
- High contrast ratios (4.5:1 minimum)
- Focus indicators on all interactive elements

This foundation provides a professional, maintainable design system perfect for rapid full-stack development while ensuring consistency and accessibility across the application.