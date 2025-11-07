# Design Guidelines: Governance Domains & Data Products Web App

## Design Approach
**Material Design System** - Selected for its robust patterns for information-dense, enterprise applications with strong emphasis on clarity, hierarchy, and data presentation.

## Typography

**Font Family**: Inter (Google Fonts)
- Headings: Inter, weight 600-700
- Body text: Inter, weight 400
- Emphasis: Inter, weight 500

**Hierarchy**:
- Page Title (h1): text-3xl, font-semibold
- Card Title: text-xl, font-semibold
- Description: text-base, font-normal
- Button/Link Text: text-sm, font-medium
- Helper Text: text-sm, font-normal

## Layout System

**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, 12, 16
- Card padding: p-6
- Section gaps: gap-6 (mobile), gap-8 (desktop)
- Page padding: px-4 py-8 (mobile), px-8 py-12 (desktop)
- Card spacing: space-y-3

**Container Structure**:
- Max width: max-w-7xl mx-auto
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Consistent vertical rhythm throughout

## Component Library

### Navigation Bar
- Fixed top positioning with subtle shadow
- Height: h-16
- Logo/App name on left
- Breadcrumb navigation in center showing current path
- Horizontal layout with space-x-4 for spacing

### Card Components (Domains & Data Products)
- Border: rounded-lg with subtle border
- Shadow: Elevated card shadow (shadow-md), stronger on hover (shadow-lg transition)
- Structure:
  - Card header with title (truncate if too long)
  - Description area: 2-3 lines max with text truncation
  - Action button aligned to bottom-right
- Hover state: Subtle lift effect with transform transition
- Aspect: Consistent height across grid items

### Buttons
**Primary Action** ("View Data Products"):
- Rounded: rounded-md
- Padding: px-4 py-2
- Font: text-sm font-medium
- Full-width on mobile, inline on desktop

**Secondary Action** ("Back to Domains"):
- Outlined style with border
- Icon: Left-aligned arrow icon (Heroicons)
- Padding: px-4 py-2

### Loading States
**Spinner**:
- Center-aligned in viewport
- Size: w-12 h-12
- Animated spin using Tailwind animate-spin
- Accompanied by "Loading..." text below (text-sm)

### Empty States
- Center-aligned icon (large, decorative)
- Message: "No domains found" / "No data products found"
- Text: text-lg font-medium
- Optional subtext with guidance

### Page Headers
- Contains page title + optional back button
- Margin bottom: mb-8
- Border bottom: border-b with padding pb-4

## Icons
**Library**: Heroicons (via CDN)
- Navigation arrows: chevron-left, chevron-right
- Card actions: arrow-right
- Empty states: folder-open, document-text
- Loading: Use animated spinner component

## Responsive Behavior

**Breakpoints**:
- Mobile (base): Single column, full-width cards
- Tablet (md): 2-column grid
- Desktop (lg): 3-column grid

**Touch Targets**: Minimum 44px height for all interactive elements

## Accessibility
- Semantic HTML5 elements (nav, main, article)
- ARIA labels for loading states and navigation
- Keyboard navigation support for all interactive elements
- Focus states: ring-2 ring-offset-2
- Color contrast: Ensure text meets WCAG AA standards

## Animations
**Minimal & Purposeful**:
- Card hover: transform scale and shadow transition (duration-200)
- Page transitions: Simple fade-in for new content
- Loading spinner: Continuous rotation
- NO complex scroll animations or page entry effects

## Layout Patterns

### Domains List Page
- Header with app title and subtitle
- Grid of domain cards with consistent spacing
- Responsive grid adapting to viewport
- Footer with pagination if needed (future consideration)

### Data Products Page
- Back button + domain name as breadcrumb
- Grid of product cards identical in style to domain cards
- Maintain visual consistency across both pages

## Design Principles
1. **Clarity First**: Information hierarchy guides users naturally
2. **Consistency**: Same patterns for domains and data products
3. **Efficiency**: Minimal clicks, clear paths, fast loading feedback
4. **Scalability**: Design accommodates varying content lengths