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
    id: 'record-wall',
    tag: 'interactive web // made by f0undr',
    title: 'Record Wall: Interactive Living-Room Vinyl Shelf',
    summary:
      'Built by f0undr: a single-file interactive living-room wall with a 44-spine pull-out vinyl shelf, 12 illustrated album covers, procedural plain sleeves, and Web Audio API vinyl synthesis.',
    challenge:
      'Lock a smart-home projection UI and 44 interactive record spines onto a 1600x893 living-room photograph so every sleeve unfolds seamlessly from its spine with synthesized audio.',
    solution:
      'Engineered a responsive cover-scaled canvas with plain CSS and vanilla JavaScript, canvas-generated sleeve motifs, rotating tonearm and vinyl disc, and Web Audio API crackle, triangle pad, and arpeggio playback.',
    previewUrl: '/record-wall.html',
    deliverables: [
      '1600x893 Cover-Scaled Scene',
      '44-Spine Pull-Out Shelf',
      'Sleeve Unfold & Vinyl Spin',
      'Web Audio API Synthesizer',
    ],
    stack: ['Vanilla JS', 'HTML5 Canvas', 'Web Audio API', 'CSS3'],
    metrics: [
      { label: 'Library Size', value: '44 Vinyl Spines' },
      { label: 'Audio Engine', value: 'Web Audio Synth' },
      { label: 'Live Preview', value: 'Interactive' },
    ],
  },
  {
    id: 'woofle',
    tag: '3d webgl // made by f0undr',
    title: 'Woofle: Travelling 3D Dog Treats Experience',
    summary:
      'Built by f0undr: a four-section Three.js 0.160.0 landing page featuring puffed 3D doypack pouches, an intro video stamp, a pinned flipping showcase, an ingredient storm, and a 3-pack builder.',
    challenge:
      'Have a single 3D pouch travel continuously from an interactive hero arc into a pinned 180-degree flipping showcase and land cleanly onto its own tilting card in the shop grid.',
    solution:
      'Constructed custom puffed PlaneGeometry pouches with RoomEnvironment lighting, procedural canvas nutrition backs, feathered radial colour reveals, and DOM-synced Three.js screen-space projection.',
    previewUrl: '/woofle.html',
    deliverables: [
      'Three.js 0.160.0 3D Pouches',
      'Procedural Nutrition Back',
      'Pinned Flip & Storm Section',
      '3-Pack Builder & Cart Flight',
    ],
    stack: ['Three.js', 'WebGL', 'HTML5 Canvas', 'Vanilla JS'],
    metrics: [
      { label: '3D Geometry', value: 'Puffed Doypack' },
      { label: 'Recipes', value: '5 Flavours' },
      { label: 'Live Preview', value: 'Interactive 3D' },
    ],
  },
  {
    id: 'client-ai-apk',
    tag: 'android ai // $200 commission',
    title: 'ai.apk — Custom Android AI Application',
    summary:
      'Client Name: Private Client. Delivered a custom-built Android AI assistant package (ai.apk) tailored to client specifications for a $200 project commission.',
    challenge:
      'Package a fast, reliable AI assistant workflow into a standalone Android APK deliverable ready for direct device installation.',
    solution:
      'Built and compiled the complete ai.apk Android package with clean UI, responsive prompt handling, and direct APK delivery for the client.',
    deliverables: [
      'Signed ai.apk Android Build',
      'Custom AI Assistant Flow',
      'Mobile-First Interface',
      'Direct Device Deployment',
    ],
    stack: ['Android', 'APK Build', 'AI Integration', 'Mobile UI'],
    metrics: [
      { label: 'Client', value: 'Private Client' },
      { label: 'Deliverable', value: 'ai.apk' },
      { label: 'Project Fee', value: '$200' },
    ],
  },
];
