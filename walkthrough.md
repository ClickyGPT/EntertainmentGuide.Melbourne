# Walkthrough: entertainmentguide.melbourne Landing Page

I have successfully built the "Premium Larrikin" landing page for **entertainmentguide.melbourne**.

## 1. Project Structure

The project is a **React + Vite** application located in `entertainmentguide-melbourne/`.

```text
src/
├── components/
│   ├── Hero.jsx          # "Live Like a King" Hero Section
│   ├── Partners.jsx      # Infinite Marquee of Logos
│   ├── ValueGrid.jsx     # "Why Bother?" 3-Column Grid
│   ├── DealSection.jsx   # "Buy One Gift One" Dark Mode Section
│   ├── Testimonials.jsx  # "What the Mob Says"
│   └── Footer.jsx        # Dark Footer
├── App.jsx               # Main Assembly
├── index.css             # Global Styles & Variables (The Design System)
└── main.jsx              # Entry Point
```

## 2. Key Features Implemented

### 🎨 Design System ("Premium Larrikin")

- **Fonts**: `Outfit` (Headings), `Inter` (Body), `Permanent Marker` (Accents).
- **Colors**: `Outback Ochre` (#E65100) and `Deep Ocean Blue` (#0D47A1).
- **Effects**: Glassmorphism cards and hover animations.

### 🇦🇺 Content ("The Goods")

- **Hero**: "Slash your bills by 50%. Serious."
- **Value Props**: "Save Dosh Instantly", "Chuck Coin to Charity".
- **Deal**: "Buy One, Gift One (Don't Be Tight)".
- **Testimonials**: Shazza, Dazza, and Kylie giving their honest feedback.

## 3. How to Run

To see the site in action:

1.  Open the terminal.
2.  Navigate to the folder: `cd entertainmentguide-melbourne`
3.  Start the dev server: `npm run dev`
4.  Open the link (usually `http://localhost:5173`).

## 4. Next Steps

- **Deploy**: Ready to deploy to Vercel or Netlify.
- **Analytics**: Add Google Analytics tracking to the "Grab It Now" buttons.
- **Map Widget**: Implement the "Find a Deal Near You" feature (Phase 2).
