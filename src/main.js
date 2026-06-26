import './style.css';
import * as THREE from 'three';
import { synth } from './audio.js';
import confetti from 'canvas-confetti';
import { initScrollAnimations } from './animations.js';

// --- STATE VARIABLES ---
let scene, camera, renderer;
let quantumCoreGroup, particleSystem;
let targetCoreRotationX = 0, targetCoreRotationY = 0;
let mouse = { x: 0, y: 0 };
let time = 0;

// Elements
const soundToggle = document.getElementById('sound-toggle');
const regForm = document.getElementById('reg-form');
const registrationFormBox = document.getElementById('registration-form-box');
const ticketBox = document.getElementById('ticket-box');
const resetRegBtn = document.getElementById('reset-reg-btn');
const scrollPercentText = document.getElementById('scroll-percent');
const scrollProgressBar = document.getElementById('scroll-progress');
const consoleEl = document.getElementById('hud-console');
const customCursor = document.getElementById('custom-cursor');
const customCursorDot = document.getElementById('custom-cursor-dot');

// --- THREE.JS INITIALIZATION ---
function initWebGL() {
  const canvas = document.querySelector('#webgl');
  
  // Scene
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030107, 0.025);

  // Camera
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 8;

  // Renderer
  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambientLight = new THREE.AmbientLight(0x0f0b21, 1.5);
  scene.add(ambientLight);

  const cyanLight = new THREE.PointLight(0x00ffff, 4, 30);
  cyanLight.position.set(-5, 3, 5);
  scene.add(cyanLight);

  const magentaLight = new THREE.PointLight(0xff007f, 4, 30);
  magentaLight.position.set(5, -3, 5);
  scene.add(magentaLight);

  const purpleLight = new THREE.DirectionalLight(0xbd93f9, 2);
  purpleLight.position.set(0, 5, -2);
  scene.add(purpleLight);

  // Create Quantum Core
  createQuantumCore();

  // Create Background Particle Field
  createParticles();

  // Event Listeners
  window.addEventListener('resize', onWindowResize);
  window.addEventListener('mousemove', onMouseMove);
}

// --- CREATING THE 3D CORE ---
function createQuantumCore() {
  quantumCoreGroup = new THREE.Group();
  scene.add(quantumCoreGroup);

  // 1. Inner solid core (A pink glowing energy source)
  const innerGeo = new THREE.IcosahedronGeometry(1.6, 2);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xff007f,
    roughness: 0.1,
    metalness: 0.9,
    emissive: 0xff003f,
    emissiveIntensity: 0.8,
    flatShading: true
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  quantumCoreGroup.add(innerMesh);

  // 2. Outer cyber cage (A cyan wireframe sphere)
  const outerGeo = new THREE.IcosahedronGeometry(2.2, 1);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0x00ffff,
    wireframe: true,
    transparent: true,
    opacity: 0.6
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  quantumCoreGroup.add(outerMesh);

  // 3. Floating orbit rings
  const ringGeo1 = new THREE.TorusGeometry(3.0, 0.02, 8, 100);
  const ringMat1 = new THREE.MeshBasicMaterial({
    color: 0xbd93f9,
    transparent: true,
    opacity: 0.4
  });
  const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
  ring1.rotation.x = Math.PI / 3;
  quantumCoreGroup.add(ring1);

  const ringGeo2 = new THREE.TorusGeometry(3.5, 0.015, 8, 100);
  const ringMat2 = new THREE.MeshBasicMaterial({
    color: 0x00ffff,
    transparent: true,
    opacity: 0.3
  });
  const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
  ring2.rotation.y = Math.PI / 4;
  quantumCoreGroup.add(ring2);

  // Keep a reference to sub-meshes for individual animations
  quantumCoreGroup.userData = {
    inner: innerMesh,
    outer: outerMesh,
    ring1: ring1,
    ring2: ring2
  };
}

