export const categories = [
  {
    id: 1,
    num: '01',
    label: '3D MODELS',
    title: 'Blender & 3D Art',
    route: '/work/3d',
    desc: 'Environment assets, character models, and stylised renders built in Blender — from low-poly game-ready meshes to high-detail composited scenes.',
    tags: ['Blender', '3D Modeling', 'Rigging', 'Texturing', 'Rendering'],
    projects: ['Environment Assets', 'Character Rigs', 'Motion Graphics', 'Game Meshes'],
  },
  {
    id: 2,
    num: '02',
    label: 'GAME PROJECTS',
    title: 'Interactive Games',
    route: '/work/games',
    desc: 'Complete games shipped in Unity — physics-based combat, state-machine AI, immersive 3D worlds, and narrative-driven 2D experiences.',
    tags: ['Unity', 'C#', '3D / 2D', 'Physics', 'AI Systems'],
    projects: ['Ashen Bow', 'In His Steps'],
  },
  {
    id: 3,
    num: '03',
    label: 'FULLSTACK',
    title: 'Web & Engineering',
    route: '/work/web',
    desc: 'Web platforms, ML classifiers, and IoT systems — built across the full stack from real-time audio streaming to embedded sensor dashboards.',
    tags: ['JavaScript', 'Python', 'React', 'ML', 'IoT', 'Embedded C'],
    projects: ['Music Streaming App', 'Malware Detection', 'Smart Parking System'],
  },
]

export const projects = [
  // ── 3D ──────────────────────────────────────────────
  {
    id: 101, categoryId: 1, num: '01', name: 'Environment Assets', year: '2025',
    desc: 'Game-ready environment kits built in Blender — modular rocks, foliage, ruins, and atmospheric props used across Unity levels.',
    tags: ['Blender', '3D Modeling', 'Texturing', 'Unity'],
    icon: '🏔️',
  },
  {
    id: 102, categoryId: 1, num: '02', name: 'Character Rigs', year: '2025',
    desc: 'Full character rigs with custom bone hierarchies, weight painting, and shape keys — exported and animated directly in Unity.',
    tags: ['Blender', 'Rigging', 'Animation', 'Weight Painting'],
    icon: '🦴',
  },
  {
    id: 103, categoryId: 1, num: '03', name: 'Motion Graphics', year: '2024',
    desc: 'Stylised motion graphics and animated sequences produced in Blender — including logo animations, title cards, and looping visuals.',
    tags: ['Blender', 'Animation', 'Motion Design', 'Rendering'],
    icon: '🎬',
  },
  {
    id: 104, categoryId: 1, num: '04', name: 'Game Meshes', year: '2024',
    desc: 'Low-poly and high-poly game meshes optimised for real-time rendering — weapons, props, vehicles, and interactive objects.',
    tags: ['Blender', '3D Modeling', 'UV Mapping', 'PBR'],
    icon: '🎮',
  },

  // ── Games ────────────────────────────────────────────
  {
    id: 1, categoryId: 2, num: '01', name: 'Ashen Bow', year: '2025',
    desc: 'Third-person combat game built in Unity with physics-based projectile mechanics, dynamic AI enemies, and immersive 3D environment design.',
    tags: ['Unity', 'C#', '3D', 'Physics'],
    icon: '🏹',
    photos: ['/games/1.png', '/games/2.png', '/games/3.jpg']
  },
  {
    id: 2, categoryId: 2, num: '02', name: 'In His Steps', year: '2025',
    desc: 'Narrative-driven 2D game with a state-machine AI system, layered level design, and a persistent save system for a seamless story experience.',
    tags: ['Unity', 'C#', '2D', 'State Machine AI'],
    icon: '👣',
    photos: ['/games/4.png', '/games/5.png', '/games/6.png']
  },

  // ── Web & Engineering ─────────────────────────────────
  {
    id: 3, categoryId: 3, num: '01', name: 'Music Streaming App', year: '2024',
    desc: 'Web-based streaming platform with playlist management, real-time playback controls, and a dynamic responsive interface built from scratch.',
    tags: ['JavaScript', 'HTML/CSS', 'Web Audio'],
    icon: '🎵',
  },
  {
    id: 4, categoryId: 3, num: '02', name: 'Malware Detection', year: '2024',
    desc: 'Machine learning classification system using Random Forest to detect and categorize malicious software with high accuracy on real-world datasets.',
    tags: ['Python', 'Random Forest', 'scikit-learn'],
    icon: '🛡️',
  },
  {
    id: 5, categoryId: 3, num: '03', name: 'Smart Parking System', year: '2024',
    desc: 'IoT-powered automated parking solution with real-time occupancy monitoring via embedded sensors and a live dashboard for facility managers.',
    tags: ['IoT', 'Embedded C', 'Sensors'],
    icon: '🅿️',
  },
]


export const skills = [
  {
    title: 'Languages',
    items: ['C#', 'Python', 'C / C++', 'HTML / CSS', 'React'],
  },
  {
    title: 'Creative Tools',
    items: ['Unity', 'Unreal Engine', 'Blender', 'Photoshop', 'Substance Painter 3D', 'VS Code'],
  },
  {
    title: 'Engineering',
    items: ['Machine Learning', 'Physics Simulation', 'AI & State Machines', 'Git', 'Linux', 'IoT & Embedded'],
  },
]
