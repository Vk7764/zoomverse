import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  ZoomIn,
  ZoomOut,
  Compass,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Code2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Layers,
  Eye,
  Atom,
  Globe,
  MousePointerClick,
  Sliders,
} from 'lucide-react';

/**
 * ============================================================================
 * ZOOMVERSE STUDIO — INFINITE CARTOON MICRO-WORLD & PARTICLE DIVE ENGINE
 * ============================================================================
 * Pixar / Kurzgesagt-inspired zero-blur logarithmic magnification explorer.
 * Renders 6 distinct procedural cartoon worlds across 8 nested powers-of-ten
 * layers (1x Macro Landscape -> 100,000,000x Quantum Particle Foam) at 60fps
 * on a high-DPI HTML5 Canvas with bold cel-shaded ink outlines, specular
 * highlights, click-to-dive camera easing, Web Audio harmonic scale-crossing
 * chimes, and a self-contained <ZoomWorld /> JSX & JSON exporter.
 */

const STORAGE_KEY = 'zoomverse_studio_prefs_v1';
const INK = '#0F172A';

/**
 * Physical scale units & nominal magnification labels for the 8 nested tiers
 */
const SCALE_TIERS = [
  { index: 0, magLabel: '1x', unit: '10 m', domain: 'Macro World' },
  { index: 1, magLabel: '10x', unit: '1 m', domain: 'Habitat & Structure' },
  { index: 2, magLabel: '100x', unit: '10 cm', domain: 'Organism & Object' },
  { index: 3, magLabel: '1,000x', unit: '1 mm', domain: 'Micro-Texture' },
  { index: 4, magLabel: '10,000x', unit: '100 µm', domain: 'Cellular & Grain' },
  { index: 5, magLabel: '100,000x', unit: '10 µm', domain: 'Molecular Ring' },
  { index: 6, magLabel: '10,000,000x', unit: '1 nm', domain: 'Atomic & Orbital' },
  { index: 7, magLabel: '100,000,000x', unit: '100 fm', domain: 'Quantum Foam' },
];

/**
 * 6 Playable Procedural Cartoon Worlds with 8 Nested Layers Each
 */
const CARTOON_WORLDS = [
  {
    id: 'coral-reef',
    name: 'Sunny Coral Reef & Abyss',
    shortName: 'Coral Reef',
    tagline: 'Tropical island paradise to bioluminescent quantum photons',
    palette: {
      bgTop: '#0284C7',
      bgBottom: '#06B6D4',
      deepBgTop: '#071329',
      deepBgBottom: '#0D274D',
      primary: '#FB7185',
      secondary: '#FBBF24',
      accent: '#34D399',
      glow: '#38BDF8',
    },
    layers: [
      {
        title: 'Tropical Cartoon Island & Smiling Sun',
        story: 'Warm golden sunbeams dance across turquoise lagoon waves and swaying palm fronds.',
      },
      {
        title: 'Vibrant Coral City',
        story: 'Bustling staghorn reefs and neon tube sponges filter sparkling ocean currents.',
      },
      {
        title: 'Curious Cartoon Clownfish',
        story: 'A bright striped reef explorer darts between anemone tentacles blowing silver bubbles.',
      },
      {
        title: 'Iridescent Fish Scales',
        story: 'Overlapping hydrodynamic Keratin shields shimmer like stained glass in sunlight.',
      },
      {
        title: 'Glowing Diatom Plankton',
        story: 'Microscopic silica star-algae drift like jewel-box lanterns in the water column.',
      },
      {
        title: 'Living Reef Cell & Organelles',
        story: 'Bouncy mitochondria powerhouses and ribosome factories hum inside a marine cell.',
      },
      {
        title: 'Rainbow DNA Double Helix',
        story: 'Color-coded base pairs spiral along a twisting genetic ladder of ocean life.',
      },
      {
        title: 'Quantum Bioluminescent Photons',
        story: 'Excited luciferin wave-packets release pure emerald-cyan light quanta.',
      },
    ],
  },
  {
    id: 'sprinkle-donut',
    name: 'Cosmic Sprinkle Donut',
    shortName: 'Sprinkle Donut',
    tagline: 'Zero-G space diner planet down to fizzy sugar quarks',
    palette: {
      bgTop: '#1E1B4B',
      bgBottom: '#4C1D95',
      deepBgTop: '#140B2E',
      deepBgBottom: '#2E1065',
      primary: '#F472B6',
      secondary: '#FDE047',
      accent: '#38BDF8',
      glow: '#F472B6',
    },
    layers: [
      {
        title: 'Cartoon Space Diner Planet',
        story: 'A retro pastel planetoid orbits amidst ringed milkshake moons and starlight.',
      },
      {
        title: 'Floating Pink-Glazed Donut',
        story: 'Glossy strawberry icing and rainbow confetti sprinkles spin gently in zero gravity.',
      },
      {
        title: 'Giant Rainbow Sugar Crystal',
        story: 'A monumental sucrose prism refracts pastel beams across the frosted crust.',
      },
      {
        title: 'Caramel Lattice Matrix',
        story: 'Golden toasted sugar bridges lock into an amber honeycomb network.',
      },
      {
        title: 'Sucrose Hex-Ring Molecules',
        story: 'Glucose and fructose rings link hands via sweet glycosidic oxygen bonds.',
      },
      {
        title: 'Sweet Carbon Atom Orbitals',
        story: 'Six cheerful electrons whiz around a rosy carbon nucleus at relativistic speed.',
      },
      {
        title: 'Proton-Neutron Core',
        story: 'Ruby protons and golden neutrons huddle tightly under the strong nuclear force.',
      },
      {
        title: 'Fizzy Sugar Quarks',
        story: 'Up and down quarks exchange swirling rainbow gluon ribbons in quantum foam.',
      },
    ],
  },
  {
    id: 'clockwork-treehouse',
    name: 'Clockwork Treehouse',
    shortName: 'Clockwork Oak',
    tagline: 'Giant brass observatory oak to electric spark particles',
    palette: {
      bgTop: '#1E3A5F',
      bgBottom: '#D97706',
      deepBgTop: '#18120B',
      deepBgBottom: '#332211',
      primary: '#F59E0B',
      secondary: '#FB923C',
      accent: '#22D3EE',
      glow: '#FBBF24',
    },
    layers: [
      {
        title: 'Giant Cartoon Oak & Brass Treehouse',
        story: 'An ancient autumn oak cradles a whimsical clockwork observatory in its canopy.',
      },
      {
        title: 'Spinning Copper Gearworks',
        story: 'Precision-milled brass cogs and escapement wheels tick in harmonious synchrony.',
      },
      {
        title: 'Tiny Wind-Up Clockwork Beetle',
        story: 'A pocket-sized mechanical scarab polishes gear teeth with sapphire lens eyes.',
      },
      {
        title: 'Balance Wheel Micro-Spring',
        story: 'A ruby-jeweled hairspring coils and uncoils 28,800 beats every hour.',
      },
      {
        title: 'Crystalline Brass Grain',
        story: 'Interlocking copper-zinc crystal facets shimmer like hammered gold mosaic.',
      },
      {
        title: 'Copper Metallic Lattice',
        story: 'Conductive valence electrons flow freely through a grid of golden copper ions.',
      },
      {
        title: 'Electron Cloud Rings',
        story: 'Concentric quantized energy shells hum with standing electromagnetic waves.',
      },
      {
        title: 'Electric Spark Particles',
        story: 'Virtual photons crackle like tiny lightning bolts inside the quantum field.',
      },
    ],
  },
  {
    id: 'dragon-kingdom',
    name: 'Dragon Sky Kingdom',
    shortName: 'Dragon Sky',
    tagline: 'Cloud archipelago & friendly dragon to thermal ember quarks',
    palette: {
      bgTop: '#0369A1',
      bgBottom: '#F97316',
      deepBgTop: '#1F0A0A',
      deepBgBottom: '#451212',
      primary: '#EF4444',
      secondary: '#FACC15',
      accent: '#A855F7',
      glow: '#FB923C',
    },
    layers: [
      {
        title: 'Floating Cloud Archipelago & Friendly Dragon',
        story: 'A cheerful ruby dragon loops around sky islands pouring waterfalls into clouds.',
      },
      {
        title: 'Shimmering Ruby Dragon Scale',
        story: 'Overlapping volcanic-glass scales channel warm hearth-fire beneath crimson armor.',
      },
      {
        title: 'Volcanic Obsidian Micro-Prism',
        story: 'Faceted dragon-scale mineral shards glow with trapped geothermal embers.',
      },
      {
        title: 'Magma Silica Clusters',
        story: 'Molten amber droplets suspend glowing silicate stars in incandescent glass.',
      },
      {
        title: 'Tetrahedral Crystal Bonds',
        story: 'Four-pointed silicon-oxygen pyramids lock together with laser-bright struts.',
      },
      {
        title: 'Glowing Ember Nucleus',
        story: 'A radiant atomic core pulses with solar-gold heat and orbiting flame sparks.',
      },
      {
        title: 'Plasma Wave Rings',
        story: 'Concentric magenta and gold harmonic ripples oscillate in ionized symmetry.',
      },
      {
        title: 'Thermal Ember Quarks',
        story: 'High-energy quarks dance inside swirling chromodynamic fire-loops.',
      },
    ],
  },
  {
    id: 'cyber-ramen',
    name: 'Neon Cyber-Ramen',
    shortName: 'Cyber-Ramen',
    tagline: 'Midnight neon noodle stall to cyber tachyon particles',
    palette: {
      bgTop: '#090D16',
      bgBottom: '#1E1B4B',
      deepBgTop: '#050811',
      deepBgBottom: '#170E2E',
      primary: '#EC4899',
      secondary: '#FACC15',
      accent: '#06B6D4',
      glow: '#22D3EE',
    },
    layers: [
      {
        title: 'Cartoon Midnight Ramen Stall',
        story: 'Glowing lantern signs and rising steam warm a cozy cyberpunk street corner.',
      },
      {
        title: 'Steaming Noodle & Narutomaki Bowl',
        story: 'Golden wavy noodles, pink-swirl fishcake, and soft egg float in rich broth.',
      },
      {
        title: 'Golden Broth Umami Droplets',
        story: 'Glossy sesame-oil spheres drift like neon-lit planets across savory soup.',
      },
      {
        title: 'Savory Spice Micro-Crystals',
        story: 'Cubic sea-salt and chili prisms sparkle with electric magenta refractions.',
      },
      {
        title: 'Amino Acid Chain',
        story: 'Peptide rings of umami glutamate link up in a colorful molecular ribbon.',
      },
      {
        title: 'Nitrogen-Carbon Atom Web',
        story: 'Glowing cyan and pink covalent bridges hum between aromatic ring atoms.',
      },
      {
        title: 'Neon Orbital Shells',
        story: 'Three-dimensional p-orbital lobes glow like holographic neon sign tubes.',
      },
      {
        title: 'Cyber Tachyon Particles',
        story: 'Superluminal wave-packets streak across a quantum grid with Cherenkov trails.',
      },
    ],
  },
  {
    id: 'moss-terrarium',
    name: 'Botanical Moss Terrarium',
    shortName: 'Moss Terrarium',
    tagline: 'Glass fairy forest & chubby tardigrade to sunlight wave-particles',
    palette: {
      bgTop: '#065F46',
      bgBottom: '#10B981',
      deepBgTop: '#041C15',
      deepBgBottom: '#063B2C',
      primary: '#34D399',
      secondary: '#FDE047',
      accent: '#38BDF8',
      glow: '#6EE7B7',
    },
    layers: [
      {
        title: 'Glass Jar Fairy Forest',
        story: 'A cork-sealed apothecary terrarium shelters glowing mushrooms and lush moss hills.',
      },
      {
        title: 'Morning Dewdrop on Cartoon Fern',
        story: 'A crystal-clear water lens balances atop a curled emerald fiddlehead frond.',
      },
      {
        title: 'Cute Chubby Tardigrade Explorer',
        story: 'An adorable eight-legged water bear paddles happily inside the morning dewdrop.',
      },
      {
        title: 'Leaf Stomata & Chloroplast',
        story: 'Emerald plant cells open breathing pores beside plump solar-powered chloroplasts.',
      },
      {
        title: 'Thylakoid Solar Stacks',
        story: 'Coin-like green membrane towers capture photons to fuel photosynthesis.',
      },
      {
        title: 'Chlorophyll Magnesium Ring',
        story: 'Four nitrogen arms cradle a radiant Magnesium ion at the heart of leaf-green.',
      },
      {
        title: 'Photon-Excited Atom',
        story: 'Golden sunlight packets boost valence electrons into higher quantized orbits.',
      },
      {
        title: 'Emerald Sunlight Wave-Particles',
        story: 'Coherent photosynthetic excitons shimmer as dual waves and emerald quanta.',
      },
    ],
  },
];