// --- CREATING PARTICLES ---
function createParticles() {
  const particleCount = 1200;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorCyan = new THREE.Color(0x00ffff);
  const colorMagenta = new THREE.Color(0xff007f);
  const colorViolet = new THREE.Color(0xbd93f9);

  for (let i = 0; i < particleCount * 3; i += 3) {
    // Distribute particles in a large sphere area
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 10 + Math.random() * 25; // Radial distance between 10 and 35 units

    positions[i] = r * Math.sin(phi) * Math.cos(theta);
    positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i + 2] = r * Math.cos(phi);

    // Randomize colors between theme colors
    const rand = Math.random();
    let chosenColor = colorCyan;
    if (rand > 0.66) {
      chosenColor = colorMagenta;
    } else if (rand > 0.33) {
      chosenColor = colorViolet;
    }

    colors[i] = chosenColor.r;
    colors[i + 1] = chosenColor.g;
    colors[i + 2] = chosenColor.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Custom shader texture using standard PointsMaterial
  const material = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);
}

// --- INTERACTIVE RAYCASTING (HOVER REACTOR) ---
const raycaster = new THREE.Raycaster();
let isHovered = false;

function checkIntersections() {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(quantumCoreGroup.children);

  if (intersects.length > 0) {
    if (!isHovered) {
      isHovered = true;
      document.body.style.cursor = 'none'; // Ensure custom cursor takes over
      customCursor.classList.add('hover');
      synth.playHover();
      
      // Update HUD telemetry values dynamically on hover
      updateTelemetryLog('CORE INTERACTION INITIALIZED // CORE_SPEED: MAX');
      document.getElementById('stability-val').innerText = '100.0%';
      document.getElementById('temp-val').innerText = '32.1°C';
      document.getElementById('load-val').innerText = '45.8 GFlops';
    }
    // Boost rotation speed and scale up slightly on hover
    quantumCoreGroup.scale.lerp(new THREE.Vector3(1.15, 1.15, 1.15), 0.1);
  } else {
    if (isHovered) {
      isHovered = false;
      customCursor.classList.remove('hover');
      
      updateTelemetryLog('TELEMETRY RESET // CORE_SPEED: NOMINAL');
      document.getElementById('stability-val').innerText = '99.8%';
      document.getElementById('temp-val').innerText = '27.4°C';
      document.getElementById('load-val').innerText = '12.5 GFlops';
    }
    quantumCoreGroup.scale.lerp(new THREE.Vector3(1.0, 1.0, 1.0), 0.1);
  }
}

// --- TELEMETRY CONSOLE WRITER ---
function updateTelemetryLog(msg) {
  const line = document.createElement('div');
  line.className = 'console-line';
  line.innerText = `> ${msg}`;
  consoleEl.appendChild(line);
  
  // Limit logger to 6 lines to prevent overflowing
  if (consoleEl.children.length > 6) {
    consoleEl.removeChild(consoleEl.firstChild);
  }
}

// --- EVENT HANDLERS ---
function onMouseMove(event) {
  // Normalized mouse coordinates for Three.js raycasting
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  // Custom Cursor positioning
  customCursor.style.left = `${event.clientX}px`;
  customCursor.style.top = `${event.clientY}px`;
  customCursorDot.style.left = `${event.clientX}px`;
  customCursorDot.style.top = `${event.clientY}px`;

  // Apply parallax values for rendering loop
  targetCoreRotationY = mouse.x * 0.5;
  targetCoreRotationX = -mouse.y * 0.5;
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// --- SOUND TOGGLE ---
if (soundToggle) {
  soundToggle.addEventListener('click', () => {
    const isPlaying = synth.toggleDrone();
    if (isPlaying) {
      soundToggle.classList.add('playing');
      soundToggle.querySelector('.sound-text').innerText = 'AUDIO_TRANSCEIVER: LINKED';
      updateTelemetryLog('AUDIO TRANSCIVER LINKED');
      synth.playClick();
    } else {
      soundToggle.classList.remove('playing');
      soundToggle.querySelector('.sound-text').innerText = 'AUDIO_TRANSCEIVER: OFF';
      updateTelemetryLog('AUDIO TRANSCIVER MUTED');
    }
  });
}

// Attach hover sound to navigation and buttons
const interactableElements = document.querySelectorAll('a, button, input, select, .event-card');
interactableElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    synth.playHover();
    customCursor.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    customCursor.classList.remove('hover');
  });
  el.addEventListener('click', () => {
    synth.playClick();
  });
});

