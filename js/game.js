// ==========================================
// BLOCK QUEST 3D — Game Engine
// Roblox-style 3D Obby Platformer
// ==========================================

import * as THREE from 'three';

// ---- CONFIGURATION ----

const CONFIG = {
  gravity: -35,
  jumpForce: 14,
  moveSpeed: 9,
  airControl: 0.55,
  groundFriction: 0.88,
  cameraDistance: 12,
  cameraHeight: 6,
  cameraSmooth: 0.08,
  coyoteTime: 0.12,    // forgiving jump window
  jumpBuffer: 0.15,    // pre-jump buffer
  playerSize: { w: 0.8, h: 1.8, d: 0.8 },
  fallLimit: -30,
  respawnHeight: 3,
  maxLives: 3,
  gemRotateSpeed: 2.5,
  gemBobSpeed: 1.8,
  gemBobHeight: 0.3,
  portalRotateSpeed: 1.2,
};

// ---- LEVEL DATA ----

const LEVELS = [
  {
    id: 1,
    name: 'Zelený Svět',
    skyTop: 0x87CEEB,
    skyBot: 0xE0F7FA,
    fogColor: 0xB2EBF2,
    fogNear: 40,
    fogFar: 120,
    ambientColor: 0xffffff,
    ambientIntensity: 0.6,
    dirColor: 0xfff4e0,
    dirIntensity: 0.9,
    platforms: [
      // start area
      { x: 0, y: 0, z: 0, w: 6, h: 1, d: 6, color: 0x55efc4, checkpoint: true },
      { x: 0, y: 0, z: -8, w: 4, h: 1, d: 4, color: 0x00b894 },
      { x: 3, y: 1, z: -15, w: 3, h: 1, d: 3, color: 0x00cec9 },
      { x: -2, y: 2, z: -22, w: 3.5, h: 1, d: 3, color: 0x55efc4 },
      { x: 2, y: 3, z: -29, w: 3, h: 1, d: 3, color: 0x81ecec, checkpoint: true },
      // moving section
      { x: -3, y: 4, z: -36, w: 3, h: 1, d: 3, color: 0xfdcb6e, move: 'x', range: 5, speed: 1.2 },
      { x: 4, y: 5, z: -43, w: 2.5, h: 1, d: 2.5, color: 0xffeaa7 },
      { x: 0, y: 6, z: -49, w: 3, h: 1, d: 3, color: 0x55efc4, move: 'y', range: 3, speed: 0.8 },
      { x: -4, y: 7, z: -55, w: 3, h: 1, d: 3, color: 0x00b894, checkpoint: true },
      // final run
      { x: 0, y: 7, z: -62, w: 2.5, h: 1, d: 2.5, color: 0x81ecec },
      { x: 4, y: 8, z: -68, w: 2.5, h: 1, d: 2.5, color: 0x55efc4 },
      { x: 0, y: 9, z: -74, w: 3, h: 1, d: 3, color: 0x00cec9 },
      { x: -3, y: 10, z: -80, w: 5, h: 1, d: 5, color: 0x55efc4, portal: true },
    ],
    gems: [
      { x: 0, y: 2, z: -8 },
      { x: 3, y: 3.5, z: -15 },
      { x: -2, y: 4.5, z: -22 },
      { x: 2, y: 5, z: -29 },
      { x: -3, y: 6.5, z: -36 },
      { x: 4, y: 7, z: -43 },
      { x: 0, y: 9, z: -49 },
      { x: -4, y: 9, z: -55 },
      { x: 4, y: 10.5, z: -68 },
      { x: 0, y: 11.5, z: -74 },
    ],
    obstacles: [
      { type: 'spinner', x: 0, y: 1.3, z: -8, radius: 2.5, speed: 1.5 },
      { type: 'spinner', x: 2, y: 5, z: -29, radius: 2, speed: 2 },
    ],
    parTime: 60,
  },
  {
    id: 2,
    name: 'Ledový Labyrint',
    skyTop: 0x4a69bd,
    skyBot: 0xdfe6e9,
    fogColor: 0xc8d6e5,
    fogNear: 35,
    fogFar: 100,
    ambientColor: 0xd1d8e0,
    ambientIntensity: 0.7,
    dirColor: 0xe8ecf1,
    dirIntensity: 0.8,
    platforms: [
      { x: 0, y: 0, z: 0, w: 5, h: 1, d: 5, color: 0x74b9ff, checkpoint: true, slippery: true },
      { x: -4, y: 1, z: -8, w: 3, h: 1, d: 3, color: 0xa29bfe, slippery: true },
      { x: 2, y: 2.5, z: -14, w: 2.5, h: 1, d: 2.5, color: 0x81ecec, slippery: true },
      { x: -1, y: 3.5, z: -20, w: 3, h: 1, d: 3, color: 0x74b9ff, crumble: true },
      { x: 4, y: 4, z: -26, w: 3, h: 1, d: 3, color: 0xa29bfe, checkpoint: true },
      { x: 0, y: 5, z: -32, w: 2.5, h: 1, d: 2.5, color: 0x81ecec, move: 'x', range: 6, speed: 1.5, slippery: true },
      { x: -5, y: 6, z: -38, w: 2.5, h: 1, d: 2.5, color: 0x74b9ff, crumble: true },
      { x: 0, y: 7, z: -44, w: 3, h: 1, d: 3, color: 0xa29bfe, slippery: true },
      { x: 5, y: 8, z: -50, w: 2.5, h: 1, d: 2.5, color: 0x74b9ff, move: 'z', range: 4, speed: 1.8 },
      { x: 0, y: 9, z: -56, w: 3, h: 1, d: 3, color: 0x81ecec, checkpoint: true },
      { x: -3, y: 10, z: -62, w: 2.5, h: 1, d: 2.5, color: 0xa29bfe, crumble: true },
      { x: 3, y: 11, z: -68, w: 2.5, h: 1, d: 2.5, color: 0x74b9ff },
      { x: 0, y: 12, z: -74, w: 2, h: 1, d: 2, color: 0x81ecec, move: 'y', range: 4, speed: 1.2 },
      { x: 0, y: 14, z: -82, w: 5, h: 1, d: 5, color: 0xa29bfe, portal: true },
    ],
    gems: [
      { x: -4, y: 3, z: -8 },
      { x: 2, y: 4.5, z: -14 },
      { x: -1, y: 5.5, z: -20 },
      { x: 4, y: 6, z: -26 },
      { x: 0, y: 7, z: -32 },
      { x: -5, y: 8, z: -38 },
      { x: 0, y: 9, z: -44 },
      { x: 5, y: 10.5, z: -50 },
      { x: -3, y: 12, z: -62 },
      { x: 3, y: 13, z: -68 },
      { x: 0, y: 15, z: -74 },
      { x: 1, y: 16, z: -82 },
    ],
    obstacles: [
      { type: 'spinner', x: 2, y: 3.8, z: -14, radius: 2, speed: 2 },
      { type: 'spinner', x: 0, y: 8.3, z: -44, radius: 3, speed: 1.8 },
      { type: 'spinner', x: 0, y: 11, z: -56, radius: 2.5, speed: 2.5 },
    ],
    parTime: 90,
  },
  {
    id: 3,
    name: 'Lávový Svět',
    skyTop: 0x2d1b00,
    skyBot: 0xe17055,
    fogColor: 0x8b4513,
    fogNear: 30,
    fogFar: 90,
    ambientColor: 0xff7675,
    ambientIntensity: 0.5,
    dirColor: 0xffbe76,
    dirIntensity: 1.0,
    platforms: [
      { x: 0, y: 0, z: 0, w: 5, h: 1, d: 5, color: 0x636e72, checkpoint: true },
      { x: 3, y: 1, z: -7, w: 2.5, h: 1, d: 2.5, color: 0x2d3436 },
      { x: -2, y: 2, z: -14, w: 2.5, h: 1, d: 2.5, color: 0x636e72, bounce: true },
      { x: 3, y: 5, z: -20, w: 3, h: 1, d: 3, color: 0x2d3436, checkpoint: true },
      { x: -1, y: 6, z: -27, w: 2.5, h: 1, d: 2.5, color: 0x636e72, move: 'x', range: 5, speed: 2 },
      { x: 5, y: 7, z: -33, w: 2, h: 1, d: 2, color: 0x2d3436, crumble: true },
      { x: 0, y: 8, z: -39, w: 2.5, h: 1, d: 2.5, color: 0x636e72, bounce: true },
      { x: -4, y: 11, z: -45, w: 3, h: 1, d: 3, color: 0x2d3436, checkpoint: true },
      { x: 2, y: 12, z: -51, w: 2, h: 1, d: 2, color: 0x636e72, move: 'z', range: 4, speed: 2.5 },
      { x: -2, y: 13, z: -57, w: 2.5, h: 1, d: 2.5, color: 0x2d3436, crumble: true },
      { x: 3, y: 14, z: -63, w: 2, h: 1, d: 2, color: 0x636e72, move: 'y', range: 5, speed: 1.5 },
      { x: -1, y: 16, z: -69, w: 2, h: 1, d: 2, color: 0x2d3436 },
      { x: 0, y: 17, z: -76, w: 2, h: 1, d: 2, color: 0x636e72, bounce: true },
      { x: 0, y: 21, z: -83, w: 6, h: 1, d: 6, color: 0x2d3436, portal: true },
    ],
    gems: [
      { x: 3, y: 3, z: -7 },
      { x: -2, y: 4, z: -14 },
      { x: 3, y: 7, z: -20 },
      { x: -1, y: 8, z: -27 },
      { x: 5, y: 9, z: -33 },
      { x: 0, y: 10.5, z: -39 },
      { x: -4, y: 13, z: -45 },
      { x: 2, y: 14, z: -51 },
      { x: -2, y: 15, z: -57 },
      { x: 3, y: 16.5, z: -63 },
      { x: -1, y: 18, z: -69 },
      { x: 0, y: 20, z: -76 },
      { x: 1, y: 23, z: -83 },
      { x: -1, y: 23, z: -83 },
      { x: 0, y: 23.5, z: -84 },
    ],
    obstacles: [
      { type: 'spinner', x: 3, y: 2.3, z: -7, radius: 2, speed: 2.5 },
      { type: 'spinner', x: 3, y: 6.3, z: -20, radius: 2.5, speed: 2 },
      { type: 'spinner', x: -4, y: 12.3, z: -45, radius: 3, speed: 1.8 },
      { type: 'spinner', x: 0, y: 18.3, z: -76, radius: 2, speed: 3 },
    ],
    parTime: 120,
  },
  {
    id: 4,
    name: 'Neonové Město',
    skyTop: 0x0c0032,
    skyBot: 0x190061,
    fogColor: 0x0c0032,
    fogNear: 35,
    fogFar: 110,
    ambientColor: 0x7c4dff,
    ambientIntensity: 0.4,
    dirColor: 0xe040fb,
    dirIntensity: 0.7,
    platforms: [
      { x: 0, y: 0, z: 0, w: 5, h: 1, d: 5, color: 0x7c4dff, checkpoint: true, emissive: 0x3d1f99 },
      { x: 4, y: 1, z: -8, w: 2.5, h: 1, d: 2.5, color: 0xe040fb, emissive: 0x6a1b9a },
      { x: -3, y: 2.5, z: -15, w: 2.5, h: 1, d: 2.5, color: 0x00e5ff, emissive: 0x006064 },
      { x: 2, y: 4, z: -22, w: 2, h: 1, d: 2, color: 0x76ff03, emissive: 0x33691e, move: 'x', range: 6, speed: 2 },
      { x: -4, y: 5, z: -28, w: 2.5, h: 1, d: 2.5, color: 0xff4081, emissive: 0x880e4f, checkpoint: true },
      { x: 1, y: 6, z: -34, w: 2, h: 1, d: 2, color: 0x7c4dff, crumble: true, emissive: 0x3d1f99 },
      { x: -2, y: 7, z: -40, w: 2, h: 1, d: 2, color: 0xe040fb, emissive: 0x6a1b9a, move: 'z', range: 5, speed: 2.2 },
      { x: 4, y: 8, z: -46, w: 2.5, h: 1, d: 2.5, color: 0x00e5ff, emissive: 0x006064, bounce: true },
      { x: 0, y: 11, z: -52, w: 3, h: 1, d: 3, color: 0x76ff03, emissive: 0x33691e, checkpoint: true },
      { x: -3, y: 12, z: -58, w: 2, h: 1, d: 2, color: 0xff4081, emissive: 0x880e4f, crumble: true },
      { x: 3, y: 13, z: -64, w: 2, h: 1, d: 2, color: 0x7c4dff, emissive: 0x3d1f99, move: 'y', range: 4, speed: 1.5 },
      { x: -1, y: 15, z: -70, w: 2, h: 1, d: 2, color: 0xe040fb, emissive: 0x6a1b9a },
      { x: 2, y: 16, z: -76, w: 2, h: 1, d: 2, color: 0x00e5ff, emissive: 0x006064, bounce: true },
      { x: 0, y: 19, z: -84, w: 5, h: 1, d: 5, color: 0x7c4dff, portal: true, emissive: 0x3d1f99 },
    ],
    gems: [
      { x: 4, y: 3, z: -8 },
      { x: -3, y: 4.5, z: -15 },
      { x: 2, y: 6, z: -22 },
      { x: -4, y: 7, z: -28 },
      { x: 1, y: 8, z: -34 },
      { x: -2, y: 9, z: -40 },
      { x: 4, y: 10.5, z: -46 },
      { x: 0, y: 13, z: -52 },
      { x: -3, y: 14, z: -58 },
      { x: 3, y: 15.5, z: -64 },
      { x: -1, y: 17, z: -70 },
      { x: 2, y: 18.5, z: -76 },
    ],
    obstacles: [
      { type: 'spinner', x: -3, y: 3.8, z: -15, radius: 2, speed: 2.5 },
      { type: 'spinner', x: -4, y: 6.3, z: -28, radius: 2.5, speed: 2 },
      { type: 'spinner', x: 0, y: 12.3, z: -52, radius: 3, speed: 2.8 },
      { type: 'spinner', x: -1, y: 16.3, z: -70, radius: 2, speed: 3 },
    ],
    parTime: 100,
  },
  {
    id: 5,
    name: 'Finální Výzva',
    skyTop: 0x1a0a2e,
    skyBot: 0x6c3483,
    fogColor: 0x2c003e,
    fogNear: 30,
    fogFar: 100,
    ambientColor: 0xbb86fc,
    ambientIntensity: 0.45,
    dirColor: 0xff7043,
    dirIntensity: 0.85,
    platforms: [
      { x: 0, y: 0, z: 0, w: 5, h: 1, d: 5, color: 0xbb86fc, checkpoint: true, emissive: 0x4a148c },
      { x: -3, y: 1.5, z: -7, w: 2, h: 1, d: 2, color: 0xff7043, emissive: 0xbf360c, crumble: true },
      { x: 3, y: 3, z: -13, w: 2, h: 1, d: 2, color: 0x03dac6, emissive: 0x005b4f, bounce: true },
      { x: -1, y: 6, z: -19, w: 2.5, h: 1, d: 2.5, color: 0xbb86fc, emissive: 0x4a148c, move: 'x', range: 7, speed: 2.5 },
      { x: 5, y: 7, z: -25, w: 2, h: 1, d: 2, color: 0xff7043, emissive: 0xbf360c, checkpoint: true },
      { x: 0, y: 8, z: -31, w: 2, h: 1, d: 2, color: 0x03dac6, emissive: 0x005b4f, crumble: true },
      { x: -4, y: 9, z: -37, w: 2, h: 1, d: 2, color: 0xbb86fc, emissive: 0x4a148c, move: 'z', range: 5, speed: 3 },
      { x: 2, y: 10, z: -43, w: 2.5, h: 1, d: 2.5, color: 0xff7043, emissive: 0xbf360c, bounce: true },
      { x: -2, y: 13, z: -49, w: 3, h: 1, d: 3, color: 0x03dac6, emissive: 0x005b4f, checkpoint: true },
      { x: 3, y: 14, z: -55, w: 1.8, h: 1, d: 1.8, color: 0xbb86fc, emissive: 0x4a148c, move: 'y', range: 5, speed: 2 },
      { x: -3, y: 16, z: -61, w: 1.8, h: 1, d: 1.8, color: 0xff7043, emissive: 0xbf360c, crumble: true },
      { x: 1, y: 17, z: -67, w: 2, h: 1, d: 2, color: 0x03dac6, emissive: 0x005b4f, move: 'x', range: 6, speed: 2.8 },
      { x: -2, y: 18, z: -73, w: 1.8, h: 1, d: 1.8, color: 0xbb86fc, emissive: 0x4a148c, bounce: true },
      { x: 2, y: 21, z: -79, w: 2, h: 1, d: 2, color: 0xff7043, emissive: 0xbf360c, crumble: true },
      { x: -1, y: 22, z: -85, w: 2, h: 1, d: 2, color: 0x03dac6, emissive: 0x005b4f, move: 'z', range: 4, speed: 3.5 },
      { x: 0, y: 24, z: -93, w: 7, h: 1, d: 7, color: 0xbb86fc, portal: true, emissive: 0x4a148c },
    ],
    gems: [
      { x: -3, y: 3.5, z: -7 },
      { x: 3, y: 5, z: -13 },
      { x: -1, y: 8, z: -19 },
      { x: 5, y: 9, z: -25 },
      { x: 0, y: 10, z: -31 },
      { x: -4, y: 11, z: -37 },
      { x: 2, y: 12.5, z: -43 },
      { x: -2, y: 15, z: -49 },
      { x: 3, y: 16.5, z: -55 },
      { x: -3, y: 18, z: -61 },
      { x: 1, y: 19, z: -67 },
      { x: -2, y: 21, z: -73 },
      { x: 2, y: 23, z: -79 },
      { x: -1, y: 24, z: -85 },
      { x: 0, y: 26, z: -93 },
    ],
    obstacles: [
      { type: 'spinner', x: 3, y: 4.3, z: -13, radius: 2, speed: 3 },
      { type: 'spinner', x: 5, y: 8.3, z: -25, radius: 2.5, speed: 2.5 },
      { type: 'spinner', x: -2, y: 14.3, z: -49, radius: 3, speed: 2.2 },
      { type: 'spinner', x: 1, y: 18.3, z: -67, radius: 2, speed: 3.5 },
      { type: 'spinner', x: 0, y: 23.3, z: -85, radius: 2.5, speed: 3 },
    ],
    parTime: 150,
  },
];