/**
 * Helper: Draw cel-shaded circle with bold ink outline & optional specular highlight
 */
function drawCelCircle(ctx, x, y, r, fill, strokeWidth = 3, highlight = true) {
  if (r <= 0.2) return;
  ctx.save();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  if (strokeWidth > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = strokeWidth;
    ctx.stroke();
  }

  if (highlight && r > 6) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.32, y - r * 0.32, r * 0.26, r * 0.14, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Helper: Draw rounded capsule / pill shape with bold ink outline
 */
function drawCelCapsule(ctx, x, y, w, h, angle, fill, strokeWidth = 2.6) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const r = Math.min(w, h) / 2;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, r);
  ctx.fill();
  if (strokeWidth > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = strokeWidth;
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.roundRect(-w * 0.32, -h * 0.28, w * 0.64, h * 0.22, r * 0.5);
  ctx.fill();
  ctx.restore();
}

/**
 * Helper: Draw cute cartoon eyes on an organism or particle
 */
function drawCartoonEyes(ctx, x, y, spacing, radius, t) {
  const blink = Math.sin(t * 1.9) > 0.97 ? 0.15 : 1.0;
  [-1, 1].forEach((dir) => {
    const ex = x + dir * spacing;
    ctx.save();
    ctx.translate(ex, y);
    ctx.scale(1, blink);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(dir * radius * 0.15, -radius * 0.05, radius * 0.52, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-radius * 0.18, -radius * 0.24, radius * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

/**
 * ============================================================================
 * SHARED SUBATOMIC & QUANTUM LAYER RENDERERS (LAYERS 6 & 7 CUSTOMIZED PER WORLD)
 * ============================================================================
 */
function renderOrbitalLayer(ctx, R, t, world) {
  const { primary, secondary, accent, glow } = world.palette;

  // Soft quantum aura
  const aura = ctx.createRadialGradient(0, 0, R * 0.05, 0, 0, R * 0.85);
  aura.addColorStop(0, glow + '55');
  aura.addColorStop(0.55, primary + '22');
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.85, 0, Math.PI * 2);
  ctx.fill();

  if (world.id === 'coral-reef') {
    // Rainbow DNA Double Helix
    const rungs = 13;
    const height = R * 1.15;
    for (let i = -rungs; i <= rungs; i++) {
      const frac = i / rungs;
      const y = frac * (height * 0.5);
      const phase = frac * Math.PI * 2.2 + t * 1.8;
      const x1 = Math.sin(phase) * R * 0.34;
      const x2 = -x1;
      const depth = Math.cos(phase);

      // Base-pair rung
      const rungColors = [primary, secondary, accent, '#38BDF8'];
      const cLeft = rungColors[Math.abs(i) % 4];
      const cRight = rungColors[(Math.abs(i) + 2) % 4];

      ctx.strokeStyle = INK;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.stroke();

      ctx.strokeStyle = cLeft;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(0, y);
      ctx.stroke();

      ctx.strokeStyle = cRight;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(x2, y);
      ctx.stroke();

      const r1 = 11 + depth * 3.5;
      const r2 = 11 - depth * 3.5;
      if (depth >= 0) {
        drawCelCircle(ctx, x2, y, r2, '#A78BFA', 2.4);
        drawCelCircle(ctx, x1, y, r1, '#38BDF8', 2.4);
      } else {
        drawCelCircle(ctx, x1, y, r1, '#38BDF8', 2.4);
        drawCelCircle(ctx, x2, y, r2, '#A78BFA', 2.4);
      }
    }
    return;
  }

  // 3 tilted glowing atomic orbital ellipses
  const angles = [0, Math.PI / 3, -Math.PI / 3];
  angles.forEach((ang, idx) => {
    ctx.save();
    ctx.rotate(ang + t * 0.18 * (idx % 2 === 0 ? 1 : -1));
    ctx.strokeStyle = idx === 0 ? accent : idx === 1 ? primary : secondary;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 0.62, R * 0.22, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Orbiting electron pair
    [0, Math.PI].forEach((offset) => {
      const eAng = t * 2.4 + offset + idx * 1.1;
      const ex = Math.cos(eAng) * R * 0.62;
      const ey = Math.sin(eAng) * R * 0.22;
      drawCelCircle(ctx, ex, ey, 11, '#FFFFFF', 2.5, false);
      drawCelCircle(ctx, ex, ey, 7, accent, 0, false);
    });
    ctx.restore();
  });

  // Central clustered nucleus
  const nucleons = [
    { x: -12, y: -10, c: primary },
    { x: 13, y: -8, c: secondary },
    { x: -8, y: 12, c: secondary },
    { x: 11, y: 11, c: primary },
    { x: 0, y: 0, c: accent },
  ];
  nucleons.forEach((n, i) => {
    const bob = Math.sin(t * 4 + i) * 2;
    drawCelCircle(ctx, n.x, n.y + bob, 16, n.c, 2.8);
  });
}

function renderQuantumFoamLayer(ctx, R, t, world) {
  const { primary, secondary, accent, glow } = world.palette;

  // Standing quantum wave rings
  for (let ring = 1; ring <= 4; ring++) {
    const rad = R * (0.18 * ring) + Math.sin(t * 3 - ring) * 6;
    ctx.strokeStyle = ring % 2 === 0 ? glow + '66' : primary + '55';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // 3 Quark trio connected by wiggly gluon springs
  const quarkAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
  const qCoords = quarkAngles.map((a, i) => {
    const ang = a + t * 1.4;
    const dist = R * 0.26 + Math.sin(t * 3.2 + i * 2) * 8;
    return { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist };
  });

  // Draw gluon wave connectors
  for (let i = 0; i < 3; i++) {
    const p1 = qCoords[i];
    const p2 = qCoords[(i + 1) % 3];
    ctx.strokeStyle = secondary;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      const f = s / steps;
      const mx = p1.x + (p2.x - p1.x) * f;
      const my = p1.y + (p2.y - p1.y) * f;
      const nx = -(p2.y - p1.y) * 0.14 * Math.sin(f * Math.PI * 4 + t * 8);
      const ny = (p2.x - p1.x) * 0.14 * Math.sin(f * Math.PI * 4 + t * 8);
      if (s === 0) ctx.moveTo(mx + nx, my + ny);
      else ctx.lineTo(mx + nx, my + ny);
    }
    ctx.stroke();
  }

  // Draw 3 vibrant cartoon quarks with happy faces
  const qColors = [primary, accent, secondary];
  const qLabels = ['u', 'u', 'd'];
  qCoords.forEach((pt, idx) => {
    drawCelCircle(ctx, pt.x, pt.y, 24, qColors[idx], 3);
    ctx.fillStyle = INK;
    ctx.font = 'bold 16px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(qLabels[idx], pt.x, pt.y + 1);
  });

  // Orbiting bioluminescent / tachyon wave-packets
  for (let p = 0; p < 8; p++) {
    const ang = (p / 8) * Math.PI * 2 - t * 0.9;
    const rad = R * (0.48 + (p % 2) * 0.14);
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    drawCelCircle(ctx, px, py, 7 + (p % 3) * 2, p % 2 === 0 ? glow : secondary, 2);
  }
}

/**
 * ============================================================================
 * WORLD-SPECIFIC LAYER ARTWORK RENDERER (LAYERS 0 THROUGH 7)
 * ============================================================================
 */
function renderWorldLayer(ctx, world, layerIdx, R, t) {
  if (layerIdx === 6) {
    renderOrbitalLayer(ctx, R, t, world);
    return;
  }
  if (layerIdx === 7) {
    renderQuantumFoamLayer(ctx, R, t, world);
    return;
  }

  // --------------------------------------------------------------------------
  // WORLD 1: SUNNY CORAL REEF & ABYSS
  // --------------------------------------------------------------------------
  if (world.id === 'coral-reef') {
    if (layerIdx === 0) {
      // Smiling Sun in top-right
      const sunX = R * 0.36;
      const sunY = -R * 0.34;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + t * 0.4;
        ctx.strokeStyle = '#FDE047';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(sunX + Math.cos(a) * 44, sunY + Math.sin(a) * 44);
        ctx.lineTo(sunX + Math.cos(a) * 62, sunY + Math.sin(a) * 62);
        ctx.stroke();
      }
      drawCelCircle(ctx, sunX, sunY, 36, '#FACC15', 3);
      drawCartoonEyes(ctx, sunX, sunY - 4, 10, 5, t);

      // Lagoon sea mound
      ctx.fillStyle = '#0EA5E9';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, R * 0.25, R * 0.72, R * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Golden sandy island
      ctx.fillStyle = '#FCD34D';
      ctx.beginPath();
      ctx.ellipse(0, R * 0.14, R * 0.38, R * 0.14, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Swaying Palm Tree
      const sway = Math.sin(t * 2) * 0.08;
      ctx.save();
      ctx.translate(-12, R * 0.05);
      ctx.rotate(sway);
      ctx.fillStyle = '#92400E';
      ctx.beginPath();
      ctx.roundRect(-8, -88, 16, 92, 6);
      ctx.fill();
      ctx.stroke();

      // Palm fronds
      [-2.3, -1.7, -1.1, -0.5, 0.1].forEach((fa) => {
        drawCelCapsule(
          ctx,
          Math.cos(fa) * 34,
          -86 + Math.sin(fa) * 20,
          64,
          18,
          fa * 0.65,
          '#22C55E',
          2.6
        );
      });
      ctx.restore();
      return;
    }

    if (layerIdx === 1) {
      // Vibrant Coral City
      const corals = [
        { x: -R * 0.28, y: R * 0.18, h: 115, w: 34, c: '#F472B6' },
        { x: -R * 0.08, y: R * 0.22, h: 145, w: 42, c: '#FB7185' },
        { x: R * 0.14, y: R * 0.2, h: 125, w: 38, c: '#A78BFA' },
        { x: R * 0.32, y: R * 0.24, h: 95, w: 30, c: '#FBBF24' },
      ];
      corals.forEach((cr, i) => {
        const wave = Math.sin(t * 2.2 + i) * 5;
        drawCelCapsule(ctx, cr.x + wave, cr.y - cr.h * 0.4, cr.w, cr.h, wave * 0.015, cr.c, 3);
        drawCelCircle(ctx, cr.x + wave, cr.y - cr.h * 0.88, cr.w * 0.48, '#0F172A', 2);
      });
      // Rising bubbles
      for (let b = 0; b < 7; b++) {
        const by = R * 0.25 - (((t * 45 + b * 48) % (R * 0.75)));
        const bx = Math.sin(t * 2 + b * 1.4) * R * 0.32;
        drawCelCircle(ctx, bx, by, 7 + (b % 3) * 3, 'rgba(224, 242, 254, 0.7)', 2);
      }
      return;
    }

    if (layerIdx === 2) {
      // Curious Cartoon Clownfish
      const swimY = Math.sin(t * 2.8) * 14;
      const tailWag = Math.sin(t * 7.5) * 0.25;
      ctx.save();
      ctx.translate(0, swimY);

      // Tail fin
      ctx.save();
      ctx.translate(-R * 0.32, 0);
      ctx.rotate(tailWag);
      drawCelCircle(ctx, -22, 0, 34, '#F97316', 3.2);
      ctx.restore();

      // Top & bottom fins
      drawCelCapsule(ctx, -6, -R * 0.23, 56, 28, -0.25, '#FB923C', 3);
      drawCelCapsule(ctx, -4, R * 0.23, 46, 24, 0.25, '#FB923C', 3);

      // Main clownfish body
      ctx.fillStyle = '#F97316';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, R * 0.34, R * 0.23, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // White vertical stripes
      drawCelCapsule(ctx, -R * 0.14, 0, 22, R * 0.41, 0, '#FFFFFF', 2.8);
      drawCelCapsule(ctx, R * 0.08, 0, 24, R * 0.42, 0, '#FFFFFF', 2.8);

      // Side pectoral fin
      drawCelCapsule(ctx, 4, 22, 34, 20, 0.5 + Math.sin(t * 6) * 0.2, '#FDBA74', 2.6);

      // Big expressive cartoon eye
      drawCartoonEyes(ctx, R * 0.21, -10, 0, 14, t);
      ctx.restore();
      return;
    }

    if (layerIdx === 3) {
      // Iridescent Fish Scales mosaic
      const scaleColors = ['#FB923C', '#FBBF24', '#38BDF8', '#F472B6', '#34D399'];
      for (let row = -2; row <= 2; row++) {
        for (let col = -2; col <= 2; col++) {
          const sx = col * 66 + (row % 2) * 33;
          const sy = row * 52;
          const colIdx = Math.abs(row * 3 + col) % scaleColors.length;
          drawCelCircle(ctx, sx, sy, 42, scaleColors[colIdx], 3);
        }
      }
      return;
    }

    if (layerIdx === 4) {
      // Glowing Diatom Plankton star
      ctx.save();
      ctx.rotate(t * 0.35);
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i / 6) * Math.PI * 2);
        drawCelCapsule(ctx, 0, -R * 0.22, 24, R * 0.42, 0, '#67E8F9', 2.8);
        ctx.restore();
      }
      drawCelCircle(ctx, 0, 0, 34, '#A5F3FC', 3);
      drawCartoonEyes(ctx, 0, -2, 11, 6, t);
      ctx.restore();
      return;
    }

    if (layerIdx === 5) {
      // Living Reef Cell & Organelles
      drawCelCircle(ctx, 0, 0, R * 0.46, 'rgba(52, 211, 153, 0.32)', 4, false);
      drawCelCircle(ctx, 0, 0, R * 0.42, 'rgba(167, 243, 208, 0.22)', 2, false);
      // Nucleus
      drawCelCircle(ctx, -18, -14, R * 0.17, '#A855F7', 3);
      drawCelCircle(ctx, -14, -12, R * 0.07, '#E9D5FF', 2);
      // Mitochondria capsules
      drawCelCapsule(ctx, 56, -42, 48, 22, 0.6 + Math.sin(t * 2) * 0.1, '#FB7185', 2.5);
      drawCelCapsule(ctx, 48, 52, 52, 22, -0.4, '#FBBF24', 2.5);
      drawCelCapsule(ctx, -62, 46, 44, 20, 0.9, '#38BDF8', 2.5);
      return;
    }
  }

  // --------------------------------------------------------------------------
  // WORLD 2: COSMIC SPRINKLE DONUT
  // --------------------------------------------------------------------------
  if (world.id === 'sprinkle-donut') {
    if (layerIdx === 0) {
      // Twinkling stars
      for (let s = 0; s < 14; s++) {
        const sx = Math.cos(s * 2.1) * R * 0.58;
        const sy = Math.sin(s * 1.7) * R * 0.44;
        const pulse = 3 + Math.sin(t * 4 + s) * 1.5;
        drawCelCircle(ctx, sx, sy, pulse, '#FEF08A', 0, false);
      }
      // Space Diner Planet
      drawCelCircle(ctx, 0, 0, R * 0.32, '#EC4899', 3.5);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(0, 4, R * 0.56, R * 0.15, -0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.stroke();
      return;
    }

    if (layerIdx === 1) {
      // Floating Pink-Glazed Donut
      ctx.save();
      ctx.rotate(Math.sin(t * 0.8) * 0.15);
      // Golden fried dough ring
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.42, 0, Math.PI * 2);
      ctx.arc(0, 0, R * 0.14, 0, Math.PI * 2, true);
      ctx.fill();
      ctx.stroke();

      // Strawberry icing
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(0, -4, R * 0.38, 0, Math.PI * 2);
      ctx.arc(0, 0, R * 0.15, 0, Math.PI * 2, true);
      ctx.fill();
      ctx.stroke();

      // Rainbow sprinkles
      const spColors = ['#38BDF8', '#FDE047', '#34D399', '#FFFFFF', '#A78BFA'];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const dist = R * (0.24 + (i % 2) * 0.06);
        drawCelCapsule(
          ctx,
          Math.cos(a) * dist,
          Math.sin(a) * dist,
          22,
          8,
          a + 0.8,
          spColors[i % spColors.length],
          2
        );
      }
      ctx.restore();
      return;
    }

    if (layerIdx === 2) {
      // Giant Rainbow Sugar Crystal Prism
      ctx.save();
      ctx.rotate(Math.sin(t * 1.1) * 0.1);
      ctx.fillStyle = '#E0F2FE';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, -R * 0.44);
      ctx.lineTo(R * 0.32, -R * 0.14);
      ctx.lineTo(R * 0.24, R * 0.36);
      ctx.lineTo(-R * 0.24, R * 0.36);
      ctx.lineTo(-R * 0.32, -R * 0.14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner crystal facet
      ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
      ctx.beginPath();
      ctx.moveTo(0, -R * 0.44);
      ctx.lineTo(R * 0.16, 0);
      ctx.lineTo(0, R * 0.36);
      ctx.lineTo(-R * 0.16, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (layerIdx === 3) {
      // Caramel Lattice Matrix
      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          const x = c * 82 + (r % 2) * 41;
          const y = r * 72;
          drawCelCircle(ctx, x, y, 36, '#F59E0B', 3);
          drawCelCircle(ctx, x, y, 16, '#FDE047', 2);
        }
      }
      return;
    }

    if (layerIdx === 4) {
      // Sucrose Hex-Ring + Pent-Ring Molecules
      const drawPolyRing = (cx, cy, sides, rad, fill) => {
        ctx.fillStyle = fill;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
          const a = (i / sides) * Math.PI * 2;
          const px = cx + Math.cos(a) * rad;
          const py = cy + Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };
      drawPolyRing(-56, 0, 6, 54, '#38BDF8');
      drawPolyRing(58, 0, 5, 48, '#F472B6');
      drawCelCircle(ctx, 2, 0, 16, '#FDE047', 2.8);
      return;
    }

    if (layerIdx === 5) {
      // Sweet Carbon Atom Orbitals
      [0.3, -0.3].forEach((tilt, i) => {
        ctx.save();
        ctx.rotate(tilt + t * 0.5);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, R * 0.54, R * 0.2, 0, 0, Math.PI * 2);
        ctx.stroke();
        const ea = t * 2.8 + i * 2;
        drawCelCircle(ctx, Math.cos(ea) * R * 0.54, Math.sin(ea) * R * 0.2, 11, '#FDE047', 2.5);
        ctx.restore();
      });
      drawCelCircle(ctx, 0, 0, 34, '#F472B6', 3.2);
      drawCartoonEyes(ctx, 0, -3, 10, 6, t);
      return;
    }
  }

  // --------------------------------------------------------------------------
  // WORLD 3: CLOCKWORK TREEHOUSE
  // --------------------------------------------------------------------------
  if (world.id === 'clockwork-treehouse') {
    if (layerIdx === 0) {
      // Trunk
      ctx.fillStyle = '#78350F';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(-28, -20, 56, R * 0.48, 12);
      ctx.fill();
      ctx.stroke();

      // Golden autumn foliage puffs
      drawCelCircle(ctx, -56, -42, 58, '#F59E0B', 3.2);
      drawCelCircle(ctx, 58, -38, 56, '#EA580C', 3.2);
      drawCelCircle(ctx, 0, -78, 68, '#FBBF24', 3.2);

      // Brass treehouse cabin
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.roundRect(-36, -54, 72, 48, 8);
      ctx.fill();
      ctx.stroke();
      drawCelCircle(ctx, 0, -30, 14, '#38BDF8', 2.5);
      return;
    }

    if (layerIdx === 1) {
      // Spinning Copper Gearworks
      const drawGear = (gx, gy, rad, teeth, speed, color) => {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(t * speed);
        for (let i = 0; i < teeth; i++) {
          ctx.save();
          ctx.rotate((i / teeth) * Math.PI * 2);
          drawCelCapsule(ctx, 0, -rad - 8, 14, 20, 0, color, 2.4);
          ctx.restore();
        }
        drawCelCircle(ctx, 0, 0, rad, color, 3);
        drawCelCircle(ctx, 0, 0, rad * 0.34, '#0F172A', 2.5);
        ctx.restore();
      };
      drawGear(-38, -24, 54, 10, 0.7, '#F59E0B');
      drawGear(52, 34, 42, 8, -0.9, '#EA580C');
      drawGear(44, -56, 30, 7, -1.2, '#FBBF24');
      return;
    }

    if (layerIdx === 2) {
      // Tiny Wind-Up Clockwork Beetle
      const bob = Math.sin(t * 4) * 5;
      ctx.save();
      ctx.translate(0, bob);
      // Wind-up key on top
      ctx.save();
      ctx.translate(0, -R * 0.28);
      ctx.scale(Math.cos(t * 3), 1);
      drawCelCapsule(ctx, 0, -14, 44, 18, 0, '#FDE047', 2.6);
      ctx.restore();

      // Beetle body
      drawCelCircle(ctx, 0, 6, R * 0.28, '#D97706', 3.4);
      drawCelCircle(ctx, 0, -10, R * 0.22, '#F59E0B', 3);
      drawCartoonEyes(ctx, 0, 16, 16, 10, t);
      ctx.restore();
      return;
    }

    if (layerIdx === 3) {
      // Balance Wheel Micro-Spring spiral
      ctx.save();
      ctx.rotate(Math.sin(t * 4.5) * 0.9);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 8; a += 0.15) {
        const sr = 8 + a * 4.4;
        const px = Math.cos(a) * sr;
        const py = Math.sin(a) * sr;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      drawCelCircle(ctx, 0, 0, 16, '#F43F5E', 2.8);
      ctx.restore();
      return;
    }

    if (layerIdx === 4) {
      // Crystalline Brass Grain facets
      const brassShades = ['#F59E0B', '#D97706', '#FBBF24', '#B45309'];
      for (let i = 0; i < 6; i++) {
        const a1 = (i / 6) * Math.PI * 2;
        const a2 = ((i + 1) / 6) * Math.PI * 2;
        ctx.fillStyle = brassShades[i % brassShades.length];
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a1) * R * 0.44, Math.sin(a1) * R * 0.44);
        ctx.lineTo(Math.cos(a2) * R * 0.44, Math.sin(a2) * R * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      return;
    }

    if (layerIdx === 5) {
      // Copper Metallic Lattice
      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          const px = c * 74 + Math.sin(t * 4 + r + c) * 3;
          const py = r * 74 + Math.cos(t * 4 + c) * 3;
          drawCelCircle(ctx, px, py, 22, '#F97316', 3);
        }
      }
      return;
    }
  }

  // --------------------------------------------------------------------------
  // WORLD 4: DRAGON SKY KINGDOM
  // --------------------------------------------------------------------------
  if (world.id === 'dragon-kingdom') {
    if (layerIdx === 0) {
      // Floating Cloud Island
      drawCelCircle(ctx, -46, R * 0.22, 36, '#FFFFFF', 3);
      drawCelCircle(ctx, 46, R * 0.22, 36, '#FFFFFF', 3);
      drawCelCircle(ctx, 0, R * 0.18, 48, '#F8FAFC', 3);
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(0, R * 0.08, 68, 22, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Friendly Cartoon Dragon hovering above
      const hover = Math.sin(t * 3) * 10;
      const flap = Math.sin(t * 6) * 0.35;
      ctx.save();
      ctx.translate(0, -R * 0.16 + hover);
      drawCelCapsule(ctx, -44, -8, 52, 22, -0.4 + flap, '#FB923C', 2.8);
      drawCelCapsule(ctx, 44, -8, 52, 22, 0.4 - flap, '#FB923C', 2.8);
      drawCelCircle(ctx, 0, 0, 32, '#EF4444', 3.2);
      drawCartoonEyes(ctx, 0, -4, 11, 7, t);
      ctx.restore();
      return;
    }

    if (layerIdx === 1) {
      // Shimmering Ruby Dragon Scales
      for (let row = -2; row <= 2; row++) {
        for (let col = -2; col <= 2; col++) {
          const sx = col * 64 + (row % 2) * 32;
          const sy = row * 50;
          drawCelCircle(ctx, sx, sy, 40, row % 2 === 0 ? '#EF4444' : '#DC2626', 3);
        }
      }
      return;
    }

    if (layerIdx === 2) {
      // Volcanic Obsidian Micro-Prism
      ctx.fillStyle = '#1E1B4B';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, -R * 0.42);
      ctx.lineTo(R * 0.36, 0);
      ctx.lineTo(0, R * 0.42);
      ctx.lineTo(-R * 0.36, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-R * 0.18, -R * 0.14);
      ctx.lineTo(0, 0);
      ctx.lineTo(R * 0.2, R * 0.12);
      ctx.stroke();
      return;
    }

    if (layerIdx === 3) {
      // Magma Silica Clusters
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + t * 0.25;
        const d = i === 0 ? 0 : R * 0.26;
        drawCelCircle(ctx, Math.cos(a) * d, Math.sin(a) * d, i === 0 ? 36 : 24, '#F97316', 3);
      }
      return;
    }

    if (layerIdx === 4) {
      // Tetrahedral Crystal Bonds
      const pts = [
        { x: 0, y: -R * 0.34 },
        { x: R * 0.3, y: R * 0.2 },
        { x: -R * 0.3, y: R * 0.2 },
      ];
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 5;
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        drawCelCircle(ctx, p.x, p.y, 20, '#EF4444', 3);
      });
      drawCelCircle(ctx, 0, 0, 26, '#FACC15', 3.2);
      return;
    }

    if (layerIdx === 5) {
      // Glowing Ember Nucleus
      drawCelCircle(ctx, 0, 0, R * 0.38, 'rgba(249, 115, 22, 0.28)', 0, false);
      drawCelCircle(ctx, 0, 0, 38, '#EF4444', 3.4);
      drawCelCircle(ctx, 0, 0, 20, '#FDE047', 2.5);
      return;
    }
  }

  // --------------------------------------------------------------------------
  // WORLD 5: NEON CYBER-RAMEN
  // --------------------------------------------------------------------------
  if (world.id === 'cyber-ramen') {
    if (layerIdx === 0) {
      // Midnight Ramen Stall roof & glowing lanterns
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(-R * 0.42, -R * 0.28, R * 0.84, R * 0.54, 14);
      ctx.fill();
      ctx.stroke();

      // Neon Ramen Sign
      drawCelCapsule(ctx, 0, -R * 0.32, R * 0.56, 32, 0, '#EC4899', 3);
      // Two glowing lanterns
      drawCelCircle(ctx, -R * 0.34, -R * 0.06, 20, '#FACC15', 2.8);
      drawCelCircle(ctx, R * 0.34, -R * 0.06, 20, '#22D3EE', 2.8);
      return;
    }

    if (layerIdx === 1) {
      // Steaming Noodle & Narutomaki Bowl
      drawCelCircle(ctx, 0, 0, R * 0.44, '#EC4899', 3.6);
      drawCelCircle(ctx, 0, 0, R * 0.37, '#F59E0B', 3);
      // Wavy golden noodles
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 6;
      for (let w = -2; w <= 2; w++) {
        ctx.beginPath();
        ctx.arc(0, w * 14, R * 0.24, 0.2, Math.PI - 0.2);
        ctx.stroke();
      }
      // Pink-swirl Narutomaki slice
      drawCelCircle(ctx, -28, -22, 24, '#FFFFFF', 2.6);
      drawCelCircle(ctx, -28, -22, 11, '#F472B6', 2);
      // Soft-boiled egg half
      drawCelCircle(ctx, 32, 18, 26, '#FFFFFF', 2.6);
      drawCelCircle(ctx, 32, 18, 13, '#FACC15', 2);
      return;
    }

    if (layerIdx === 2) {
      // Golden Broth Umami Droplets
      const drops = [
        { x: 0, y: 0, r: 46, c: '#FACC15' },
        { x: -64, y: -38, r: 26, c: '#F59E0B' },
        { x: 66, y: 32, r: 30, c: '#EC4899' },
        { x: -46, y: 54, r: 22, c: '#22D3EE' },
      ];
      drops.forEach((d, i) => {
        drawCelCircle(ctx, d.x, d.y + Math.sin(t * 2.5 + i) * 5, d.r, d.c, 3);
      });
      return;
    }

    if (layerIdx === 3) {
      // Savory Spice Micro-Crystals
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3;
        const d = i === 0 ? 0 : 62;
        ctx.save();
        ctx.translate(Math.cos(a) * d, Math.sin(a) * d);
        ctx.rotate(a + t * 0.4);
        ctx.fillStyle = i % 2 === 0 ? '#F8FAFC' : '#F43F5E';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.8;
        ctx.fillRect(-20, -20, 40, 40);
        ctx.strokeRect(-20, -20, 40, 40);
        ctx.restore();
      }
      return;
    }

    if (layerIdx === 4) {
      // Amino Acid Chain
      const nodes = [
        { x: -72, y: 18, c: '#22D3EE' },
        { x: -24, y: -22, c: '#EC4899' },
        { x: 24, y: 22, c: '#FACC15' },
        { x: 72, y: -18, c: '#34D399' },
      ];
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.beginPath();
      nodes.forEach((n, i) => (i === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y)));
      ctx.stroke();
      nodes.forEach((n) => drawCelCircle(ctx, n.x, n.y, 22, n.c, 3));
      return;
    }

    if (layerIdx === 5) {
      // Nitrogen-Carbon Atom Web
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const x = Math.cos(a) * 56;
        const y = Math.sin(a) * 56;
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
        drawCelCircle(ctx, x, y, 18, i % 2 === 0 ? '#EC4899' : '#22D3EE', 2.8);
      }
      drawCelCircle(ctx, 0, 0, 26, '#FACC15', 3);
      return;
    }
  }

  // --------------------------------------------------------------------------
  // WORLD 6: BOTANICAL MOSS TERRARIUM
  // --------------------------------------------------------------------------
  if (world.id === 'moss-terrarium') {
    if (layerIdx === 0) {
      // Glass Jar Fairy Forest
      ctx.fillStyle = 'rgba(209, 250, 229, 0.25)';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(-R * 0.34, -R * 0.32, R * 0.68, R * 0.68, 42);
      ctx.fill();
      ctx.stroke();

      // Cork stopper
      drawCelCapsule(ctx, 0, -R * 0.36, R * 0.32, 28, 0, '#D97706', 3);

      // Moss floor & glowing fairy mushroom
      drawCelCircle(ctx, 0, R * 0.16, R * 0.28, '#10B981', 3);
      drawCelCapsule(ctx, 0, 2, 16, 44, 0, '#FEF3C7', 2.6);
      drawCelCircle(ctx, 0, -18, 28, '#F43F5E', 3);
      return;
    }

    if (layerIdx === 1) {
      // Morning Dewdrop on Cartoon Fern
      drawCelCapsule(ctx, -12, 24, R * 0.72, 26, -0.15, '#10B981', 3.2);
      drawCelCircle(ctx, 14, -14, R * 0.28, 'rgba(186, 230, 253, 0.82)', 3.2);
      return;
    }

    if (layerIdx === 2) {
      // Cute Chubby Tardigrade Explorer
      const wiggle = Math.sin(t * 3.5) * 6;
      ctx.save();
      ctx.translate(0, wiggle);
      // 4 pairs of stubby little legs
      [-42, -14, 14, 42].forEach((lx) => {
        drawCelCapsule(ctx, lx, 34, 16, 26, 0.15, '#34D399', 2.6);
      });
      // Segmented plump body
      drawCelCapsule(ctx, 0, 0, R * 0.64, R * 0.36, 0, '#6EE7B7', 3.4);
      drawCartoonEyes(ctx, R * 0.22, -6, 12, 8, t);
      ctx.restore();
      return;
    }

    if (layerIdx === 3) {
      // Leaf Stomata & Chloroplasts
      drawCelCircle(ctx, 0, 0, R * 0.42, '#34D399', 3.4);
      drawCelCapsule(ctx, -18, 0, 26, 86, 0, '#059669', 2.8);
      drawCelCapsule(ctx, 18, 0, 26, 86, 0, '#059669', 2.8);
      drawCelCircle(ctx, -56, -34, 18, '#FDE047', 2.4);
      drawCelCircle(ctx, 56, 36, 18, '#FDE047', 2.4);
      return;
    }

    if (layerIdx === 4) {
      // Thylakoid Solar Stacks
      [-46, 46].forEach((sx) => {
        for (let disk = -2; disk <= 2; disk++) {
          drawCelCapsule(ctx, sx, disk * 22, 58, 18, 0, '#10B981', 2.8);
        }
      });
      drawCelCapsule(ctx, 0, 0, 64, 12, 0, '#6EE7B7', 2.4);
      return;
    }

    if (layerIdx === 5) {
      // Chlorophyll Magnesium Ring
      [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((a) => {
        const nx = Math.cos(a) * 54;
        const ny = Math.sin(a) * 54;
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        drawCelCircle(ctx, nx, ny, 20, '#38BDF8', 2.8);
      });
      drawCelCircle(ctx, 0, 0, 28, '#FDE047', 3.2);
      return;
    }
  }
}

