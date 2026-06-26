# Walkthrough: AETHERIS - 3D Interactive Techfest Website

We have developed a futuristic, high-fidelity 3D interactive Techfest website called **AETHERIS**. Below is a summary of the architectural components, visual assets, interactions, and verification steps.

---

## What was Accomplished

### 1. 3D WebGL Background (`main.js`)
- Initialized a full-screen Three.js WebGL scene with atmospheric fog and dynamic neon point lights (cyan, magenta, purple) that cast rich ambient highlights.
- Created the **Quantum Core**:
  - An inner solid, flat-shaded icosahedron emitting a pulsing pink glow.
  - An outer wireframe cage spinning independently on a different speed and axis.
  - Floating, glowing orbit rings rotating in concentric patterns.
- Built a background **Particle Field** composed of 1200+ floating stars that drift slowly in 3D space and sway with cursor movement (parallax effect).
- Implemented **Raycast Interaction**: Hovering near the Quantum Core speeds up its rotation, enlarges it, and updates telemetry values (stability, load, temperature) live in the HUD.

### 2. HUD & Content Layout (`index.html`)
- Structured a futuristic Head-Up Display (HUD) overlay containing:
  - Glitch-effect logo and running project credentials in the header.
  - Telemetry sideboards displaying live-updating latitude/longitude coordinates, load stats, and a scrolling system-boot log.
  - Ambient audio transceiver toggle with an animated sound visualizer.
  - Active section trackers and custom cursor trailing elements.
- Created five main sections:
  1. **Home**: Hero title, neon glow separator, and scrolling mouse indicator.
  2. **Events**: Glassmorphic panels representing high-stakes contests (Neural Hack, Robo Storm, Cyber Shield) with custom hover borders.
  3. **Workshops**: Keynote profiles and session details.
  4. **Megashow**: Neon projection concert details with an active countdown timer.
  5. **Secure Pass (Registration)**: Input form that submits name/specialization. On submit, it generates a custom cryptographic ticket containing a barcode and security ID.

### 3. Scroll-Linked 3D Transitions (`animations.js`)
- Integrated GSAP with **ScrollTrigger** to tie WebGL parameters directly to the user's scroll position:
  - **Scroll Stage 1**: Moves the core to the left and scales it up to make space for the Events grids.
  - **Scroll Stage 2**: Shifts the core to the right and expands the wireframe cage during the Workshops section.
  - **Scroll Stage 3**: Brings the core to the center and scales it to maximum size for the Megashow banner.
  - **Scroll Stage 4**: Relocates the core to the right, morphs its inner core color to violet, and sets it to rapid spin adjacent to the Secure Pass form.
- Staggered CSS entry animations for sections, event cards, and workshop cards using ScrollTrigger intersections.

### 4. Dynamic Sound Synthesis (`audio.js`)
- Synthesized all sound effects and background atmosphere in real-time using the browser's native **Web Audio API** (zero heavy external audio files required!).
- Developed a deep ambient space drone with two detuned oscillators (55Hz and 55.4Hz) modulated by a slow LFO filter to create a breathing cybernetic atmosphere.
- Created audio feedback clicks for hover states and button selections.
- Synthesized an ascending pentatonic arpeggio trigger that chimes upon registration success.

---

## Local Verification Results

1. **Compilation/Build Check**: Verified by running `npm run build`. The build compiles successfully into a highly compressed chunk with zero bundler errors.
2. **Server Access**: Started the local development server, hosted at `http://localhost:3000/`.

---

## How to Test the Website

1. **Enable Audio**: Click the **AUDIO_TRANSCEIVER: OFF** button in the upper-right corner. It will transform into **AUDIO_TRANSCEIVER: LINKED**, activate the equalizer bar animation, and play the ambient synth drone and interactive hover click sounds.
2. **Interact with the Core**: Move your cursor over the spinning 3D core in the background. Notice the core pulsing, spinning faster, and updating the **SYSTEM_TELEMETRY** console logs on the left sidebar.
3. **Scroll the Page**: Scroll down through the page. Watch the 3D core move, scale, and rotate smoothly alongside each section's contents. Observe the glass cards fade and slide into view.
4. **Register**: Go to the bottom section, type in your details, and click **INITIATE QUANTUM LINK**. This triggers a shower of cyan, magenta, and purple confetti, plays a success chime, and displays your holographic ticket!
