# UI/UX Development Design Plan: entertainmentguide.melbourne

> **Theme**: "Premium Larrikin" (High-end design meets Aussie banter)
> **Goal**: Create a visually stunning, high-converting landing page that feels authentic to the "Bogan" copy while maintaining a trustworthy, premium user interface.

---

## 1. Design Philosophy: "Premium Larrikin"

We will avoid the "trashy" stereotype and aim for a **Craft Beer Label Aesthetic**. Think bold typography, rich textures, and vibrant colors. It should feel like a high-end pub menu: fun, approachable, but clearly quality.

- **Visual Style**: Glassmorphism cards, smooth gradients, and bold, confident layout.
- **Vibe**: "Cheeky but Professional". The UI is slick; the copy is rough.

## 2. Color Palette ("The Aussie Gold")

We'll use a vibrant, high-contrast palette that screams "Australia" without looking like a souvenir shop.

| Color Name           | Hex Code  | Usage                                |
| :------------------- | :-------- | :----------------------------------- |
| **Outback Ochre**    | `#E65100` | Primary CTA Buttons (Urgent, Hot)    |
| **Deep Ocean Blue**  | `#0D47A1` | Primary Background / Headers         |
| **Eucalyptus Green** | `#2E7D32` | Success States / Value Props         |
| **Golden Wattle**    | `#FFD600` | Accents / Highlights / "Free" Badges |
| **Pavlova White**    | `#F5F5F5` | Text on Dark Backgrounds             |
| **Charcoal**         | `#212121` | Body Text on Light Backgrounds       |

- **Gradient Strategy**: Use a diagonal gradient of `Deep Ocean Blue` to a lighter `Royal Blue` for the hero section to create depth.

## 3. Typography

We need fonts that are loud and clear.

- **Headings**: **'Outfit'** (Google Fonts) - Bold, modern, geometric.
  - _Why_: It's clean but has character. In `800` weight, it shouts without screaming.
- **Body**: **'Inter'** (Google Fonts) - Highly readable, neutral.
  - _Why_: Balances the loud headings. Easy to read on mobile.
- **Accent/Handwritten**: **'Permanent Marker'** (Google Fonts) - For annotations like "Serious savings!" or arrows.

## 4. UI Component Library

### 4.1. The "Ripper" Button (Primary CTA)

- **Style**: Large, pill-shaped, `Outback Ochre` background with a subtle drop shadow.
- **Interaction**: On hover, it scales up slightly (`transform: scale(1.05)`) and the shadow deepens.
- **Text**: Uppercase, bold, tracking wide.

### 4.2. "Glassy" Cards (Value Props & Testimonials)

- **Style**: White background with low opacity (`rgba(255, 255, 255, 0.1)`), backdrop-filter blur (`10px`), and a thin white border (`1px solid rgba(255,255,255,0.2)`).
- **Effect**: Gives a modern, premium feel that contrasts with the "rough" language.

### 4.3. The "Legend" Carousel (Partners)

- **Behavior**: Infinite scroll marquee of partner logos.
- **Style**: Grayscale logos that turn full color on hover.

## 5. Layout & Wireframe Strategy

### Section 1: Hero ("The Big Hello")

- **Layout**: Split screen (Text Left, Image Right).
- **Background**: Deep Blue Gradient.
- **Elements**:
  - Huge H1: "Live Like a King..."
  - Sub-headline with `Golden Wattle` highlight.
  - Two buttons: "Grab It Now" (Filled) and "Have a Squiz" (Outlined).
  - Floating "Badge" element: "50% OFF" sticker.

### Section 2: Value Grid ("Why Bother?")

- **Layout**: 3-Column Grid.
- **Interaction**: Cards float up (`translateY(-10px)`) on hover.
- **Icons**: Large, custom-colored SVG icons (using the palette).

### Section 3: The "Buy One Gift One" Deal (The Main Event)

- **Layout**: Full-width container with a "Gold" border.
- **Design**: Dark mode section to make it pop.
- **Content**: Checkmark list with green ticks. Big price tag graphic.

### Section 4: Testimonials ("The Mob")

- **Layout**: Horizontal scroll or slider.
- **Design**: Chat-bubble style cards.

### Section 5: Footer ("The End")

- **Layout**: Simple 4-column links.
- **Design**: Darkest background (`#1a1a1a`).

## 6. UX & Micro-interactions

- **Scroll Reveal**: Sections fade in and slide up as the user scrolls down.
- **Hover Effects**: Buttons glow, links underline with an animation.
- **Confetti**: A burst of confetti (or beer emojis?) when clicking the "Grab It Now" button.

## 7. Technical Implementation Plan

- **Framework**: React + Vite (Fast, modern).
- **Styling**: Vanilla CSS Variables (for theming) + Scoped CSS Modules.
  - _Reason_: Maximum control over the "premium" feel without fighting a framework like Tailwind.
- **Assets**: SVGs for icons (lightweight), WebP for images.
- **Responsiveness**:
  - Mobile: Stacked layout, sticky "Buy Now" button at bottom of screen.
  - Desktop: Wide layouts, hover effects enabled.

## 8. Next Steps (Development)

1.  **Scaffold Project**: `npm create vite@latest`
2.  **Setup Design System**: Define CSS variables for colors and fonts.
3.  **Build Components**: Header, Hero, Features, Testimonials, Footer.
4.  **Integrate Content**: Paste in the "Bogan" copy.
5.  **Polish**: Add animations and glassmorphism effects.