/**
 * Load saved user preferences safely from localStorage
 */
function loadSavedPrefs() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadSavedPrefs(), []);

  // Persisted User Settings
  const [worldId, setWorldId] = useState(
    saved?.worldId && CARTOON_WORLDS.some((w) => w.id === saved.worldId)
      ? saved.worldId
      : CARTOON_WORLDS[0].id
  );
  const [soundEnabled, setSoundEnabled] = useState(
    typeof saved?.soundEnabled === 'boolean' ? saved.soundEnabled : true
  );
  const [hudVisible, setHudVisible] = useState(
    typeof saved?.hudVisible === 'boolean' ? saved.hudVisible : true
  );

  // Interactive Zoom & Auto-Dive State
  const [zoomExp, setZoomExp] = useState(0.0); // 0.0 -> 7.99
  const [isAutoDiving, setIsAutoDiving] = useState(false);

  // Export Modal State
  const [exportOpen, setExportOpen] = useState(false);
  const [exportTab, setExportTab] = useState('jsx');
  const [copied, setCopied] = useState(false);

  // Refs for 60fps Canvas Engine, Camera Easing, Pointer Reticle, and Web Audio
  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const engineRef = useRef({
    currentZoom: 0.0,
    targetZoom: 0.0,
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    reticleX: 0,
    reticleY: 0,
    reticlePulse: 0,
    autoDir: 1, // +1 diving deeper, -1 ascending out
    lastLayerIndex: 0,
    lastUiSyncTs: 0,
    pinchStartDist: null,
    pinchStartZoom: 0,
  });

  const activeWorld = useMemo(
    () => CARTOON_WORLDS.find((w) => w.id === worldId) || CARTOON_WORLDS[0],
    [worldId]
  );

  // Keep latest reactive settings in ref for 60fps loop
  const stateRef = useRef({ activeWorld, soundEnabled, isAutoDiving });
  useEffect(() => {
    stateRef.current = { activeWorld, soundEnabled, isAutoDiving };
  }, [activeWorld, soundEnabled, isAutoDiving]);

  // Persist world, sound, and HUD preferences in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          worldId,
          soundEnabled,
          hudVisible,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [worldId, soundEnabled, hudVisible]);

  /**
   * Web Audio API Harmonic Scale-Crossing Chime & Tactile Click Synthesizer
   */
  const playHarmonicChime = useCallback((layerIdx, direction = 1) => {
    if (!stateRef.current.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (ctx.state !== 'running') return;

      // Ascending Lydian/Pentatonic frequencies across the 8 orders of magnitude
      const scaleFreqs = [261.63, 329.63, 392.0, 493.88, 587.33, 659.25, 783.99, 987.77];
      const baseFreq = scaleFreqs[Math.min(7, Math.max(0, layerIdx))];
      const now = ctx.currentTime;

      [1, 1.5].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        const startF = direction >= 0 ? baseFreq * mult * 0.96 : baseFreq * mult * 1.04;
        const endF = baseFreq * mult;

        osc.frequency.setValueAtTime(startF, now + idx * 0.045);
        osc.frequency.exponentialRampToValueAtTime(endF, now + idx * 0.045 + 0.18);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.045 : 0.02, now + idx * 0.045 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.36);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.38);
      });
    } catch {
      // Fail silently if audio hardware unavailable
    }
  }, []);

  /**
   * Dive deeper (+1.0) or Zoom out (-1.0) smoothly
   */
  const stepZoom = useCallback((delta, clickOffsetX = 0, clickOffsetY = 0) => {
    setIsAutoDiving(false);
    const eng = engineRef.current;
    const nextTarget = Math.min(7.99, Math.max(0.0, eng.targetZoom + delta));
    eng.targetZoom = nextTarget;

    if (delta > 0 && (clickOffsetX !== 0 || clickOffsetY !== 0)) {
      eng.targetPanX = Math.max(-240, Math.min(240, clickOffsetX * 0.45));
      eng.targetPanY = Math.max(-200, Math.min(200, clickOffsetY * 0.45));
      eng.reticleX = clickOffsetX;
      eng.reticleY = clickOffsetY;
      eng.reticlePulse = 1.0;
    } else {
      eng.targetPanX = 0;
      eng.targetPanY = 0;
    }
  }, []);

  /**
   * Jump directly to a specific layer index (0..7)
   */
  const jumpToLayer = useCallback((layerIdx) => {
    setIsAutoDiving(false);
    const eng = engineRef.current;
    eng.targetZoom = Math.min(7.99, Math.max(0.0, layerIdx + 0.04));
    eng.targetPanX = 0;
    eng.targetPanY = 0;
    eng.reticleX = 0;
    eng.reticleY = 0;
    eng.reticlePulse = 1.0;
  }, []);

  /**
   * Canvas Pointer & Wheel Interaction Handlers
   */
  const handleCanvasClick = useCallback(
    (e) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left - rect.width / 2;
      const cy = e.clientY - rect.top - rect.height / 2;
      stepZoom(1.0, cx, cy);
    },
    [stepZoom]
  );

  const handleCanvasContextMenu = useCallback(
    (e) => {
      e.preventDefault();
      stepZoom(-1.0, 0, 0);
    },
    [stepZoom]
  );

  const handleCanvasWheel = useCallback((e) => {
    e.preventDefault();
    setIsAutoDiving(false);
    const eng = engineRef.current;
    const delta = -e.deltaY * 0.0014;
    eng.targetZoom = Math.min(7.99, Math.max(0.0, eng.targetZoom + delta));
  }, []);

  const handleSliderChange = useCallback((e) => {
    const val = parseFloat(e.target.value);
    setIsAutoDiving(false);
    const eng = engineRef.current;
    eng.targetZoom = val;
    eng.currentZoom = val;
    eng.targetPanX = 0;
    eng.targetPanY = 0;
    setZoomExp(val);
  }, []);

  // Close Export Modal on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && exportOpen) {
        setExportOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exportOpen]);

  /**
   * ==========================================================================
   * 60FPS HIGH-DPI PROCEDURAL INFINITE ZOOM CANVAS RENDER LOOP
   * ==========================================================================
   */
  useEffect(() => {
    let rafId = null;
    let lastTs = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const timeSec = now / 1000;

      const eng = engineRef.current;
      const { activeWorld: world, isAutoDiving: autoDive } = stateRef.current;

      // Auto-Dive Cinematic Tour progression
      if (autoDive) {
        eng.targetZoom += eng.autoDir * dt * 0.62;
        if (eng.targetZoom >= 7.95) {
          eng.targetZoom = 7.95;
          eng.autoDir = -1;
        } else if (eng.targetZoom <= 0.02) {
          eng.targetZoom = 0.02;
          eng.autoDir = 1;
        }
        eng.targetPanX = 0;
        eng.targetPanY = 0;
      }

      // Smooth exponential camera zoom & pan easing
      const ease = 1 - Math.exp(-dt * 8.5);
      eng.currentZoom += (eng.targetZoom - eng.currentZoom) * ease;
      eng.panX += (eng.targetPanX - eng.panX) * ease;
      eng.panY += (eng.targetPanY - eng.panY) * ease;

      // Relax pan back to center once dive approaches integer layer boundary
      eng.targetPanX *= Math.exp(-dt * 2.8);
      eng.targetPanY *= Math.exp(-dt * 2.8);
      eng.reticlePulse = Math.max(0, eng.reticlePulse - dt * 1.4);

      // Detect 10x layer boundary crossing & trigger harmonic chime
      const currentLayer = Math.min(7, Math.max(0, Math.floor(eng.currentZoom)));
      if (currentLayer !== eng.lastLayerIndex) {
        const dir = currentLayer > eng.lastLayerIndex ? 1 : -1;
        eng.lastLayerIndex = currentLayer;
        playHarmonicChime(currentLayer, dir);
      }

      // Throttled React HUD state update (~24fps for smooth tabular-nums readouts)
      if (now - eng.lastUiSyncTs > 42) {
        eng.lastUiSyncTs = now;
        setZoomExp(eng.currentZoom);
      }

      // High-DPI Canvas Rendering
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const targetW = Math.round(rect.width * dpr);
          const targetH = Math.round(rect.height * dpr);
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }

          const ctx = canvas.getContext('2d');
          ctx.save();
          ctx.scale(dpr, dpr);

          const W = rect.width;
          const H = rect.height;
          const baseRadius = Math.min(W, H) * 0.44;
          const fraction = eng.currentZoom - currentLayer;

          // 1. Dynamic Atmosphere Gradient (transitions smoothly from Macro Sky to Quantum Deep Space)
          const depthT = Math.min(1, eng.currentZoom / 7.0);
          const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
          bgGrad.addColorStop(0, depthT > 0.55 ? world.palette.deepBgTop : world.palette.bgTop);
          bgGrad.addColorStop(
            1,
            depthT > 0.55 ? world.palette.deepBgBottom : world.palette.bgBottom
          );
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, W, H);

          // Soft central radial spotlight
          const spot = ctx.createRadialGradient(
            W / 2,
            H / 2,
            baseRadius * 0.05,
            W / 2,
            H / 2,
            Math.max(W, H) * 0.72
          );
          spot.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
          spot.addColorStop(0.6, 'rgba(255, 255, 255, 0.02)');
          spot.addColorStop(1, 'rgba(0, 0, 0, 0.34)');
          ctx.fillStyle = spot;
          ctx.fillRect(0, 0, W, H);

          // 2. Ambient Floating Parallax Dust Motes / Bokeh Sparkles
          for (let m = 0; m < 18; m++) {
            const parallax = 1 + (m % 4) * 0.45 + fraction * 0.8;
            const mx =
              ((W * 0.5 +
                Math.sin(m * 1.9 + timeSec * 0.18) * W * 0.45 -
                eng.panX * parallax * 0.35 +
                W * 2) %
                W);
            const my =
              ((H * 0.5 +
                Math.cos(m * 2.3 + timeSec * 0.14) * H * 0.42 -
                eng.panY * parallax * 0.35 +
                H * 2) %
                H);
            const mr = 2 + (m % 3) * 1.6;
            ctx.fillStyle =
              m % 2 === 0 ? 'rgba(255, 255, 255, 0.22)' : world.palette.glow + '33';
            ctx.beginPath();
            ctx.arc(mx, my, mr, 0, Math.PI * 2);
            ctx.fill();
          }

          // Center camera transformation
          const centerX = W / 2 - eng.panX;
          const centerY = H / 2 - eng.panY;

          // 3. Render CURRENT LAYER scaled at 10^(fraction)
          const outerScale = Math.pow(10, fraction);
          const outerAlpha = fraction > 0.72 ? Math.max(0, 1 - (fraction - 0.72) / 0.28) : 1.0;

          if (outerAlpha > 0.01) {
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.scale(outerScale, outerScale);
            ctx.globalAlpha = outerAlpha;
            renderWorldLayer(ctx, world, currentLayer, baseRadius, timeSec);
            ctx.restore();
          }

          // 4. Simultaneously fade in & expand NEXT LAYER (currentLayer + 1) scaled at 10^(fraction - 1)
          if (currentLayer < 7) {
            const innerScale = Math.pow(10, fraction - 1);
            const innerAlpha =
              fraction < 0.06 ? 0 : Math.min(1, (fraction - 0.06) / 0.52);

            if (innerAlpha > 0.01) {
              ctx.save();
              ctx.translate(centerX, centerY);
              ctx.scale(innerScale, innerScale);
              ctx.globalAlpha = innerAlpha;

              // Subtle portal ring around emerging micro-world while zooming in
              if (fraction < 0.65) {
                ctx.strokeStyle = world.palette.glow + '88';
                ctx.lineWidth = 4 / Math.max(0.15, innerScale);
                ctx.beginPath();
                ctx.arc(0, 0, baseRadius * 0.72, 0, Math.PI * 2);
                ctx.stroke();
              }

              renderWorldLayer(ctx, world, currentLayer + 1, baseRadius, timeSec);
              ctx.restore();
            }
          }

          // 5. Subtle Pulsing Target Reticle (shows focal dive point)
          const rx = W / 2 + eng.reticleX * (eng.reticlePulse > 0.05 ? eng.reticlePulse : 0);
          const ry = H / 2 + eng.reticleY * (eng.reticlePulse > 0.05 ? eng.reticlePulse : 0);
          const reticleRadius =
            22 + Math.sin(timeSec * 3.5) * 3 + eng.reticlePulse * 24;

          ctx.save();
          ctx.strokeStyle =
            eng.reticlePulse > 0.1
              ? 'rgba(255, 255, 255, 0.85)'
              : 'rgba(255, 255, 255, 0.34)';
          ctx.lineWidth = 1.75;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.arc(rx, ry, reticleRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Center crosshair dot
          ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
          ctx.beginPath();
          ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [playHarmonicChime]);

  // Derived Telemetry Readouts for HUD
  const currentLayerIdx = Math.min(7, Math.max(0, Math.floor(zoomExp)));
  const currentTier = SCALE_TIERS[currentLayerIdx];
  const currentStory = activeWorld.layers[currentLayerIdx];
  const exactMagnification = Math.round(Math.pow(10, zoomExp));

  /**
   * Generate Copy-Ready Code / JSON for Export Modal
   */
  const exportCodeContent = useMemo(() => {
    if (exportTab === 'json') {
      const payload = {
        studio: 'ZoomVerse Studio v1.0',
        worldId: activeWorld.id,
        worldName: activeWorld.name,
        tagline: activeWorld.tagline,
        palette: activeWorld.palette,
        scaleHierarchy: SCALE_TIERS.map((tier, idx) => ({
          layerNumber: idx + 1,
          magnification: tier.magLabel,
          physicalScale: tier.unit,
          domain: tier.domain,
          title: activeWorld.layers[idx].title,
          story: activeWorld.layers[idx].story,
        })),
      };
      return JSON.stringify(payload, null, 2);
    }

    return `import React, { useState, useEffect, useRef } from 'react';

/**
 * <ZoomWorld /> — Zero-Blur Logarithmic Infinite Zoom Canvas Component
 * Configured for "${activeWorld.name}" (${activeWorld.tagline})
 */
const LAYERS = ${JSON.stringify(
      SCALE_TIERS.map((t, i) => ({
        mag: t.magLabel,
        unit: t.unit,
        title: activeWorld.layers[i].title,
        story: activeWorld.layers[i].story,
      })),
      null,
      2
    )};

export function ZoomWorld() {
  const [zoomExp, setZoomExp] = useState(0);
  const canvasRef = useRef(null);
  const targetRef = useRef(0);
  const currentRef = useRef(0);

  useEffect(() => {
    let rafId;
    const render = (now) => {
      const t = now / 1000;
      currentRef.current += (targetRef.current - currentRef.current) * 0.14;
      setZoomExp(currentRef.current);

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);

        const W = rect.width;
        const H = rect.height;
        const layer = Math.min(7, Math.floor(currentRef.current));
        const frac = currentRef.current - layer;

        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '${activeWorld.palette.bgTop}');
        grad.addColorStop(1, '${activeWorld.palette.bgBottom}');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        [layer, layer + 1].forEach((idx, pass) => {
          if (idx > 7) return;
          const scale = pass === 0 ? Math.pow(10, frac) : Math.pow(10, frac - 1);
          const alpha = pass === 0 ? 1 - Math.max(0, (frac - 0.7) / 0.3) : Math.min(1, frac / 0.5);
          ctx.save();
          ctx.translate(W / 2, H / 2);
          ctx.scale(scale, scale);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = idx % 2 === 0 ? '${activeWorld.palette.primary}' : '${activeWorld.palette.secondary}';
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, 120 + Math.sin(t * 2 + idx) * 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeLayer = LAYERS[Math.min(7, Math.floor(zoomExp))];

  return (
    <div className="relative w-full h-[520px] rounded-2xl overflow-hidden bg-slate-950 text-white">
      <canvas
        ref={canvasRef}
        onClick={() => { targetRef.current = Math.min(7.99, targetRef.current + 1); }}
        onContextMenu={(e) => { e.preventDefault(); targetRef.current = Math.max(0, targetRef.current - 1); }}
        className="w-full h-full block cursor-zoom-in"
      />
      <div className="absolute top-4 left-4 p-3 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/15">
        <div className="text-xs font-mono text-amber-300">{activeLayer.mag} · {activeLayer.unit}</div>
        <div className="text-sm font-bold">{activeLayer.title}</div>
        <p className="text-xs text-slate-300">{activeLayer.story}</p>
      </div>
    </div>
  );
}`;
  }, [exportTab, activeWorld]);

  const handleCopyExport = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(exportCodeContent);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = exportCodeContent;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [exportCodeContent]);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-950 text-slate-100 select-none">
      {/* =====================================================================
          1. TOP STUDIO HEADER & 6 PLAYABLE CARTOON WORLDS SWITCHER
         ===================================================================== */}
      <header className="z-30 bg-slate-950/90 backdrop-blur-xl border-b border-white/10 shrink-0">
        <div className="max-w-[1680px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Custom SVG Portal-Atom Logo + Title & Badge */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-pink-500 to-cyan-400 p-[2px] shrink-0 shadow-[0_0_20px_rgba(244,114,182,0.35)]">
              <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center text-amber-300">
                <svg
                  viewBox="0 0 32 32"
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="16" cy="16" r="11" strokeDasharray="4 3" />
                  <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(-30 16 16)" />
                  <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(30 16 16)" />
                  <circle cx="16" cy="16" r="2.8" fill="currentColor" />
                </svg>
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-amber-100 to-cyan-200 bg-clip-text text-transparent truncate">
                  ZoomVerse Studio
                </h1>
                <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                  <Sparkles className="w-3 h-3" />
                  <span>Zero-Blur Procedural Micro-World Engine</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                Logarithmic 1x → 100,000,000x Vector Cartoon Dive · 6 Worlds · 48 Hand-Crafted Scenes
              </p>
            </div>
          </div>

          {/* Right Global Controls: Sound, Auto-Dive Tour, Reset to 1x, HUD Toggle, Export JSX */}
          <div className="flex items-center gap-2">
            {/* Sound Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) {
                  setTimeout(() => playHarmonicChime(currentLayerIdx, 1), 30);
                }
              }}
              title={soundEnabled ? 'Mute Harmonic Scale Chimes' : 'Enable Harmonic Scale Chimes'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                soundEnabled
                  ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                  : 'bg-slate-900 border-white/10 text-slate-400'
              }`}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Auto-Dive Cinematic Tour Play/Pause */}
            <button
              type="button"
              onClick={() => setIsAutoDiving((prev) => !prev)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                isAutoDiving
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_18px_rgba(251,191,36,0.4)]'
                  : 'bg-slate-900 hover:bg-slate-800 text-amber-300 border-amber-400/30'
              }`}
            >
              {isAutoDiving ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">
                {isAutoDiving ? 'Pause Tour' : 'Auto-Dive Cinematic Tour'}
              </span>
              <span className="sm:hidden">{isAutoDiving ? 'Pause' : 'Tour'}</span>
            </button>

            {/* Reset to 1x */}
            <button
              type="button"
              onClick={() => jumpToLayer(0)}
              title="Reset Magnification to 1x Macro World"
              className="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-white/10 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset to 1x</span>
            </button>

            {/* HUD Visibility Toggle */}
            <button
              type="button"
              onClick={() => setHudVisible((v) => !v)}
              title={hudVisible ? 'Hide Floating Telemetry HUD' : 'Show Floating Telemetry HUD'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                hudVisible
                  ? 'bg-slate-900 border-white/15 text-slate-200'
                  : 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300'
              }`}
              aria-label="Toggle HUD Overlay"
            >
              <Eye className="w-4 h-4" />
            </button>

            {/* Primary Export <ZoomWorld /> JSX Button */}
            <button
              type="button"
              onClick={() => {
                setCopied(false);
                setExportOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all cursor-pointer"
            >
              <Code2 className="w-4 h-4" />
              <span>Export &lt;ZoomWorld /&gt; JSX</span>
            </button>
          </div>
        </div>

        {/* 6 Playable Cartoon Worlds Switcher Sub-Bar */}
        <div className="bg-slate-900/80 border-t border-white/5 px-3 sm:px-5 py-2 overflow-x-auto">
          <div className="max-w-[1680px] mx-auto flex items-center gap-2 min-w-max">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mr-1">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>Cartoon Worlds:</span>
            </span>

            {CARTOON_WORLDS.map((w) => {
              const selected = w.id === worldId;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    setWorldId(w.id);
                    playHarmonicChime(currentLayerIdx, 1);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                    selected
                      ? 'bg-white text-slate-950 border-white shadow-[0_0_16px_rgba(255,255,255,0.28)]'
                      : 'bg-slate-950/70 hover:bg-slate-800/90 text-slate-300 border-white/10'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-slate-950 shrink-0"
                    style={{ backgroundColor: w.palette.primary }}
                  />
                  <span>{w.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. FULL-VIEWPORT INTERACTIVE CARTOON ZOOM CANVAS & FLOATING HUD
         ===================================================================== */}
      <main className="relative flex-1 w-full overflow-hidden">
        {/* Full-Bleed High-DPI 60fps Cartoon Canvas */}
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onContextMenu={handleCanvasContextMenu}
          onWheel={handleCanvasWheel}
          className="w-full h-full block cursor-zoom-in"
          aria-label="Infinite Cartoon Micro-World Zoom Canvas"
        />

        {hudVisible && (
          <>
            {/* TOP-LEFT FLOATING SCALE STORY CARD */}
            <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 z-20 max-w-sm sm:max-w-md pointer-events-none">
              <div className="p-4 rounded-2xl bg-slate-950/78 backdrop-blur-xl border border-white/15 shadow-2xl space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{activeWorld.name}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-amber-400/20 text-amber-300 border border-amber-400/35 tabular-nums">
                    Layer {currentLayerIdx + 1} of 8
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  {currentStory.title}
                </h2>

                <p className="text-xs text-slate-300 leading-relaxed">{currentStory.story}</p>

                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/10 text-amber-200 border border-white/10">
                    <MousePointerClick className="w-3.5 h-3.5 text-amber-300" />
                    <span>Click anywhere to dive 10x deeper</span>
                  </span>
                  <span className="text-[10.5px] text-slate-400 font-mono">
                    Right-click / Scroll to ascend
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT FLOATING 8-LAYER QUICK-JUMP LADDER */}
            <aside
              aria-label="8-Layer Quick-Jump Ladder"
              className="hidden lg:flex flex-col gap-1.5 absolute top-5 right-5 z-20 w-64 p-3 rounded-2xl bg-slate-950/78 backdrop-blur-xl border border-white/15 shadow-2xl"
            >
              <div className="px-1.5 pb-1 flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>8-Tier Scale Ladder</span>
                </span>
                <span className="font-mono text-slate-500">Jump</span>
              </div>

              {SCALE_TIERS.map((tier, idx) => {
                const isActive = idx === currentLayerIdx;
                const layerMeta = activeWorld.layers[idx];
                return (
                  <button
                    key={tier.index}
                    type="button"
                    onClick={() => jumpToLayer(idx)}
                    className={`w-full px-2.5 py-1.5 rounded-xl text-left transition-all cursor-pointer border flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/25 to-amber-500/20 border-cyan-400/50 text-white shadow-sm'
                        : 'bg-white/5 hover:bg-white/10 border-transparent text-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold truncate">{layerMeta.title}</div>
                      <div className="text-[10px] font-mono text-slate-400 tabular-nums">
                        {tier.magLabel} · {tier.unit}
                      </div>
                    </div>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isActive ? 'bg-amber-300 animate-pulse' : 'bg-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </aside>

            {/* BOTTOM FLOATING POWERS-OF-TEN SCALE RULER & MAGNIFICATION SLIDER */}
            <div className="absolute bottom-3.5 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 w-[94%] max-w-3xl">
              <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-950/82 backdrop-blur-xl border border-white/15 shadow-2xl flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Live Magnification & Physical Scale Unit Badges */}
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 font-mono text-xs sm:text-sm font-extrabold tabular-nums">
                      {exactMagnification.toLocaleString()}x
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-cyan-200 font-mono text-xs font-bold tabular-nums flex items-center gap-1.5">
                      <Atom className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Scale: {currentTier.unit}</span>
                    </span>
                    <span className="hidden sm:inline text-xs text-slate-400 font-medium">
                      ({currentTier.domain})
                    </span>
                  </div>

                  {/* Quick -10x Zoom Out & +10x Dive Deeper Buttons */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepZoom(-1.0)}
                      disabled={zoomExp <= 0.01}
                      className="px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-white/10 transition-all cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                      <span>-10x Zoom Out</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => stepZoom(1.0)}
                      disabled={zoomExp >= 7.98}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 bg-cyan-500/25 hover:bg-cyan-500/35 disabled:opacity-40 text-cyan-200 border border-cyan-400/40 transition-all cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>+10x Dive Deeper</span>
                    </button>
                  </div>
                </div>

                {/* Smooth Logarithmic Magnification Range Slider (0.00 to 7.99) */}
                <div className="flex items-center gap-3">
                  <Sliders className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input
                    type="range"
                    min={0}
                    max={7.99}
                    step={0.01}
                    value={zoomExp}
                    onChange={handleSliderChange}
                    aria-label="Logarithmic Magnification Depth"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                {/* Powers-of-Ten Ruler Tick Labels */}
                <div className="grid grid-cols-8 text-center text-[9.5px] sm:text-[10px] font-mono text-slate-400 tabular-nums">
                  {SCALE_TIERS.map((tier, idx) => (
                    <button
                      key={tier.index}
                      type="button"
                      onClick={() => jumpToLayer(idx)}
                      className={`truncate cursor-pointer transition-colors ${
                        idx === currentLayerIdx
                          ? 'text-amber-300 font-bold'
                          : 'hover:text-slate-200'
                      }`}
                    >
                      {tier.magLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* =====================================================================
          3. EXPORT <ZOOMWORLD /> JSX & 8-LAYER PARTICLE METADATA JSON MODAL
         ===================================================================== */}
      {exportOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setExportOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-slate-900 border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Export &lt;ZoomWorld /&gt; Infinite Canvas &amp; Particle Schema
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {activeWorld.name} · 8 Logarithmic Tiers (1x → 100,000,000x)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setExportOpen(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Modal Tabs & Copy Button */}
            <div className="px-5 py-2.5 border-b border-white/10 bg-slate-950/60 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setExportTab('jsx');
                    setCopied(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    exportTab === 'jsx'
                      ? 'bg-cyan-400 text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  React &lt;ZoomWorld /&gt; Infinite Canvas JSX
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExportTab('json');
                    setCopied(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    exportTab === 'json'
                      ? 'bg-cyan-400 text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  8-Layer Scale &amp; Particle Metadata JSON
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyExport}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  copied
                    ? 'bg-emerald-400 text-slate-950'
                    : 'bg-white text-slate-950 hover:bg-slate-200'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Code'}</span>
              </button>
            </div>

            {/* Code Preview Pane */}
            <div className="p-4 overflow-auto flex-1 bg-[#060911] text-slate-200">
              <pre className="text-xs font-mono leading-relaxed whitespace-pre overflow-x-auto">
                <code>{exportCodeContent}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}