// ---- AUDIO MANAGER ----

class AudioManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.masterGain = null;
  }

  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.35;
      this.masterGain.connect(this.ctx.destination);
    } catch {
      this.enabled = false;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _tone(freq, dur, type = 'square', vol = 0.5) {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + dur);
  }

  jump() {
    this._tone(400, 0.12, 'square', 0.3);
    setTimeout(() => this._tone(600, 0.08, 'square', 0.2), 40);
  }

  land() {
    this._tone(150, 0.08, 'triangle', 0.3);
  }

  gem() {
    this._tone(800, 0.1, 'sine', 0.4);
    setTimeout(() => this._tone(1200, 0.1, 'sine', 0.3), 60);
    setTimeout(() => this._tone(1600, 0.15, 'sine', 0.2), 120);
  }

  bounce() {
    this._tone(300, 0.1, 'sine', 0.3);
    setTimeout(() => this._tone(500, 0.1, 'sine', 0.3), 50);
    setTimeout(() => this._tone(800, 0.15, 'sine', 0.25), 100);
  }

  die() {
    this._tone(400, 0.15, 'sawtooth', 0.3);
    setTimeout(() => this._tone(300, 0.15, 'sawtooth', 0.25), 100);
    setTimeout(() => this._tone(200, 0.3, 'sawtooth', 0.2), 200);
  }

  checkpoint() {
    this._tone(600, 0.1, 'sine', 0.3);
    setTimeout(() => this._tone(800, 0.1, 'sine', 0.3), 100);
    setTimeout(() => this._tone(1000, 0.2, 'sine', 0.25), 200);
  }

  win() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => {
      setTimeout(() => this._tone(f, 0.25, 'sine', 0.35), i * 120);
    });
  }

  gameOver() {
    const notes = [400, 350, 300, 200];
    notes.forEach((f, i) => {
      setTimeout(() => this._tone(f, 0.25, 'sawtooth', 0.25), i * 150);
    });
  }

  click() {
    this._tone(500, 0.06, 'square', 0.2);
  }

  combo() {
    this._tone(1000, 0.08, 'sine', 0.3);
    setTimeout(() => this._tone(1400, 0.12, 'sine', 0.3), 50);
  }
}

