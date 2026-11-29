export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  image?: string;
  previewUrl?: string;
  deliverables: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
}

export const PROJECTS: CaseStudy[] = [
  {
    id: 'pearl-tea',
    tag: 'interactive webgl // made by f0undr',
    title: 'Pearl Tea: 3D WebGL Boba Experience',
    summary:
      'Engineered by f0undr — a single-file Three.js r170 WebGL showcase featuring a top-down 3D boba cup, interactive straw seal punch, metaball liquid pour, custom GLSL typography, and physics-driven toppings.',
    challenge:
      'Render a tactile, three-section interactive brand experience inside a single fixed WebGL canvas with linear half-float lighting, Voronoi foam dissolve, wavy scroll wipes, and responsive desktop/portrait choreography.',
    solution:
      'Built a custom multi-pass Three.js r170 pipeline combining a 35k-vertex GLB cup with PMREM environment lighting, 1,000-particle blurred metaball liquid, simplex-noise GLSL glyph shaders, and 2D circle-relaxation topping physics.',
    image: '/images/work/pearl-tea.jpg',
    previewUrl: '/pearl-tea.html',
    deliverables: [
      'Three.js r170 WebGL Canvas',
      'GLB Cup & Straw Seal Animation',
      'Metaball Tea & Pearl Shader',
      '3-Section Scroll Choreography',
    ],
    stack: ['Three.js r170', 'GLSL Shaders', 'WebGL2', '2D Physics'],
    metrics: [
      { label: 'Render Pipeline', value: 'Half-Float Linear' },
      { label: 'Liquid Particles', value: '1,000 + Blur' },
      { label: 'Live Preview', value: 'Interactive 3D' },
    ],
  },
  {
    id: 'ai-agents',
    tag: 'autonomous agents',
    title: 'Autonomous Research & Decision Fleet',
    summary:
      'Designed a fleet of 5 coordinated AI agents connected through Model Context Protocol (MCP) to automate regulatory compliance and data intake.',
    challenge:
      'Manual regulatory compliance verification across multi-source documents caused multi-day bottlenecks and inconsistent audit trails.',
    solution:
      'Architected a deterministic 5-agent swarm orchestrated over FastAPI and MCP servers with pgvector retrieval, strict schema validation, and a live trace visualizer.',
    image: '/images/work/ai-agents.jpg',
    deliverables: [
      'Multi-Agent Dispatcher',
      'Custom MCP Connectors',
      'Deterministic Guardrails',
      'Trace Visualizer',
    ],
    stack: ['Python', 'FastAPI', 'Claude SDK', 'PostgreSQL pgvector'],
    metrics: [
      { label: 'Agent Nodes', value: '5 Coordinated' },
      { label: 'Protocol', value: 'MCP v1 Native' },
      { label: 'Schema Enforcement', value: '100% Typed' },
    ],
  },
  {
    id: 'desktop-suite',
    tag: 'cross-platform software',
    title: 'Strata Studio: Desktop Audio & Media Suite',
    summary:
      'Engineered a native cross-platform application for Windows and macOS with sub-5ms audio processing latency and hardware GPU acceleration.',
    challenge:
      'Electron-based media tools consumed excessive RAM and suffered audio buffer jitter during live multi-track DSP processing.',
    solution:
      'Built a Rust-backed Tauri shell paired with a native C++ DSP audio core and Metal/DirectX GPU rendering, reducing memory footprint by 70% while maintaining sub-5ms latency.',
    image: '/images/work/desktop-suite.jpg',
    deliverables: [
      'Windows MSIX & macOS DMG',
      'C++ Audio DSP Core',
      'Hardware Accelerated UI',
      'Offline SQLite Sync',
    ],
    stack: ['Tauri', 'Rust', 'Next.js UI', 'Metal / DirectX'],
    metrics: [
      { label: 'DSP Latency', value: '< 5ms' },
      { label: 'Platforms', value: 'Win & macOS' },
      { label: 'Storage Engine', value: 'Local SQLite' },
    ],
  },
  {
    id: 'game-prototype',
    tag: 'game development',
    title: 'VoxelDrift: Interactive Stylized Simulator',
    summary:
      'Built an interactive physics-driven simulator with custom volumetric shaders, dynamic camera rigs, and cross-platform controller support.',
    challenge:
      'Deliver console-grade stylized volumetric lighting and responsive vehicle physics that run smoothly both natively and inside a browser sandbox.',
    solution:
      'Developed custom compute shaders and rigid-body suspension physics in Godot 4, compiling cleanly to native binaries and WebAssembly for instant browser playtesting.',
    image: '/images/work/game-prototype.jpg',
    deliverables: [
      'Godot Engine Core',
      'Custom HLSL Shaders',
      'WebAssembly Browser Build',
      'Steam-Ready Packaging',
    ],
    stack: ['Godot 4', 'GDScript', 'Compute Shaders', 'Wasm'],
    metrics: [
      { label: 'Target Frame Rate', value: '60+ FPS' },
      { label: 'Engine', value: 'Godot 4.x' },
      { label: 'Web Build', value: 'WebAssembly' },
    ],
  },
];
