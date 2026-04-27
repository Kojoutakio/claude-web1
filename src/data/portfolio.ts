import type { Profile, Project } from '@/types'

export const profile: Profile = {
  name: 'Arief Nusa',
  title: 'Creative Developer & 3D Artist',
  tagline: 'Membangun pengalaman digital yang tak terlupakan',
  bio: 'Saya adalah developer kreatif yang menggabungkan seni 3D, desain UI/UX, dan teknologi web terkini untuk menghadirkan pengalaman digital yang memukau.',
  bioExtra: 'Setiap proyek adalah perjalanan baru — dari konsep abstrak menjadi karya yang hidup dan berinteraksi dengan penggunanya.',
  avatar: null,
  skills: ['Three.js / WebGL', 'Vue 3 / TypeScript', 'Blender / 3D Modeling', 'React / Next.js', 'GSAP Animation', 'Node.js / API', 'UI/UX Design', 'Figma'],
  stats: [
    { value: '50+', label: 'Proyek Selesai', accent: '#e8ff3b' },
    { value: '5', label: 'Tahun Pengalaman', accent: '#fff' },
    { value: '30+', label: 'Klien Puas', accent: '#3bffd8' },
    { value: '∞', label: 'Kreativitas', accent: '#ff3b6b' }
  ],
  social: [
    { label: 'GitHub', url: 'https://github.com', icon: 'GH' },
    { label: 'LinkedIn', url: 'https://linkedin.com', icon: 'LI' },
    { label: 'Instagram', url: 'https://instagram.com', icon: 'IG' },
    { label: 'Email', url: 'mailto:halo@porto.dev', icon: '✉' }
  ]
}

export const projects: Project[] = [
  {
    id: 'nexus-platform',
    title: 'Nexus Digital Platform',
    subtitle: 'Web App · 2024',
    description: 'Platform metaverse interaktif dengan dunia virtual 3D real-time.',
    longDescription: 'Nexus adalah platform metaverse web-based yang memungkinkan pengguna menjelajahi dunia virtual 3D secara real-time. Dibangun dengan Three.js dan WebGL, platform ini mendukung avatar yang dapat dikustomisasi, ruang kolaborasi virtual, dan sistem ekonomi digital terintegrasi.',
    tags: ['Three.js', 'React', 'WebGL'],
    techStack: ['Three.js', 'React', 'Node.js'],
    keyFeatures: ['Real-time 3D world rendering', 'Customizable avatars', 'Virtual collaboration spaces', 'Digital economy system'],
    totalTech: 3,
    mainFeatures: 4,
    media: [
      { type: 'image', src: '', alt: 'Nexus Platform Screenshot' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
    year: 2024,
    category: 'Web App',
    color: '#e8ff3b'
  },
  {
    id: 'lowpoly-character',
    title: 'Lowpoly Character',
    subtitle: '3D Art · 2024',
    description: 'Karakter low poly pertama dengan fokus geometri bersih dan warna cerah.',
    longDescription: 'Proyek karakter 3D pertama saya menggunakan teknik low poly. Fokus pada geometri bersih, warna yang vibrant, dan estetika anime-inspired. Dibuat menggunakan Blender dengan workflow yang efisien dan pipeline rendering yang optimal.',
    tags: ['Blender', '3D Modeling', 'Low Poly'],
    techStack: ['Blender', '3D Modeling', 'Low Poly'],
    keyFeatures: ['Low poly modeling technique', 'Clean geometric shapes', 'Vibrant color palette', 'Character design fundamentals'],
    totalTech: 3,
    mainFeatures: 4,
    media: [
      { type: 'image', src: '', alt: 'Lowpoly Character Front' }
    ],
    githubUrl: 'https://github.com',
    featured: true,
    year: 2024,
    category: '3D Art',
    color: '#ff3b6b'
  },
  {
    id: 'flora-branding',
    title: 'Flora Branding',
    subtitle: 'Branding · 2024',
    description: 'Website brand identitas dengan micro-animation eksklusif.',
    longDescription: 'Proyek branding komprehensif untuk Flora, sebuah startup di industri sustainable fashion. Mencakup identitas visual, website interaktif dengan micro-animations yang dikerjakan menggunakan Framer Motion, dan panduan brand yang lengkap.',
    tags: ['Next.js', 'Framer', 'Branding'],
    techStack: ['Next.js', 'Framer Motion', 'Figma'],
    keyFeatures: ['Custom micro-animations', 'Sustainable design aesthetic', 'Responsive across all devices', 'Brand guideline included'],
    totalTech: 3,
    mainFeatures: 4,
    media: [
      { type: 'image', src: '', alt: 'Flora Branding' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false,
    year: 2024,
    category: 'Branding',
    color: '#3bffd8'
  },
  {
    id: 'volt-dashboard',
    title: 'Volt Dashboard',
    subtitle: 'Dashboard · 2023',
    description: 'Dashboard analitik real-time dengan visualisasi data 3D.',
    longDescription: 'Volt adalah dashboard analitik enterprise-grade yang menampilkan data bisnis secara real-time dengan visualisasi 3D yang intuitif. Dibangun menggunakan React dan D3.js, dilengkapi dengan fitur predictive analytics berbasis machine learning.',
    tags: ['Node.js', 'GSAP', 'D3.js'],
    techStack: ['React', 'Node.js', 'D3.js', 'Python ML'],
    keyFeatures: ['Real-time data streaming', '3D data visualization', 'Predictive analytics AI', 'Multi-user collaboration'],
    totalTech: 4,
    mainFeatures: 4,
    media: [
      { type: 'image', src: '', alt: 'Volt Dashboard' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false,
    year: 2023,
    category: 'Dashboard',
    color: '#e8ff3b'
  },
  {
    id: 'cosmic-ui',
    title: 'Cosmic UI Kit',
    subtitle: 'Design System · 2023',
    description: 'Sistem desain berbasis komponen dengan tema galaksi.',
    longDescription: 'Cosmic UI Kit adalah design system lengkap yang terinspirasi dari keindahan alam semesta. Berisi 200+ komponen Vue yang dapat dikustomisasi, dokumentasi interaktif, dan tooling untuk pengembangan yang cepat.',
    tags: ['Vue 3', 'TypeScript', 'Storybook'],
    techStack: ['Vue 3', 'TypeScript', 'Storybook', 'Vite'],
    keyFeatures: ['200+ components', 'Dark/light mode toggle', 'Full TypeScript support', 'Interactive documentation'],
    totalTech: 4,
    mainFeatures: 4,
    media: [
      { type: 'image', src: '', alt: 'Cosmic UI Kit' }
    ],
    githubUrl: 'https://github.com',
    featured: false,
    year: 2023,
    category: 'Design System',
    color: '#a855f7'
  }
]