// ---- PARTICLE SYSTEM ----

class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
  }

  emit(position, color, count = 12) {
    for (let i = 0; i < count; i++) {
      const size = 0.1 + Math.random() * 0.2;
      const geo = new THREE.BoxGeometry(size, size, size);
      const mat = new THREE.MeshBasicMaterial({ color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(position);
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 8,
          Math.random() * 8 + 2,
          (Math.random() - 0.5) * 8,
        ),
        life: 1.0,
        decay: 1.5 + Math.random() * 1.5,
      });
    }
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= p.decay * dt;
      p.vel.y += CONFIG.gravity * 0.3 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += 5 * dt;
      p.mesh.rotation.z += 3 * dt;
      p.mesh.scale.setScalar(Math.max(0, p.life));
      p.mesh.material.opacity = Math.max(0, p.life);
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
      }
    }
  }

  clear() {
    this.particles.forEach(p => {
      this.scene.remove(p.mesh);
      p.mesh.geometry.dispose();
      p.mesh.material.dispose();
    });
    this.particles = [];
  }
}

// ---- PLAYER CHARACTER (Roblox-style) ----

class PlayerCharacter {
  constructor(scene) {
    this.group = new THREE.Group();
    this.buildBody();
    scene.add(this.group);
    this.walkCycle = 0;
  }

  buildBody() {
    const bodyMat = new THREE.MeshLambertMaterial({ color: 0x4a90d9 });
    const skinMat = new THREE.MeshLambertMaterial({ color: 0xffcc99 });
    const pantsColor = new THREE.MeshLambertMaterial({ color: 0x2d3436 });
    const shoeMat = new THREE.MeshLambertMaterial({ color: 0x636e72 });

    // Head
    this.head = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
      skinMat,
    );
    this.head.position.y = 1.45;
    this.head.castShadow = true;
    this.group.add(this.head);

    // Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x222222 });
    const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    [-0.15, 0.15].forEach(x => {
      const eyeWhite = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.05), eyeWhiteMat);
      eyeWhite.position.set(x, 1.5, 0.36);
      this.group.add(eyeWhite);

      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.06), eyeMat);
      eye.position.set(x, 1.48, 0.38);
      this.group.add(eye);
    });

    // Smile
    const smile = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.05), eyeMat);
    smile.position.set(0, 1.32, 0.36);
    this.group.add(smile);

    // Torso
    this.torso = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.8, 0.5),
      bodyMat,
    );
    this.torso.position.y = 0.8;
    this.torso.castShadow = true;
    this.group.add(this.torso);

    // Left Arm
    this.leftArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.75, 0.3),
      bodyMat,
    );
    this.leftArm.position.set(-0.55, 0.8, 0);
    this.leftArm.castShadow = true;
    this.group.add(this.leftArm);

    // Right Arm
    this.rightArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.75, 0.3),
      bodyMat,
    );
    this.rightArm.position.set(0.55, 0.8, 0);
    this.rightArm.castShadow = true;
    this.group.add(this.rightArm);

    // Left Leg
    this.leftLeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.65, 0.35),
      pantsColor,
    );
    this.leftLeg.position.set(-0.2, 0.2, 0);
    this.leftLeg.castShadow = true;
    this.group.add(this.leftLeg);

    // Right Leg
    this.rightLeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.65, 0.35),
      pantsColor,
    );
    this.rightLeg.position.set(0.2, 0.2, 0);
    this.rightLeg.castShadow = true;
    this.group.add(this.rightLeg);

    // Shoes
    const shoeGeo = new THREE.BoxGeometry(0.36, 0.15, 0.45);
    this.leftShoe = new THREE.Mesh(shoeGeo, shoeMat);
    this.leftShoe.position.set(-0.2, -0.05, 0.05);
    this.group.add(this.leftShoe);

    this.rightShoe = new THREE.Mesh(shoeGeo.clone(), shoeMat);
    this.rightShoe.position.set(0.2, -0.05, 0.05);
    this.group.add(this.rightShoe);
  }

  animate(dt, isMoving, isGrounded) {
    if (isMoving && isGrounded) {
      this.walkCycle += dt * 12;
      const swing = Math.sin(this.walkCycle) * 0.6;
      this.leftArm.rotation.x = swing;
      this.rightArm.rotation.x = -swing;
      this.leftLeg.rotation.x = -swing * 0.7;
      this.rightLeg.rotation.x = swing * 0.7;
      this.leftShoe.rotation.x = -swing * 0.7;
      this.rightShoe.rotation.x = swing * 0.7;
    } else if (!isGrounded) {
      // Jumping pose
      this.leftArm.rotation.x = -1.0;
      this.rightArm.rotation.x = -1.0;
      this.leftLeg.rotation.x = 0.3;
      this.rightLeg.rotation.x = 0.3;
    } else {
      // Idle
      this.walkCycle = 0;
      this.leftArm.rotation.x *= 0.85;
      this.rightArm.rotation.x *= 0.85;
      this.leftLeg.rotation.x *= 0.85;
      this.rightLeg.rotation.x *= 0.85;
      this.leftShoe.rotation.x *= 0.85;
      this.rightShoe.rotation.x *= 0.85;
      // Gentle breathing
      this.torso.scale.y = 1 + Math.sin(Date.now() * 0.003) * 0.02;
    }
  }

  setPosition(x, y, z) {
    this.group.position.set(x, y, z);
  }

  dispose() {
    this.group.traverse(child => {
      if (child.isMesh) {
        child.geometry.dispose();
        child.material.dispose();
      }
    });
  }
}

