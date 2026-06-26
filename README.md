# AETHERIS | 3D Interactive Techfest 2026

Welcome to **AETHERIS**, the premier 3D interactive Techfest portal of 2026. This application bridges quantum cybernetics with human imagination, delivering an immersive WebGL-powered 3D universe alongside a futuristic HUD console interface.

---

## 🚀 Live Demo & Repository
* **GitHub Repository:** [kavyakhandelwal-pixel/3D](https://github.com/kavyakhandelwal-pixel/3D)

---

## ✨ Features

- **Immersive 3D WebGL Background**: Responsive, dynamic particle grids and interactive shapes generated using **Three.js**.
- **Futuristic HUD Overlay**:
  - **System Telemetry**: Real-time mock telemetry tracking core temperature, system stability, and grid load.
  - **Live Log Console**: Dynamic command line system updates simulating neural connection steps.
  - **Coordinates Tracker**: Live simulated latitude, longitude, and altitude parameters.
- **Ambient Audio Synthesizer**: An integrated audio transceiver toggle complete with CSS-animated visualizer bars.
- **Custom Trail Cursor**: Sleek trailing particle effect following user mouse interaction.
- **Scroll Tracking & Progress**: Responsive progress bar displaying current page scroll percentage in HUD styling.
- **Techfest Event Hub**: Fully interactive sections detailing Cybernetic Hackathons, Neural Network challenges, and Live Megashow registrations.

---

## 🛠️ Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES Modules)
- **Styling**: Modern CSS3 (featuring HSL neon color variables, grid layouts, and futuristic micro-animations)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Animations**: [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/)
- **Interactions**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Bundler & Build Tool**: [Vite](https://vite.dev/)

---

## 📂 Project Structure

```
├── public/                 # Static assets (Favicons, SVG Icons)
├── src/
│   ├── assets/             # SVG graphics and imagery
│   ├── animations.js       # GSAP transition effects and animations
│   ├── audio.js            # Ambient synthesizer and audio logic
│   ├── counter.js          # Core utility behaviors
│   ├── main.js             # Three.js WebGL canvas initialization and rendering loop
│   ├── style.css           # Styling system, variables, and HUD layouts
│   └── walkthrough.md      # Development process notes
├── index.html              # Core application entrypoint & SEO structure
├── package.json            # Configuration and script dependencies
└── README.md               # Project documentation
```

---

## ⚡ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/kavyakhandelwal-pixel/3D.git
   cd 3D
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Run Locally
Launch the Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the interface.

### Build for Production
To bundle and optimize the project for deployment:
```bash
npm run build
```
This generates standard static HTML, CSS, and JS bundle assets in the `dist` directory.

---

## 🛡️ License
Distributed under the MIT License. See `LICENSE` for more information.
