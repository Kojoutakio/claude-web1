import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'lowpoly-character',
    title: 'Lowpoly Character',
    subtitle: '3D Game-Ready Asset',
    description: 'Karakter low poly pertama dengan style vibrant dan geometri bersih.',
    longDescription: 'The first character I made using the low poly character style. I am still learning to develop this skill/style with focus on clean geometry and vibrant colors. The character features a clean T-pose suitable for rigging and animation, with a carefully chosen vibrant color palette that pops in any lighting condition.',
    tags: [
      { label: 'Blender', color: 'yellow' },
      { label: '3D Modeling', color: 'teal' },
      { label: 'Low Poly', color: 'purple' }
    ],
    technologies: ['Blender', '3D Modeling', 'Low Poly'],
    keyFeatures: [
      'Low poly modeling technique',
      'Clean geometric shapes',
      'Vibrant color palette',
      'Character design fundamentals',
      'Game-ready topology',
      'UV unwrapped & textured'
    ],
    stats: [
      { label: 'Total Teknologi', value: '3' },
      { label: 'Fitur Utama', value: '4' },
      { label: 'Polygon Count', value: '1.2K' },
      { label: 'Render Time', value: '2m' }
    ],
    media: [
      { type: 'image', url: 'https://placehold.co/800x500/1a1a2e/e8ff3b?text=Lowpoly+Character+Front', caption: 'Front View' },
      { type: 'image', url: 'https://placehold.co/800x500/1a1a2e/3bffd8?text=Lowpoly+Character+Side', caption: 'Side View' },
      { type: 'image', url: 'https://placehold.co/800x500/1a1a2e/ff3b6b?text=Wireframe+View', caption: 'Wireframe' }
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    year: 2024,
    category: '3D Modeling'
  },
  {
    id: 'nexus-platform',
    title: 'Nexus Digital Platform',
    subtitle: 'Metaverse Web Experience',
    description: 'Platform metaverse interaktif dengan dunia virtual 3D real-time.',
    longDescription: 'A full-scale metaverse platform featuring real-time 3D world rendering, customizable avatars, and social interaction spaces. Built with Three.js and WebGL for stunning visuals, with a Node.js backend handling thousands of concurrent users.',
    tags: [
      { label: 'Three.js', color: 'yellow' },
      { label: 'React', color: 'red' },
      { label: 'WebGL', color: 'teal' }
    ],
    technologies: ['Three.js', 'React', 'WebGL', 'Node.js', 'Socket.io'],
    keyFeatures: [
      'Real-time 3D world rendering',
      'Customizable 3D avatars',
      'Social interaction spaces',
      'WebGL shader effects',
      'Multi-user support',
      'Spatial audio integration'
    ],
    stats: [
      { label: 'Total Teknologi', value: '5' },
      { label: 'Fitur Utama', value: '6' },
      { label: 'Active Users', value: '500+' },
      { label: 'FPS Target', value: '60' }
    ],
    media: [
      { type: 'image', url: 'https://placehold.co/800x500/0d0d1a/e8ff3b?text=Nexus+World+View', caption: 'World Overview' },
      { type: 'image', url: 'https://placehold.co/800x500/0d0d1a/3bffd8?text=Avatar+Customizer', caption: 'Avatar System' },
      { type: 'image', url: 'https://placehold.co/800x500/0d0d1a/ff3b6b?text=Social+Hub', caption: 'Social Hub' }
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    year: 2024,
    category: 'Web App'
  },
  {
    id: 'flora-branding',
    title: 'Flora Brand Identity',
    subtitle: 'Digital Branding & Motion',
    description: 'Website brand identitas dengan micro-animation eksklusif dan storytelling visual.',
    longDescription: 'A comprehensive brand identity system for Flora, a sustainable beauty startup. Featuring an immersive website with custom scroll-triggered animations, particle effects representing organic growth, and a design language that blends natural aesthetics with modern minimalism.',
    tags: [
      { label: 'Next.js', color: 'teal' },
      { label: 'Framer', color: 'yellow' },
      { label: 'GSAP', color: 'purple' }
    ],
    technologies: ['Next.js', 'Framer Motion', 'GSAP', 'TypeScript', 'Tailwind'],
    keyFeatures: [
      'Custom scroll animations',
      'Particle growth system',
      'Brand design system',
      'Motion design',
      'Performance optimized',
      'Responsive design'
    ],
    stats: [
      { label: 'Total Teknologi', value: '5' },
      { label: 'Fitur Utama', value: '6' },
      { label: 'Lighthouse', value: '98' },
      { label: 'Load Time', value: '0.8s' }
    ],
    media: [
      { type: 'image', url: 'https://placehold.co/800x500/0d1a0d/3bffd8?text=Flora+Homepage', caption: 'Homepage' },
      { type: 'image', url: 'https://placehold.co/800x500/0d1a0d/e8ff3b?text=Brand+System', caption: 'Brand System' }
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    year: 2024,
    category: 'Branding'
  },
  {
    id: 'volt-dashboard',
    title: 'Volt Analytics Dashboard',
    subtitle: 'Real-time Data Visualization',
    description: 'Dashboard analitik real-time dengan visualisasi data 3D dan kontrol intuitif.',
    longDescription: 'An enterprise analytics dashboard featuring real-time data visualization with 3D chart capabilities, customizable widget system, and AI-powered insights. Handles massive datasets with virtual scrolling and WebWorker processing.',
    tags: [
      { label: 'Vue.js', color: 'teal' },
      { label: 'D3.js', color: 'yellow' },
      { label: 'Node.js', color: 'red' }
    ],
    technologies: ['Vue.js', 'D3.js', 'Node.js', 'PostgreSQL', 'Redis'],
    keyFeatures: [
      'Real-time data streaming',
      '3D chart visualizations',
      'Drag-drop widget system',
      'AI anomaly detection',
      'Export to PDF/Excel',
      'Dark/light theme'
    ],
    stats: [
      { label: 'Total Teknologi', value: '5' },
      { label: 'Fitur Utama', value: '6' },
      { label: 'Data Points', value: '1M+' },
      { label: 'Update Rate', value: '100ms' }
    ],
    media: [
      { type: 'image', url: 'https://placehold.co/800x500/1a0d0d/ff3b6b?text=Volt+Dashboard', caption: 'Main Dashboard' },
      { type: 'image', url: 'https://placehold.co/800x500/1a0d0d/e8ff3b?text=Analytics+View', caption: 'Analytics' }
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    year: 2023,
    category: 'Dashboard'
  },
  {
    id: 'pixel-quest',
    title: 'Pixel Quest',
    subtitle: 'Browser-Based RPG Game',
    description: 'Game RPG berbasis browser dengan sistem combat turn-based dan crafting.',
    longDescription: 'A fully featured browser-based RPG game with procedurally generated dungeons, turn-based combat system, item crafting, and multiplayer co-op. Built entirely with vanilla TypeScript and WebGL for maximum performance.',
    tags: [
      { label: 'TypeScript', color: 'blue' },
      { label: 'WebGL', color: 'teal' },
      { label: 'Game Dev', color: 'red' }
    ],
    technologies: ['TypeScript', 'WebGL', 'Canvas API', 'WebSocket', 'Deno'],
    keyFeatures: [
      'Procedural dungeon generation',
      'Turn-based combat',
      'Item crafting system',
      'Multiplayer co-op',
      'Pixel art rendering',
      'Save/load system'
    ],
    stats: [
      { label: 'Total Teknologi', value: '5' },
      { label: 'Fitur Utama', value: '6' },
      { label: 'Dungeon Rooms', value: '∞' },
      { label: 'Item Types', value: '200+' }
    ],
    media: [
      { type: 'image', url: 'https://placehold.co/800x500/0d0a1a/9b59b6?text=Pixel+Quest+World', caption: 'Game World' },
      { type: 'image', url: 'https://placehold.co/800x500/0d0a1a/3bffd8?text=Combat+System', caption: 'Combat' }
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    year: 2023,
    category: 'Game'
  },
  {
    id: 'aura-app',
    title: 'Aura Mobile App',
    subtitle: 'Wellness & Meditation App',
    description: 'Aplikasi mobile wellness dengan AI personalization dan guided meditation.',
    longDescription: 'A comprehensive wellness application featuring AI-personalized meditation sessions, mood tracking with pattern recognition, breathwork exercises, and sleep optimization tools. Designed with a calming, organic aesthetic.',
    tags: [
      { label: 'Vue Native', color: 'teal' },
      { label: 'AI/ML', color: 'purple' },
      { label: 'UX Design', color: 'yellow' }
    ],
    technologies: ['Vue Native', 'TensorFlow.js', 'Firebase', 'Node.js'],
    keyFeatures: [
      'AI meditation personalization',
      'Mood pattern tracking',
      'Guided breathwork',
      'Sleep optimization',
      'Progress analytics',
      'Community features'
    ],
    stats: [
      { label: 'Total Teknologi', value: '4' },
      { label: 'Fitur Utama', value: '6' },
      { label: 'Daily Users', value: '2K+' },
      { label: 'Rating', value: '4.9★' }
    ],
    media: [
      { type: 'image', url: 'https://placehold.co/800x500/0a1a1a/3bffd8?text=Aura+Home', caption: 'Home Screen' },
      { type: 'image', url: 'https://placehold.co/800x500/0a1a1a/e8ff3b?text=Meditation+Mode', caption: 'Meditation' }
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    year: 2023,
    category: 'Mobile'
  }
]