// ---- TOUCH CONTROLS ----

class TouchControls {
  constructor() {
    this.active = false;
    this.moveX = 0;
    this.moveZ = 0;
    this.jumpPressed = false;
    this.cameraTouch = null;
    this.cameraDeltaX = 0;
    this.cameraDeltaY = 0;
    this._joystickTouchId = null;

    this.joystickBase = document.getElementById('joystick-base');
    this.joystickStick = document.getElementById('joystick-stick');
    this.btnJump = document.getElementById('btn-jump');
    this.touchEl = document.getElementById('touch-controls');
    this.canvas = document.getElementById('game-canvas');

    this._setupJoystick();
    this._setupJump();
    this._setupCamera();
  }

  show() {
    this.active = true;
    this.touchEl.classList.remove('hidden');
  }

  hide() {
    this.active = false;
    this.touchEl.classList.add('hidden');
  }

  _setupJoystick() {
    const zone = document.getElementById('joystick-zone');
    const base = this.joystickBase;
    const stick = this.joystickStick;
    const maxDist = 36;

    const getCenter = () => {
      const r = base.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    };

    const handleMove = (cx, cy) => {
      const center = getCenter();
      let dx = cx - center.x;
      let dy = cy - center.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
      }
      stick.style.transform = `translate(${dx}px, ${dy}px)`;
      this.moveX = dx / maxDist;
      this.moveZ = dy / maxDist;
    };

    zone.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (this._joystickTouchId !== null) return;
      const t = e.changedTouches[0];
      this._joystickTouchId = t.identifier;
      handleMove(t.clientX, t.clientY);
    }, { passive: false });

    zone.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        if (t.identifier === this._joystickTouchId) {
          handleMove(t.clientX, t.clientY);
          break;
        }
      }
    }, { passive: false });

    const endJoystick = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this._joystickTouchId) {
          this._joystickTouchId = null;
          stick.style.transform = 'translate(0, 0)';
          this.moveX = 0;
          this.moveZ = 0;
          break;
        }
      }
    };

    zone.addEventListener('touchend', endJoystick, { passive: false });
    zone.addEventListener('touchcancel', endJoystick, { passive: false });
  }

  _setupJump() {
    this.btnJump.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.jumpPressed = true;
    }, { passive: false });

    this.btnJump.addEventListener('touchend', (e) => {
      e.preventDefault();
      this.jumpPressed = false;
    }, { passive: false });
  }

  _setupCamera() {
    let lastX = 0;
    let lastY = 0;
    let touchId = null;

    this.canvas.addEventListener('touchstart', (e) => {
      // Only use touches that aren't on UI elements
      if (touchId !== null) return;
      const t = e.changedTouches[0];
      // Skip if on joystick or jump button area
      const x = t.clientX;
      const w = window.innerWidth;
      if (x < w * 0.35 || x > w * 0.72) return; // middle area only for camera
      touchId = t.identifier;
      lastX = t.clientX;
      lastY = t.clientY;
    }, { passive: true });

    this.canvas.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === touchId) {
          this.cameraDeltaX += (t.clientX - lastX) * 0.005;
          this.cameraDeltaY += (t.clientY - lastY) * 0.003;
          lastX = t.clientX;
          lastY = t.clientY;
          break;
        }
      }
    }, { passive: true });

    const endCamera = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === touchId) {
          touchId = null;
          break;
        }
      }
    };

    this.canvas.addEventListener('touchend', endCamera, { passive: true });
    this.canvas.addEventListener('touchcancel', endCamera, { passive: true });
  }

  consumeJump() {
    if (this.jumpPressed) {
      this.jumpPressed = false;
      return true;
    }
    return false;
  }

  consumeCamera() {
    const dx = this.cameraDeltaX;
    const dy = this.cameraDeltaY;
    this.cameraDeltaX = 0;
    this.cameraDeltaY = 0;
    return { dx, dy };
  }
}

// ---- MAIN GAME ----

