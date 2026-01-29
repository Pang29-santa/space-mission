# 🌌 Solar System Education Hub

A visually stunning, interactive educational website exploring our Solar System. Built with **Angular 19 (Signals)** and **Pure CSS Art**.

![Project Preview](https://via.placeholder.com/800x450.png?text=Solar+System+Interactive+Hub)
*(Replace with actual screenshot)*

## 🚀 Features

- **Interactive Orbit Simulation**: Planets orbit the Sun at relative speeds (e.g., Mercury is fast, Neptune is slow).
- **SVG Infographic Planets**: All celestial bodies are rendered using pure SVG and CSS gradients (no heavy image assets).
- **Deep Space Atmosphere**: Animated twinkling stars and nebula background.
- **Educational Data**: Click on any planet to reveal detailed stats (Temperature, Diameter, Moons, Fun Facts).
- **Modern Tech Stack**: Uses Angular Standalone Components and Signals for high performance.

## 🛠️ Technology Stack

- **Framework**: Angular 19+ (Standalone Components)
- **State Management**: Angular Signals (`signal`, `computed`)
- **Styling**: SCSS/CSS3 (Grid, Flexbox, Keyframe Animations)
- **Graphics**: Inline SVG & CSS Art
- **Language**: TypeScript

## 📂 Project Structure

```
src/
├── app/
│   ├── solar-system/           # Main Feature Component
│   │   └── solar-system.component.ts  # Logic, Template, and Styles
│   ├── solar-data.ts           # Planet Facts Database (JSON-like)
│   ├── planet-assets.ts        # SVG Graphics for Planets
│   ├── app.routes.ts           # Routing Config
│   └── app.component.ts        # Root Container
├── main.ts                     # Application Bootstrap
└── index.html                  # HTML Entry Point
```

## 🔧 Setup & Run

1.  **Clone/Open the project**
    ```bash
    cd space-mission
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start the Server**
    ```bash
    npm start
    ```

4.  **Explore**
    Open your browser at `http://localhost:4200`

## 🎨 Design System

- **Font**: 'Rajdhani' (Body) & 'Orbitron' (Headers) - Sci-fi / Futuristic feel.
- **Color Palette**: Deep Space Black (`#050505`), Neon Cyan (`#00ffff`), and Planet-specific gradients.
- **Animations**: CSS `transform` and `keyframes` for smooth 60fps orbital mechanics.

## 📚 Educational Content

Data source includes:
- **Sun**: The center star.
- **Planets**: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.
- **Stats**: Distance from Sun, Diameter, Temperature, Day Length.

---
*Created by Antigravity AI - 2026*
