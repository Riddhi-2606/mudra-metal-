# Mudra Metals - Premium Aluminium Website

A modern, fully responsive web application for Mudra Metals, an aluminium section store in Udaipur. Built with React.js, Vite, and vanilla CSS, featuring a premium metallic UI, a complete product catalogue, estimator tool, and WhatsApp inquiry generation.

## Features

- **Premium Metallic UI:** Glassmorphism, subtle textures, and responsive design.
- **Product Catalogue:** Browse products with search, series filtering, and dynamic sorting.
- **Product Compare:** Side-by-side technical comparison of up to 3 aluminium sections.
- **Inquiry System:** Cart-style inquiry generation sending formatted requests directly to WhatsApp.
- **Material Estimator:** Quick material estimation calculator for standard window systems.
- **Global State Management:** Context API for tracking cart and compare lists locally.
- **Technical Drawings:** SVG-based product profile visualizations.

## Technology Stack

- **Framework:** React.js 18
- **Build Tool:** Vite
- **Routing:** React Router DOM v6
- **Styling:** Vanilla CSS (CSS Variables for theme management)
- **Icons:** Lucide React

## Setup Instructions

1. **Clone or Download the Repository**

2. **Install Dependencies**
   Navigate to the project directory and run:
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`.

4. **Build for Production**
   ```bash
   npm run build
   ```
   This will generate a `dist` folder ready for deployment.

## Architecture & Structure

- `src/components/`: Reusable UI elements (Navbar, Button, Cards, EmptyStates).
- `src/context/`: `AppContext.jsx` managing global state (inquiry items, compare items) with `localStorage` persistence.
- `src/data/`: `products.js` acting as the mock database for aluminium sections.
- `src/pages/`: Main route components (Home, Products, ProductDetails, Estimator, Inquiry, Compare, About, Contact).
- `src/styles/`: `global.css` containing the complete design system and utility classes.

## Design Highlights

- **Typography:** Uses `Inter` for highly readable body text and `Rajdhani` for industrial-feeling headings.
- **Color Palette:**
  - Metallic Silver (`#e0e5ec`)
  - Dark Charcoal (`#1a1d20`)
  - Steel Blue (`#46637f`)
  - WhatsApp Green Accent (`#00e676`)
- **Effects:** Hover micro-animations, glassmorphism cards (`backdrop-filter: blur`), and SVG-based technical illustrations.
