// Web Audio API Synthesizer for AETHERIS Techfest
class TechSynth {
  constructor() {
    this.ctx = null;
    
    // Nodes
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.droneGain = null;
    this.filterNode = null;
    this.lfoNode = null;
    
    this.isMuted = true;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.setupDrone();
      this.initialized = true;
      console.log('TechSynth initialized successfully.');
    } catch (e) {
      console.error('Web Audio API is not supported in this browser.', e);
    }
  }

  setupDrone() {
    if (!this.ctx) return;

    // Create a low pass filter for that warm sci-fi drone
    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(220, this.ctx.currentTime);
    this.filterNode.Q.setValueAtTime(5, this.ctx.currentTime);

    // Master drone gain
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime); // Start silent

    // Drone Oscillator 1 (A1 - 55 Hz, saw wave for rich harmonics)
    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = 'sawtooth';
    this.droneOsc1.frequency.setValueAtTime(55, this.ctx.currentTime);

    // Drone Oscillator 2 (Slightly detuned to 55.4 Hz to create a fat chorus/beating effect)
    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = 'sawtooth';
    this.droneOsc2.frequency.setValueAtTime(55.4, this.ctx.currentTime);

    // Slow LFO to sweep the lowpass filter cutoff frequency, making the space drone "breathe"
    this.lfoNode = this.ctx.createOscillator();
    this.lfoNode.frequency.setValueAtTime(0.08, this.ctx.currentTime); // 0.08 Hz (very slow)
    
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(100, this.ctx.currentTime); // Modulate filter between 120Hz and 320Hz

    // Connections
    this.lfoNode.connect(lfoGain);
    lfoGain.connect(this.filterNode.frequency);

    this.droneOsc1.connect(this.filterNode);
    this.droneOsc2.connect(this.filterNode);
    this.filterNode.connect(this.droneGain);
    this.droneGain.connect(this.ctx.destination);

    // Start oscillators
    this.droneOsc1.start(0);
    this.droneOsc2.start(0);
    this.lfoNode.start(0);
  }

  toggleDrone() {
    if (!this.initialized) {
      this.init();
    }

    // Resume context if suspended (browser security autoplays block)
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isMuted) {
      // Fade in drone to avoid click pop
      this.droneGain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 1.5);
      this.isMuted = false;
    } else {
      // Fade out drone
      this.droneGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);
      this.isMuted = true;
    }
    return !this.isMuted;
  }

  // Quick high-tech bleep for button hover
  playHover() {
    if (!this.initialized || this.isMuted) return;
    if (this.ctx.state === 'suspended') return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Fast frequency sweep down
    osc.frequency.setValueAtTime(880, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(0);
    osc.stop(this.ctx.currentTime + 0.09);
  }

  // Cyber click sound (double click pulse)
  playClick() {
    if (!this.initialized || this.isMuted) return;
    if (this.ctx.state === 'suspended') return;

    const playBleep = (freq, delay, duration) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration + 0.01);
    };

    // Confirm chime (two quick notes: E5 -> B5)
    playBleep(659.25, 0, 0.1); // E5
    playBleep(987.77, 0.08, 0.15); // B5
  }

  // Quantum link success arpeggio for ticket generation
  playSuccess() {
    if (!this.initialized || this.isMuted) return;
    if (this.ctx.state === 'suspended') return;

    // Ascending major pentatonic scale for "positive link" feeling (C5, D5, E5, G5, A5, C6)
    const notes = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
    
    notes.forEach((freq, idx) => {
      const delay = idx * 0.07;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      gain.gain.setValueAtTime(0.06, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + 0.26);
    });
  }
}

export const synth = new TechSynth();
