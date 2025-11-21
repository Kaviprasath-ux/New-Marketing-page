# Glimmora PMS - Marketing Landing Page

A premium, fully-animated marketing landing page for Glimmora PMS (Property Management System) built with React, Vite, TailwindCSS, and Framer Motion.

## 🚀 Features

- **Animated Hero Section** - Full-width luxury hero with 3D rotating dashboard mockup
- **Feature Highlights** - Animated cards showcasing 6 key PMS features
- **AGI Showcase** - Cinematic section with pulsing orb and neural network animations
- **Product Slider** - Horizontal scrolling showcase of all 6 PMS modules
- **Testimonials** - Luxury testimonial cards with fade animations
- **CTA Section** - High-converting call-to-action with pulse animations

## 🎨 Design System

### Color Palette
- **Primary**: #A57865
- **Beige**: #C8B29D
- **Deep Green**: #4E5840
- **Teal**: #5C9BA4
- **Gold**: #CDB261

### Typography Classes
- `.h1` - Hero headlines
- `.h2` - Section headlines
- `.body-lg` - Large body text
- `.body-md` - Medium body text

### Components
- `.card` - Premium card component
- `.btn-primary` - Primary CTA button
- `.btn-outline` - Outline button
- `.container-1440` - Max-width container

## 🛠️ Tech Stack

- **React** 18.2.0
- **Vite** 5.0.8
- **TailwindCSS** 3.4.0
- **Framer Motion** 10.16.16

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Project Structure

```
src/
├── components/
│   └── marketing/
│       ├── Hero.jsx
│       ├── FeatureCards.jsx
│       ├── AGIShowcase.jsx
│       ├── ProductSlider.jsx
│       ├── Testimonials.jsx
│       └── CTASection.jsx
├── pages/
│   └── MarketingLanding.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## ✨ Animation Features

- Scroll-triggered animations using `whileInView`
- Staggered children animations
- Hover micro-interactions
- Pulsing orb with floating particles
- 3D rotation effects
- Clip-path reveal animations
- Smooth transitions throughout

## 📱 Responsive Design

Fully responsive layout optimized for:
- Desktop (1440px+)
- Tablet (768px - 1439px)
- Mobile (< 768px)

## 🎬 Animations

All animations built with Framer Motion:
- Hero elements fade and slide up
- Cards scale on hover
- AGI orb pulses and glows
- Product cards slide in from right
- Testimonials fade with scale
- CTA buttons pulse continuously

## 📄 License

This project is proprietary and confidential.