class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.state = 'loading'; // loading, menu, playing, paused, levelComplete, gameOver
    this.currentLevel = 0;
    this.lives = CONFIG.maxLives;
    this.gems = 0;
    this.totalGems = 0;
    this.time = 0;
    this.score = 0;

    // Player physics
    this.playerPos = new THREE.Vector3();
    this.playerVel = new THREE.Vector3();
    this.isGrounded = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.wasGrounded = false;

    // Camera
    this.cameraAngleH = 0;
    this.cameraAngleV = 0.3;

    // Input
    this.keys = {};
    this.mouseDown = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;

    // Level objects
    this.platformMeshes = [];
    this.platformData = [];
    this.gemMeshes = [];
    this.gemCollected = [];
    this.obstacleMeshes = [];
    this.obstacleData = [];
    this.portalMesh = null;
    this.checkpoints = [];
    this.lastCheckpoint = new THREE.Vector3(0, CONFIG.respawnHeight, 0);

    // Combo system
    this.comboCount = 0;
    this.comboTimer = 0;

    // Save data
    this.saveData = this._loadSave();

    // Detect touch device
    this.isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

    // Init systems
    this.audio = new AudioManager();
    this.touchControls = new TouchControls();

    this._setupRenderer();
    this._setupInput();
    this._setupUI();
    this._startLoading();
  }

  _loadSave() {
    try {
      const raw = localStorage.getItem('blockquest_save');
      if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return { unlockedLevel: 1, totalGems: 0, bestScores: {}, bestTimes: {}, stars: {} };
  }

  _save() {
    try {
      localStorage.setItem('blockquest_save', JSON.stringify(this.saveData));
    } catch { /* ignore */ }
  }

  _setupRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 200);

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  _setupInput() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'Space') e.preventDefault();
      if (e.code === 'Escape' && this.state === 'playing') this.pause();
    });
    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    // Mouse camera control
    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0 || e.button === 2) {
        this.mouseDown = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });
    window.addEventListener('mouseup', () => { this.mouseDown = false; });
    window.addEventListener('mousemove', (e) => {
      if (this.mouseDown && this.state === 'playing') {
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        this.cameraAngleH -= dx * 0.005;
        this.cameraAngleV = Math.max(-0.3, Math.min(1.2, this.cameraAngleV + dy * 0.003));
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _setupUI() {
    // Menu buttons
    document.getElementById('btn-play').onclick = () => this._startGame();
    document.getElementById('btn-levels').onclick = () => this._showLevelSelect();
    document.getElementById('btn-how').onclick = () => this._showScreen('how-to-play');
    document.getElementById('btn-back-levels').onclick = () => this._showScreen('main-menu');
    document.getElementById('btn-back-how').onclick = () => this._showScreen('main-menu');

    // Game buttons
    document.getElementById('btn-pause').onclick = () => this.pause();
    document.getElementById('btn-resume').onclick = () => this.resume();
    document.getElementById('btn-restart').onclick = () => this._restartLevel();
    document.getElementById('btn-quit-pause').onclick = () => this._quitToMenu();
    document.getElementById('btn-next-level').onclick = () => this._nextLevel();
    document.getElementById('btn-replay').onclick = () => this._restartLevel();
    document.getElementById('btn-quit-win').onclick = () => this._quitToMenu();
    document.getElementById('btn-retry').onclick = () => this._restartLevel();
    document.getElementById('btn-quit-over').onclick = () => this._quitToMenu();
  }

  _showScreen(id) {
    this.audio.click();
    ['main-menu', 'level-select', 'how-to-play', 'pause-menu', 'level-complete', 'game-over'].forEach(s => {
      document.getElementById(s).classList.add('hidden');
    });
    if (id) document.getElementById(id).classList.remove('hidden');
  }

  _startLoading() {
    const bar = document.getElementById('loading-bar');
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5 + Math.random() * 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          document.getElementById('loading-screen').style.display = 'none';
          this._showMenu();
        }, 400);
      }
      bar.style.width = progress + '%';
    }, 80);
  }

  _showMenu() {
    this.state = 'menu';
    this._showScreen('main-menu');
    document.getElementById('hud').classList.add('hidden');
    this.touchControls.hide();

    // Update stats
    document.getElementById('total-gems').textContent = this.saveData.totalGems;
    const allScores = Object.values(this.saveData.bestScores);
    document.getElementById('best-score').textContent = allScores.length > 0 ? Math.max(...allScores) : 0;

    // Animate background
    this._menuAnimate();
  }

  _menuAnimate() {
    if (this.state !== 'menu') return;
    this.renderer.setAnimationLoop(null);
    // Show a simple animated bg
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1a1a2e);
    this.renderer.render(this.scene, this.camera);
  }

  _showLevelSelect() {
    this.audio.click();
    this._showScreen('level-select');
    const grid = document.getElementById('level-grid');
    grid.innerHTML = '';

    LEVELS.forEach((level, i) => {
      const card = document.createElement('div');
      card.className = 'level-card';
      const unlocked = (i + 1) <= this.saveData.unlockedLevel;
      if (!unlocked) card.classList.add('locked');

      const stars = this.saveData.stars[level.id] || 0;
      const starStr = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);

      card.innerHTML = `
        <div class="level-num">${unlocked ? level.id : '🔒'}</div>
        <div class="level-name">${level.name}</div>
        <div class="level-stars">${unlocked ? starStr : ''}</div>
      `;

      if (unlocked) {
        card.onclick = () => {
          this.currentLevel = i;
          this._startGame();
        };
      }

      grid.appendChild(card);
    });
  }

  _startGame() {
    this.audio.init();
    this.audio.resume();
    this.audio.click();
    this._showScreen(null);
    this.lives = CONFIG.maxLives;
    this._loadLevel(this.currentLevel);
    this.state = 'playing';
    document.getElementById('hud').classList.remove('hidden');
    if (this.isTouchDevice) this.touchControls.show();
    this._gameLoop();
  }

  _loadLevel(index) {
    const level = LEVELS[index];
    if (!level) return;

    // Clean up old scene
    this._cleanScene();

    this.scene = new THREE.Scene();
    this.particles = new ParticleSystem(this.scene);

    // Sky gradient
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 2;
    skyCanvas.height = 256;
    const ctx = skyCanvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#' + level.skyTop.toString(16).padStart(6, '0'));
    gradient.addColorStop(1, '#' + level.skyBot.toString(16).padStart(6, '0'));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 2, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    this.scene.background = skyTex;

    // Fog
    this.scene.fog = new THREE.Fog(level.fogColor, level.fogNear, level.fogFar);

    // Lights
    const ambient = new THREE.AmbientLight(level.ambientColor, level.ambientIntensity);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(level.dirColor, level.dirIntensity);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 80;
    dirLight.shadow.camera.left = -30;
    dirLight.shadow.camera.right = 30;
    dirLight.shadow.camera.top = 30;
    dirLight.shadow.camera.bottom = -10;
    this.scene.add(dirLight);
    this.dirLight = dirLight;

    // Hemisphere light for ambient variation
    const hemiLight = new THREE.HemisphereLight(level.skyTop, 0x444444, 0.3);
    this.scene.add(hemiLight);

    // Build platforms
    this.platformMeshes = [];
    this.platformData = [];
    this.checkpoints = [];
    this.portalMesh = null;

    level.platforms.forEach((p, idx) => {
      const geo = new THREE.BoxGeometry(p.w, p.h, p.d);
      const mat = new THREE.MeshLambertMaterial({
        color: p.color,
        emissive: p.emissive || 0x000000,
        emissiveIntensity: p.emissive ? 0.3 : 0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(p.x, p.y, p.z);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      this.scene.add(mesh);
      this.platformMeshes.push(mesh);
      this.platformData.push({
        ...p,
        origX: p.x,
        origY: p.y,
        origZ: p.z,
        crumbling: false,
        crumbleTimer: 0,
        fallen: false,
        idx,
      });

      // Checkpoint marker
      if (p.checkpoint) {
        this.checkpoints.push(new THREE.Vector3(p.x, p.y + CONFIG.respawnHeight, p.z));
        // Flag pole
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.05, 2.5, 8),
          new THREE.MeshLambertMaterial({ color: 0xaaaaaa }),
        );
        pole.position.set(p.x + p.w / 2 - 0.3, p.y + 1.75, p.z);
        this.scene.add(pole);

        const flag = new THREE.Mesh(
          new THREE.BoxGeometry(0.6, 0.35, 0.05),
          new THREE.MeshLambertMaterial({ color: 0x00b894 }),
        );
        flag.position.set(p.x + p.w / 2, p.y + 2.7, p.z);
        this.scene.add(flag);
      }

      // Portal
      if (p.portal) {
        const portalGeo = new THREE.TorusGeometry(1.5, 0.25, 16, 32);
        const portalMat = new THREE.MeshBasicMaterial({
          color: 0x6c5ce7,
          transparent: true,
          opacity: 0.8,
        });
        this.portalMesh = new THREE.Mesh(portalGeo, portalMat);
        this.portalMesh.position.set(p.x, p.y + 2.5, p.z);
        this.portalMesh.rotation.x = Math.PI * 0.1;
        this.scene.add(this.portalMesh);

        // Portal glow
        const glowGeo = new THREE.SphereGeometry(1.2, 16, 16);
        const glowMat = new THREE.MeshBasicMaterial({
          color: 0xa29bfe,
          transparent: true,
          opacity: 0.15,
        });
        const glow = new THREE.Mesh(glowGeo, glowMat);
        glow.position.copy(this.portalMesh.position);
        this.scene.add(glow);
        this.portalGlow = glow;
      }
    });

    // Build gems
    this.gemMeshes = [];
    this.gemCollected = [];

    level.gems.forEach((g) => {
      const gemGroup = new THREE.Group();

      // Diamond shape
      const topGeo = new THREE.ConeGeometry(0.35, 0.35, 6);
      const botGeo = new THREE.ConeGeometry(0.35, 0.2, 6);
      const gemMat = new THREE.MeshPhongMaterial({
        color: 0x00e5ff,
        emissive: 0x00838f,
        emissiveIntensity: 0.5,
        shininess: 100,
        transparent: true,
        opacity: 0.85,
      });

      const top = new THREE.Mesh(topGeo, gemMat);
      top.position.y = 0.1;
      gemGroup.add(top);

      const bot = new THREE.Mesh(botGeo, gemMat);
      bot.rotation.x = Math.PI;
      bot.position.y = -0.1;
      gemGroup.add(bot);

      gemGroup.position.set(g.x, g.y + 1, g.z);
      this.scene.add(gemGroup);
      this.gemMeshes.push(gemGroup);
      this.gemCollected.push(false);
    });

    // Build obstacles
    this.obstacleMeshes = [];
    this.obstacleData = [];

    level.obstacles.forEach((o) => {
      if (o.type === 'spinner') {
        const group = new THREE.Group();
        group.position.set(o.x, o.y, o.z);

        const barGeo = new THREE.BoxGeometry(o.radius * 2, 0.4, 0.4);
        const barMat = new THREE.MeshLambertMaterial({ color: 0xe17055 });
        const bar = new THREE.Mesh(barGeo, barMat);
        bar.castShadow = true;
        group.add(bar);

        // End caps
        [-1, 1].forEach(dir => {
          const cap = new THREE.Mesh(
            new THREE.SphereGeometry(0.3, 8, 8),
            new THREE.MeshLambertMaterial({ color: 0xd63031 }),
          );
          cap.position.x = dir * o.radius;
          group.add(cap);
        });

        this.scene.add(group);
        this.obstacleMeshes.push(group);
        this.obstacleData.push(o);
      }
    });

    // Decorative clouds / floating blocks
    for (let i = 0; i < 25; i++) {
      const size = 1 + Math.random() * 3;
      const cloudGeo = new THREE.BoxGeometry(size, size * 0.3, size * 0.8);
      const cloudMat = new THREE.MeshLambertMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.15 + Math.random() * 0.15,
      });
      const cloud = new THREE.Mesh(cloudGeo, cloudMat);
      cloud.position.set(
        (Math.random() - 0.5) * 80,
        15 + Math.random() * 25,
        (Math.random() - 0.5) * 120 - 40,
      );
      this.scene.add(cloud);
    }

    // Player
    this.playerChar = new PlayerCharacter(this.scene);
    this.playerPos.set(0, CONFIG.respawnHeight, 0);
    this.playerVel.set(0, 0, 0);
    this.isGrounded = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.lastCheckpoint.set(0, CONFIG.respawnHeight, 0);

    // Reset state
    this.gems = 0;
    this.totalGems = level.gems.length;
    this.time = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.cameraAngleH = 0;
    this.cameraAngleV = 0.3;

    // Update HUD
    this._updateHUD();
    document.getElementById('hud-level').textContent = `Level ${level.id}`;
    document.getElementById('hud-level-name').textContent = level.name;
    document.getElementById('hud-gems-total').textContent = this.totalGems;
  }

  _cleanScene() {
    if (this.particles) this.particles.clear();
    if (this.playerChar) this.playerChar.dispose();
    if (this.scene) {
      this.scene.traverse(child => {
        if (child.isMesh) {
          child.geometry.dispose();
          if (child.material.map) child.material.map.dispose();
          child.material.dispose();
        }
      });
    }
    this.platformMeshes = [];
    this.platformData = [];
    this.gemMeshes = [];
    this.obstacleMeshes = [];
    this.obstacleData = [];
  }

  _gameLoop() {
    let lastTime = performance.now();

    const loop = (now) => {
      if (this.state !== 'playing') {
        this.renderer.render(this.scene, this.camera);
        if (this.state === 'paused' || this.state === 'levelComplete' || this.state === 'gameOver') {
          requestAnimationFrame(loop);
        }
        return;
      }

      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(rawDt, 0.05); // cap at 50ms
      lastTime = now;

      this.time += dt;

      this._updateInput(dt);
      this._updatePhysics(dt);
      this._updatePlatforms(dt);
      this._updateGems(dt);
      this._updateObstacles(dt);
      this._updatePortal(dt);
      this._updateParticles(dt);
      this._updateCamera(dt);
      this._updateHUD();
      this._updateCombo(dt);

      // Player animation
      const isMoving = Math.abs(this.playerVel.x) > 0.5 || Math.abs(this.playerVel.z) > 0.5;
      this.playerChar.animate(dt, isMoving, this.isGrounded);

      // Update shadow camera to follow player
      if (this.dirLight) {
        this.dirLight.position.set(
          this.playerPos.x + 10,
          this.playerPos.y + 20,
          this.playerPos.z + 10,
        );
        this.dirLight.target.position.copy(this.playerPos);
        this.dirLight.target.updateMatrixWorld();
      }

      this.renderer.render(this.scene, this.camera);
      requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);
  }

  _updateInput(dt) {
    let inputX = 0;
    let inputZ = 0;

    // Keyboard
    if (this.keys['KeyW'] || this.keys['ArrowUp']) inputZ = -1;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) inputZ = 1;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) inputX = -1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) inputX = 1;

    // Touch joystick
    if (this.isTouchDevice && this.touchControls.active) {
      inputX += this.touchControls.moveX;
      inputZ += this.touchControls.moveZ;
    }

    // Normalize
    const len = Math.sqrt(inputX * inputX + inputZ * inputZ);
    if (len > 1) {
      inputX /= len;
      inputZ /= len;
    }

    // Rotate input by camera angle
    const cos = Math.cos(this.cameraAngleH);
    const sin = Math.sin(this.cameraAngleH);
    const worldX = inputX * cos - inputZ * sin;
    const worldZ = inputX * sin + inputZ * cos;

    // Apply movement
    const speed = CONFIG.moveSpeed;
    const control = this.isGrounded ? 1.0 : CONFIG.airControl;

    this.playerVel.x += worldX * speed * control * dt * 15;
    this.playerVel.z += worldZ * speed * control * dt * 15;

    // Face direction of movement
    if (len > 0.1) {
      const targetAngle = Math.atan2(worldX, worldZ);
      const current = this.playerChar.group.rotation.y;
      let diff = targetAngle - current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerChar.group.rotation.y += diff * 0.15;
    }

    // Jump
    const jumpInput = this.keys['Space'] || (this.isTouchDevice && this.touchControls.consumeJump());

    if (jumpInput) {
      this.jumpBufferTimer = CONFIG.jumpBuffer;
    }

    // Touch camera
    if (this.isTouchDevice) {
      const cam = this.touchControls.consumeCamera();
      this.cameraAngleH -= cam.dx;
      this.cameraAngleV = Math.max(-0.3, Math.min(1.2, this.cameraAngleV + cam.dy));
    }
  }

  _updatePhysics(dt) {
    // Gravity
    this.playerVel.y += CONFIG.gravity * dt;

    // Ground friction
    if (this.isGrounded) {
      // Check if on slippery platform
      const onSlippery = this._isOnSlipperyPlatform();
      const friction = onSlippery ? 0.97 : CONFIG.groundFriction;
      this.playerVel.x *= friction;
      this.playerVel.z *= friction;
    } else {
      this.playerVel.x *= 0.98;
      this.playerVel.z *= 0.98;
    }

    // Coyote time
    if (this.isGrounded) {
      this.coyoteTimer = CONFIG.coyoteTime;
    } else {
      this.coyoteTimer -= dt;
    }

    // Jump (with coyote time and buffer)
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.playerVel.y = CONFIG.jumpForce;
      this.isGrounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.audio.jump();
    }

    this.jumpBufferTimer -= dt;

    // Move
    const newPos = this.playerPos.clone().addScaledVector(this.playerVel, dt);

    // Collision detection with platforms
    this.wasGrounded = this.isGrounded;
    this.isGrounded = false;

    const pw = CONFIG.playerSize.w / 2;
    const ph = CONFIG.playerSize.h;

    for (let i = 0; i < this.platformMeshes.length; i++) {
      const pData = this.platformData[i];
      if (pData.fallen) continue;

      const mesh = this.platformMeshes[i];
      const px = mesh.position.x;
      const py = mesh.position.y;
      const pz = mesh.position.z;
      const hw = pData.w / 2;
      const hh = pData.h / 2;
      const hd = pData.d / 2;

      // AABB collision
      if (
        newPos.x + pw > px - hw &&
        newPos.x - pw < px + hw &&
        newPos.z + pw > pz - hd &&
        newPos.z - pw < pz + hd
      ) {
        // Top collision (landing)
        if (
          this.playerVel.y <= 0 &&
          this.playerPos.y >= py + hh &&
          newPos.y < py + hh + 0.1
        ) {
          newPos.y = py + hh;
          this.isGrounded = true;

          // Bounce platform
          if (pData.bounce && this.playerVel.y < -1) {
            this.playerVel.y = CONFIG.jumpForce * 1.6;
            this.isGrounded = false;
            this.audio.bounce();
            this.particles.emit(
              new THREE.Vector3(newPos.x, py + hh + 0.2, newPos.z),
              0x00b894,
              8,
            );
          } else {
            if (this.playerVel.y < -3 && !this.wasGrounded) {
              this.audio.land();
            }
            this.playerVel.y = 0;
          }

          // Crumble platform
          if (pData.crumble && !pData.crumbling) {
            pData.crumbling = true;
            pData.crumbleTimer = 1.0; // seconds before falling
          }

          // Moving platform: carry player
          if (pData.move) {
            // Platform movement is handled in _updatePlatforms
            // Apply delta position to player
          }
        }
        // Bottom collision
        else if (
          this.playerVel.y > 0 &&
          this.playerPos.y + ph > py - hh &&
          newPos.y + ph >= py - hh &&
          newPos.y < py - hh
        ) {
          newPos.y = py - hh - ph;
          this.playerVel.y = 0;
        }
        // Side collision (push back)
        else if (newPos.y + 0.1 < py + hh && newPos.y + ph > py - hh) {
          // Determine push direction
          const overlapLeft = (newPos.x + pw) - (px - hw);
          const overlapRight = (px + hw) - (newPos.x - pw);
          const overlapFront = (newPos.z + pw) - (pz - hd);
          const overlapBack = (pz + hd) - (newPos.z - pw);

          const minOverlap = Math.min(overlapLeft, overlapRight, overlapFront, overlapBack);

          if (minOverlap === overlapLeft) { newPos.x = px - hw - pw; this.playerVel.x = 0; }
          else if (minOverlap === overlapRight) { newPos.x = px + hw + pw; this.playerVel.x = 0; }
          else if (minOverlap === overlapFront) { newPos.z = pz - hd - pw; this.playerVel.z = 0; }
          else if (minOverlap === overlapBack) { newPos.z = pz + hd + pw; this.playerVel.z = 0; }
        }
      }
    }

    this.playerPos.copy(newPos);

    // Fall death
    if (this.playerPos.y < CONFIG.fallLimit) {
      this._die();
    }

    // Update player visual
    this.playerChar.setPosition(this.playerPos.x, this.playerPos.y, this.playerPos.z);
  }

  _isOnSlipperyPlatform() {
    const pw = CONFIG.playerSize.w / 2;
    for (let i = 0; i < this.platformData.length; i++) {
      const p = this.platformData[i];
      if (!p.slippery || p.fallen) continue;
      const mesh = this.platformMeshes[i];
      const hw = p.w / 2;
      const hd = p.d / 2;
      if (
        this.playerPos.x + pw > mesh.position.x - hw &&
        this.playerPos.x - pw < mesh.position.x + hw &&
        this.playerPos.z + pw > mesh.position.z - hd &&
        this.playerPos.z - pw < mesh.position.z + hd &&
        Math.abs(this.playerPos.y - (mesh.position.y + p.h / 2)) < 0.2
      ) {
        return true;
      }
    }
    return false;
  }

  _updatePlatforms(dt) {
    const t = this.time;

    for (let i = 0; i < this.platformData.length; i++) {
      const p = this.platformData[i];
      const mesh = this.platformMeshes[i];

      // Moving platforms
      if (p.move && !p.fallen) {
        const prevX = mesh.position.x;
        const prevY = mesh.position.y;
        const prevZ = mesh.position.z;

        if (p.move === 'x') {
          mesh.position.x = p.origX + Math.sin(t * p.speed) * p.range;
        } else if (p.move === 'y') {
          mesh.position.y = p.origY + Math.sin(t * p.speed) * p.range;
        } else if (p.move === 'z') {
          mesh.position.z = p.origZ + Math.sin(t * p.speed) * p.range;
        }

        // Carry player if standing on this platform
        if (this.isGrounded) {
          const pw = CONFIG.playerSize.w / 2;
          const hw = p.w / 2;
          const hd = p.d / 2;
          if (
            this.playerPos.x + pw > mesh.position.x - hw &&
            this.playerPos.x - pw < mesh.position.x + hw &&
            this.playerPos.z + pw > mesh.position.z - hd &&
            this.playerPos.z - pw < mesh.position.z + hd &&
            Math.abs(this.playerPos.y - (mesh.position.y + p.h / 2)) < 0.3
          ) {
            this.playerPos.x += mesh.position.x - prevX;
            this.playerPos.y += mesh.position.y - prevY;
            this.playerPos.z += mesh.position.z - prevZ;
          }
        }
      }

      // Crumbling platforms
      if (p.crumbling && !p.fallen) {
        p.crumbleTimer -= dt;
        // Shake
        mesh.position.x = (p.move ? mesh.position.x : p.origX) + (Math.random() - 0.5) * 0.15;
        mesh.position.z = (p.move ? mesh.position.z : p.origZ) + (Math.random() - 0.5) * 0.15;

        if (p.crumbleTimer <= 0) {
          p.fallen = true;
          // Animate fall
          const fallAnim = () => {
            mesh.position.y -= 0.4;
            mesh.material.opacity = Math.max(0, mesh.material.opacity - 0.03);
            mesh.material.transparent = true;
            if (mesh.position.y > -20) {
              requestAnimationFrame(fallAnim);
            } else {
              mesh.visible = false;
            }
          };
          this.particles.emit(mesh.position.clone(), p.color, 8);
          requestAnimationFrame(fallAnim);

          // Respawn after 4 seconds
          setTimeout(() => {
            p.fallen = false;
            p.crumbling = false;
            p.crumbleTimer = 0;
            mesh.position.set(p.origX, p.origY, p.origZ);
            mesh.material.opacity = 1;
            mesh.visible = true;
          }, 4000);
        }
      }
    }
  }

  _updateGems(dt) {
    const t = this.time;
    const pw = CONFIG.playerSize.w / 2 + 0.3; // generous pickup radius

    for (let i = 0; i < this.gemMeshes.length; i++) {
      if (this.gemCollected[i]) continue;

      const gem = this.gemMeshes[i];
      gem.rotation.y += CONFIG.gemRotateSpeed * dt;
      gem.position.y += Math.sin(t * CONFIG.gemBobSpeed + i) * CONFIG.gemBobHeight * dt;

      // Collision check
      const dx = this.playerPos.x - gem.position.x;
      const dy = (this.playerPos.y + 0.9) - gem.position.y;
      const dz = this.playerPos.z - gem.position.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < 1.5) {
        this.gemCollected[i] = true;
        gem.visible = false;
        this.gems++;
        this.audio.gem();
        this.particles.emit(gem.position.clone(), 0x00e5ff, 15);

        // Combo
        this.comboCount++;
        this.comboTimer = 2.0;
        if (this.comboCount >= 2) {
          this._showCombo(this.comboCount);
          this.audio.combo();
        }
      }
    }
  }

  _updateObstacles(dt) {
    const t = this.time;
    const pw = CONFIG.playerSize.w / 2;

    for (let i = 0; i < this.obstacleMeshes.length; i++) {
      const mesh = this.obstacleMeshes[i];
      const data = this.obstacleData[i];

      if (data.type === 'spinner') {
        mesh.rotation.y += data.speed * dt;

        // Check collision with player
        const barLen = data.radius;
        const angle = mesh.rotation.y;
        const cx = data.x;
        const cy = data.y;
        const cz = data.z;

        // Check both ends of the bar
        for (const dir of [-1, 1]) {
          const endX = cx + Math.sin(angle) * barLen * dir;
          const endZ = cz + Math.cos(angle) * barLen * dir;

          const dx = this.playerPos.x - endX;
          const dy = (this.playerPos.y + 0.9) - cy;
          const dz = this.playerPos.z - endZ;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 0.8) {
            this._die();
            return;
          }
        }

        // Check along the bar itself
        for (let f = -1; f <= 1; f += 0.25) {
          const px = cx + Math.sin(angle) * barLen * f;
          const pz = cz + Math.cos(angle) * barLen * f;

          const dx = this.playerPos.x - px;
          const dy = (this.playerPos.y + 0.9) - cy;
          const dz = this.playerPos.z - pz;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 0.6) {
            this._die();
            return;
          }
        }
      }
    }
  }

  _updatePortal(dt) {
    if (!this.portalMesh) return;

    this.portalMesh.rotation.y += CONFIG.portalRotateSpeed * dt;
    this.portalMesh.rotation.z = Math.sin(this.time * 0.5) * 0.1;

    if (this.portalGlow) {
      this.portalGlow.scale.setScalar(1 + Math.sin(this.time * 2) * 0.1);
    }

    // Check if player reached portal
    const dx = this.playerPos.x - this.portalMesh.position.x;
    const dy = (this.playerPos.y + 0.9) - this.portalMesh.position.y;
    const dz = this.playerPos.z - this.portalMesh.position.z;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist < 2.5) {
      this._levelComplete();
    }
  }

  _updateParticles(dt) {
    if (this.particles) {
      this.particles.update(dt);
    }
  }

  _updateCamera(dt) {
    const dist = CONFIG.cameraDistance;
    const height = CONFIG.cameraHeight;

    const targetX = this.playerPos.x + Math.sin(this.cameraAngleH) * dist * Math.cos(this.cameraAngleV);
    const targetY = this.playerPos.y + height + Math.sin(this.cameraAngleV) * dist * 0.5;
    const targetZ = this.playerPos.z + Math.cos(this.cameraAngleH) * dist * Math.cos(this.cameraAngleV);

    this.camera.position.lerp(
      new THREE.Vector3(targetX, targetY, targetZ),
      CONFIG.cameraSmooth * 60 * Math.min(dt, 0.033),
    );
    this.camera.lookAt(
      this.playerPos.x,
      this.playerPos.y + 1.2,
      this.playerPos.z,
    );
  }

  _updateCombo(dt) {
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.comboCount = 0;
      }
    }
  }

  _updateHUD() {
    document.getElementById('hud-gems').textContent = this.gems;
    document.getElementById('hud-lives').textContent = this.lives;

    const minutes = Math.floor(this.time / 60);
    const seconds = Math.floor(this.time % 60);
    document.getElementById('hud-time').textContent =
      `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  _showCombo(count) {
    const el = document.getElementById('combo-notify');
    document.getElementById('combo-text').textContent = `COMBO x${count}! 🔥`;
    el.classList.remove('hidden');
    clearTimeout(this._comboTimeout);
    this._comboTimeout = setTimeout(() => el.classList.add('hidden'), 1200);
  }

  _showCheckpoint() {
    const el = document.getElementById('checkpoint-notify');
    el.classList.remove('hidden');
    clearTimeout(this._checkpointTimeout);
    this._checkpointTimeout = setTimeout(() => el.classList.add('hidden'), 1500);
  }

  _die() {
    this.lives--;
    this.audio.die();
    this.particles.emit(this.playerPos.clone(), 0xe17055, 20);

    if (this.lives <= 0) {
      this.state = 'gameOver';
      this.audio.gameOver();
      this._showScreen('game-over');
      return;
    }

    // Respawn at last checkpoint
    this.playerPos.copy(this.lastCheckpoint);
    this.playerVel.set(0, 0, 0);
    this.isGrounded = false;
    this.playerChar.setPosition(this.playerPos.x, this.playerPos.y, this.playerPos.z);

    // Brief invulnerability visual
    const flash = () => {
      let count = 0;
      const interval = setInterval(() => {
        this.playerChar.group.visible = !this.playerChar.group.visible;
        count++;
        if (count >= 8) {
          clearInterval(interval);
          this.playerChar.group.visible = true;
        }
      }, 100);
    };
    flash();
  }

  _levelComplete() {
    this.state = 'levelComplete';
    this.audio.win();

    const level = LEVELS[this.currentLevel];
    const timeBonus = Math.max(0, level.parTime - this.time);
    const gemBonus = this.gems * 100;
    const comboBonus = this.comboCount * 50;
    const score = Math.floor(gemBonus + timeBonus * 10 + comboBonus);

    // Stars
    let stars = 1;
    if (this.gems >= this.totalGems * 0.6) stars = 2;
    if (this.gems >= this.totalGems && this.time <= level.parTime) stars = 3;

    // Save progress
    this.saveData.totalGems += this.gems;
    if (!this.saveData.bestScores[level.id] || score > this.saveData.bestScores[level.id]) {
      this.saveData.bestScores[level.id] = score;
    }
    if (!this.saveData.bestTimes[level.id] || this.time < this.saveData.bestTimes[level.id]) {
      this.saveData.bestTimes[level.id] = this.time;
    }
    if (!this.saveData.stars[level.id] || stars > this.saveData.stars[level.id]) {
      this.saveData.stars[level.id] = stars;
    }
    if (this.currentLevel + 2 > this.saveData.unlockedLevel) {
      this.saveData.unlockedLevel = Math.min(this.currentLevel + 2, LEVELS.length);
    }
    this._save();

    // Show win screen
    document.getElementById('win-gems').textContent = `${this.gems}/${this.totalGems}`;
    const minutes = Math.floor(this.time / 60);
    const seconds = Math.floor(this.time % 60);
    document.getElementById('win-time').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('win-score').textContent = score;

    const starEls = document.getElementById('win-stars').querySelectorAll('.star');
    starEls.forEach((el, i) => {
      el.classList.toggle('earned', i < stars);
      if (i < stars) {
        el.style.animationDelay = `${i * 0.2}s`;
      }
    });

    // Hide next level button if this was the last level
    const nextBtn = document.getElementById('btn-next-level');
    nextBtn.style.display = this.currentLevel >= LEVELS.length - 1 ? 'none' : 'block';

    this._showScreen('level-complete');
    if (this.isTouchDevice) this.touchControls.hide();

    // Celebration particles
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        if (this.particles) {
          this.particles.emit(
            new THREE.Vector3(
              this.playerPos.x + (Math.random() - 0.5) * 4,
              this.playerPos.y + 2,
              this.playerPos.z + (Math.random() - 0.5) * 4,
            ),
            [0xfdcb6e, 0x6c5ce7, 0x00cec9, 0xe17055, 0x00b894][i % 5],
            10,
          );
        }
      }, i * 200);
    }
  }

  _nextLevel() {
    this.audio.click();
    this.currentLevel++;
    if (this.currentLevel >= LEVELS.length) {
      this._quitToMenu();
      return;
    }
    this._showScreen(null);
    this.lives = CONFIG.maxLives;
    this._loadLevel(this.currentLevel);
    this.state = 'playing';
    document.getElementById('hud').classList.remove('hidden');
    if (this.isTouchDevice) this.touchControls.show();
    this._gameLoop();
  }

  _restartLevel() {
    this.audio.click();
    this._showScreen(null);
    this.lives = CONFIG.maxLives;
    this._loadLevel(this.currentLevel);
    this.state = 'playing';
    document.getElementById('hud').classList.remove('hidden');
    if (this.isTouchDevice) this.touchControls.show();
    this._gameLoop();
  }

  _quitToMenu() {
    this.audio.click();
    this.state = 'menu';
    this.renderer.setAnimationLoop(null);
    this._cleanScene();
    document.getElementById('hud').classList.add('hidden');
    this.touchControls.hide();
    this._showMenu();
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.audio.click();
    this._showScreen('pause-menu');
    if (this.isTouchDevice) this.touchControls.hide();
  }

  resume() {
    if (this.state !== 'paused') return;
    this.audio.click();
    this._showScreen(null);
    this.state = 'playing';
    document.getElementById('hud').classList.remove('hidden');
    if (this.isTouchDevice) this.touchControls.show();
    this._gameLoop();
  }

  // Checkpoint detection (called during physics update)
  _checkCheckpoints() {
    for (const cp of this.checkpoints) {
      const dx = this.playerPos.x - cp.x;
      const dz = this.playerPos.z - cp.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < 3 && Math.abs(this.playerPos.y - cp.y) < 3) {
        if (this.lastCheckpoint.distanceTo(cp) > 1) {
          this.lastCheckpoint.copy(cp);
          this._showCheckpoint();
          this.audio.checkpoint();
        }
      }
    }
  }

  start() {
    // Already started in constructor via _startLoading
  }
}

// ---- PATCH: Add checkpoint checking to physics update ----
const origUpdatePhysics = Game.prototype._updatePhysics;
Game.prototype._updatePhysics = function (dt) {
  origUpdatePhysics.call(this, dt);
  this._checkCheckpoints();
};

// ---- INIT ----
const game = new Game();