// --- REGISTRATION FORM HANDLER ---
if (regForm) {
  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    synth.playSuccess();
    
    // Confetti effect!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00ffff', '#ff007f', '#bd93f9']
    });

    const name = document.getElementById('reg-name').value;
    const stream = document.getElementById('reg-stream').value;

    let streamName = 'TECH';
    if (stream === 'cs') streamName = 'NEURAL NETS';
    else if (stream === 'quantum') streamName = 'QUANTUM ENG';
    else if (stream === 'robotics') streamName = 'CYBERNETICS';
    else if (stream === 'bio') streamName = 'BIO-SYNAPSE';
    else if (stream === 'art') streamName = 'SYNTH ART';

    // Random Ticket ID
    const randomId = `#AETH-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(10 + Math.random() * 89)}X`;

    // Populate and show the ticket
    document.getElementById('ticket-id-val').innerText = randomId;
    document.getElementById('ticket-name-val').innerText = name;
    document.getElementById('ticket-stream-val').innerText = streamName;

    // Transition panels
    registrationFormBox.classList.add('hidden');
    ticketBox.classList.remove('hidden');

    updateTelemetryLog(`SECUREPASS LINK GENERATED FOR USER: ${name.toUpperCase()}`);
  });
}

if (resetRegBtn) {
  resetRegBtn.addEventListener('click', () => {
    regForm.reset();
    ticketBox.classList.add('hidden');
    registrationFormBox.classList.remove('hidden');
    updateTelemetryLog('TRANSLATOR RESET // READY FOR NEW ENTRY');
  });
}

// --- TELEMETRY LIVE UPDATES ---
setInterval(() => {
  if (Math.random() > 0.7) {
    const lat = (42.1092 + (Math.random() - 0.5) * 0.05).toFixed(4);
    const lng = (-71.0792 + (Math.random() - 0.5) * 0.05).toFixed(4);
    document.getElementById('lat-val').innerText = lat;
    document.getElementById('lng-val').innerText = lng;
  }
  if (Math.random() > 0.9) {
    const stability = (99.5 + Math.random() * 0.4).toFixed(1) + '%';
    document.getElementById('stability-val').innerText = stability;
  }
}, 2000);

// --- SCROLL PROGRSS TRACKER ---
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercentage = Math.round((scrollTop / docHeight) * 100);

  // Pad scroll percent to 3 digits (e.g. 024%)
  const formattedPercent = String(scrollPercentage).padStart(3, '0') + '%';
  scrollPercentText.innerText = formattedPercent;
  scrollProgressBar.style.width = `${scrollPercentage}%`;

  // Update navigation links highlighting
  const sections = document.querySelectorAll('.content-section');
  let currentSectionIdx = 0;
  sections.forEach((sec, idx) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
      currentSectionIdx = idx;
    }
  });

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link, idx) => {
    if (idx === currentSectionIdx) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// Mock console booting logs
setTimeout(() => updateTelemetryLog('Configuring orbital light vectors...'), 1000);
setTimeout(() => updateTelemetryLog('Synchronizing scroll hooks...'), 2500);
setTimeout(() => updateTelemetryLog('Neural interface stable.'), 4000);

// --- RENDERING LOOP ---
function animate() {
  requestAnimationFrame(animate);
  time += 0.005;

  // Base rotation of core elements
  if (quantumCoreGroup) {
    const coreData = quantumCoreGroup.userData;
    
    // Core spin
    coreData.inner.rotation.y += 0.008;
    coreData.inner.rotation.x += 0.003;

    coreData.outer.rotation.y -= 0.005;
    coreData.outer.rotation.x -= 0.002;

    coreData.ring1.rotation.z += 0.002;
    coreData.ring2.rotation.z -= 0.003;

    // Apply mouse parallax rotation smoothly
    quantumCoreGroup.rotation.x += (targetCoreRotationX - quantumCoreGroup.rotation.x) * 0.05;
    quantumCoreGroup.rotation.y += (targetCoreRotationY - quantumCoreGroup.rotation.y) * 0.05;
  }

  // Animate background star particles floating
  if (particleSystem) {
    particleSystem.rotation.y = time * 0.15;
    // Add small cursor sway
    particleSystem.position.x = mouse.x * 0.5;
    particleSystem.position.y = mouse.y * 0.5;
  }

  renderer.render(scene, camera);
}

// --- RUN INITIALIZATION ---
initWebGL();
animate();

// Initialize ScrollTrigger-linked 3D transitions after scene is set up
initScrollAnimations(quantumCoreGroup, camera);
