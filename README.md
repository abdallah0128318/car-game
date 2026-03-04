# 🏎️ TURBO DASH

> A high-speed arcade car racing game built entirely in React — no libraries, no assets, pure code.

---

## 📸 Overview

**Turbo Dash** is a desktop arcade racing game where you pilot a neon cyan car down an endless highway, dodging a relentless stream of enemy vehicles. The longer you survive, the faster everything gets. Hold `Space` to ignite your boost and leave a trail of fire behind you.

Everything — the sounds, the flames, the cars, the road — is generated programmatically in a single `App.jsx` file.

---

## 🎮 How to Play

| Key | Action |
|-----|--------|
| `←` Arrow Left | Steer left |
| `→` Arrow Right | Steer right |
| `Space` | 🔥 Activate boost |

**Objective:** Survive as long as possible by avoiding enemy cars. Your score increases continuously over time — the longer you last, the higher it climbs.

### Boost (Space)
Holding `Space` activates turbo boost, which:
- Shoots **flames out of the exhaust** (boot of the car)
- Makes enemy cars appear to slow down relative to you
- Increases your **lateral steering speed** by 60%
- Multiplies your **score gain by ×2.5**
- Makes the road scroll faster for an intense speed sensation

---

## 🏗️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- A Vite React project

### Installation

```bash
# 1. Create a new Vite React project (if you don't have one)
npm create vite@latest turbo-dash -- --template react
cd turbo-dash

# 2. Replace the default App.jsx with the game file
cp App.jsx src/App.jsx

# 3. Install dependencies and run
npm install
npm run dev
```

Then open your browser at `http://localhost:5173` and press **START ENGINE**.

> **Note:** The game is designed for desktop screens. A viewport width of at least 1280px is recommended for the full three-panel layout.

---

## 🛠️ Technical Architecture

### Single-File Design

The entire game lives in one `App.jsx` file (~960 lines). No external libraries, no CSS files, no audio assets — everything is self-contained.

### Game Loop

The game uses `requestAnimationFrame` for its core loop — never `setInterval`. Each frame computes a **delta time** (`dt` in seconds, capped at 100ms) so all movement is framerate-independent and runs smoothly regardless of monitor refresh rate.

```
requestAnimationFrame
  └── gameLoop(timestamp)
        ├── delta time calculation
        ├── player movement
        ├── road stripe scroll
        ├── enemy spawn (time-based)
        ├── enemy movement
        ├── score accumulation
        ├── AABB collision detection
        ├── flame particle physics
        └── schedule next frame
```

### State Management

Game data that changes every frame (player position, enemies, particles) is stored in **`useRef`** to avoid triggering re-renders. A single `renderTick` state counter is incremented each frame to tell React to re-render with the latest ref values. This pattern gives smooth 60fps gameplay without the overhead of reactive state for every moving object.

### Collision Detection

Uses classic **AABB (Axis-Aligned Bounding Box)** rectangle intersection with a small shrink margin (8px) for fair, forgiving hit detection:

```js
function collides(ax, ay, aw, ah, bx, by, bw, bh, margin = 8) {
  return ax + margin < bx + bw - margin &&
         ax + aw - margin > bx + margin &&
         ay + margin < by + bh - margin &&
         ay + ah - margin > by + margin;
}
```

### Sound Engine

All audio is synthesised procedurally using the **Web Audio API** — no sound files needed. The engine creates:

| Sound | Technique |
|-------|-----------|
| Engine hum | Two detuned sawtooth oscillators through a lowpass filter; pitch shifts dynamically with game speed |
| Boost roar | Filtered white noise burst |
| Turbo whoosh | Pitch-swept sine wave (120Hz → 600Hz → 80Hz) |
| Crash explosion | Low sine thud (120Hz → 20Hz) layered with a noise burst |
| Score milestone tick | Short square wave blip every 500 points |

### Flame Particles

When `Space` is held, flame particles are spawned at the **boot (rear exhaust)** of the player car — the top edge of the car's screen rect, since the car faces downward. Each particle has:

- An absolute road-space position at one of two exhaust pipe locations
- Upward velocity with slight horizontal wobble
- A lifetime-based color fade: `white → orange → red → transparent`
- Gaussian blur that increases as the particle ages
- `mix-blend-mode: screen` for a natural additive fire glow

### Difficulty Scaling

The game gets harder over time through four interconnected systems:

| System | Formula |
|--------|---------|
| Enemy base speed | `200 + score × 0.35` px/sec |
| Spawn interval | `max(0.35s, 2.0s − score × 0.0025)` |
| Road scroll speed | `420 + score × 0.4` px/sec |
| Score rate | `40 + score × 0.06` pts/sec |

---

## 📐 Layout

The game uses a **three-column desktop layout**:

```
┌─────────────────┬──────────────────────────┬──────────────────┐
│   LEFT PANEL    │         ROAD             │   RIGHT PANEL    │
│                 │                          │                  │
│  • Score        │  6 lanes × 133px         │  • Speedometer   │
│  • Best         │  800px wide              │  • Enemies live  │
│  • Dodged       │  720px tall              │  • Difficulty    │
│  • Rank badge   │                          │  • Race tip      │
│  • Controls     │  Grass verges + curbs    │                  │
└─────────────────┴──────────────────────────┴──────────────────┘
```

The **SVG speedometer** on the right panel is fully animated — its needle, arc colour, and tick marks all respond live to your current speed, turning from cyan to amber to red as you push the limits.

---

## 🎨 Visual Design

- **Theme:** Neon cyberpunk dark — deep navy asphalt, cyan accents, warm amber on boost
- **Cars:** All vehicles are SVG-drawn with body, roof, windows, wheels, headlights, and taillights
- **Enemy palette:** 8 distinct colour schemes for variety
- **Ambient glow:** The background radial glow shifts from cyan to orange when boosting
- **Road border:** Pulses colour to match the current driving mode
- **Crash effect:** 24 coloured debris particles explode outward on collision

---

## 📋 Rank System

Your rank updates live as your score climbs:

| Score | Rank | Colour |
|-------|------|--------|
| 0 – 499 | ROOKIE | Green |
| 500 – 1,499 | RACER | Amber |
| 1,500 – 2,999 | PRO | Orange |
| 3,000+ | LEGEND | Red |

---

## 📁 Project Structure

```
turbo-dash/
├── src/
│   └── App.jsx        ← Entire game (single file)
├── index.html
├── package.json
└── vite.config.js
```

---

## 🔧 Customisation

All core values are defined as constants at the top of `App.jsx` and are easy to tweak:

```js
const GAME_W     = 800;   // Road width in px
const GAME_H     = 720;   // Road height in px
const LANE_COUNT = 6;     // Number of lanes
const SHOULDER_W = 30;    // Grass verge width
```

To adjust difficulty, modify the spawn and speed formulas in the `gameLoop` function.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built with React, Web Audio API, and inline SVG. Zero dependencies beyond React itself.*