import { ref, computed } from 'vue'
import type { Project } from '@/types'

const projects: Project[] = [
  {
    id: 1,
    title: 'Nexus Metaverse',
    subtitle: 'Platform Virtual 3D Real-Time',
    description: 'Platform metaverse interaktif dengan dunia virtual 3D dan avatar yang bisa dikustomisasi.',
    longDescription: 'Nexus adalah platform metaverse berbasis web yang memungkinkan pengguna menjelajahi dunia virtual 3D secara real-time. Dibangun dengan Three.js dan WebGL, platform ini mendukung ribuan pengguna simultan dengan latensi rendah. Fitur avatar AI-driven memungkinkan ekspresi wajah dan animasi tubuh yang natural.',
    tags: ['Three.js', 'WebGL', 'React', 'WebRTC'],
    category: 'Web App',
    featured: true,
    year: '2024',
    thumbnail: 'linear-gradient(135deg,#0d0d2e,#1a0d4e,#0d1a4e)',
    thumbnailType: 'color',
    mediaFiles: [
      { type: 'image', url: '', caption: 'Dashboard Utama' },
      { type: 'image', url: '', caption: 'World Builder' },
      { type: 'image', url: '', caption: 'Avatar Creator' }
    ],
    technologies: [
      { name: 'Three.js', icon: '⬡' },
      { name: 'React', icon: '⚛' },
      { name: 'WebRTC', icon: '📡' },
      { name: 'Node.js', icon: '🟢' }
    ],
    features: [
      'Real-time multiplayer 3D world',
      'AI-driven avatar animations',
      'Low-latency voice & video chat',
      'Custom world builder',
      'NFT asset integration',
      'Cross-platform support'
    ],
    stats: [
      { label: 'Total Teknologi', value: '4' },
      { label: 'Fitur Utama', value: '6' },
      { label: 'Pengguna Aktif', value: '10K+' }
    ],
    liveUrl: 'https://nexus.demo.dev',
    githubUrl: 'https://github.com/demo/nexus'
  },
  {
    id: 2,
    title: 'Lowpoly Character',
    subtitle: 'Karakter 3D Low Poly',
    description: 'Karakter pertama menggunakan gaya low poly dengan geometri bersih dan warna vibrant.',
    longDescription: 'Karakter low poly pertama yang dibuat menggunakan Blender dengan fokus pada geometri bersih dan palet warna yang vibrant. Proyek ini merupakan eksplorasi mendalam tentang teknik low poly modeling, rigging karakter, dan animasi dasar. Karakter dioptimalkan untuk penggunaan di game engine maupun web 3D.',
    tags: ['Blender', '3D Modeling', 'Low Poly', 'Rigging'],
    category: '3D Art',
    featured: true,
    year: '2024',
    thumbnail: 'linear-gradient(135deg,#1a0d2e,#2e1a4e,#1a2e4e)',
    thumbnailType: 'color',
    mediaFiles: [
      { type: 'image', url: '', caption: 'Front View' },
      { type: 'image', url: '', caption: 'Side View' },
      { type: 'video', url: '', caption: 'Turntable Animation' }
    ],
    technologies: [
      { name: 'Blender', icon: '🎨' },
      { name: '3D Modeling', icon: '⬡' },
      { name: 'Low Poly', icon: '△' }
    ],
    features: [
      'Low poly modeling technique',
      'Clean geometric shapes',
      'Vibrant color palette',
      'Character design fundamentals',
      'Full rig ready for animation'
    ],
    stats: [
      { label: 'Total Teknologi', value: '3' },
      { label: 'Fitur Utama', value: '4' },
      { label: 'Polygon Count', value: '2.4K' }
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/demo/lowpoly'
  },
  {
    id: 3,
    title: 'Volt Dashboard',
    subtitle: 'Analitik Real-Time',
    description: 'Dashboard analitik dengan visualisasi data 3D dan kontrol pengguna yang intuitif.',
    longDescription: 'Volt adalah platform dashboard analitik enterprise dengan kemampuan visualisasi data 3D real-time. Dibangun untuk menangani jutaan data points, dashboard ini menawarkan chart interaktif, heatmap 3D, dan laporan otomatis berbasis AI.',
    tags: ['Vue.js', 'D3.js', 'Node.js', 'PostgreSQL'],
    category: 'Dashboard',
    featured: true,
    year: '2023',
    thumbnail: 'linear-gradient(135deg,#1a0d0d,#2e0d1a,#1a1a0d)',
    thumbnailType: 'color',
    mediaFiles: [
      { type: 'image', url: '', caption: 'Main Dashboard' },
      { type: 'image', url: '', caption: 'Analytics View' }
    ],
    technologies: [
      { name: 'Vue.js', icon: '💚' },
      { name: 'D3.js', icon: '📊' },
      { name: 'Node.js', icon: '🟢' },
      { name: 'PostgreSQL', icon: '🐘' }
    ],
    features: [
      'Real-time data streaming',
      '3D data visualization',
      'AI-powered insights',
      'Custom report builder',
      'Multi-tenant support'
    ],
    stats: [
      { label: 'Total Teknologi', value: '4' },
      { label: 'Fitur Utama', value: '5' },
      { label: 'Data Points/s', value: '1M+' }
    ],
    liveUrl: 'https://volt.demo.dev',
    githubUrl: 'https://github.com/demo/volt'
  },
  {
    id: 4,
    title: 'Flora Branding',
    subtitle: 'Brand Identity Website',
    description: 'Website brand identitas dengan micro-animation eksklusif dan storytelling visual.',
    longDescription: 'Flora adalah proyek branding digital untuk perusahaan kosmetik premium. Website ini menampilkan storytelling visual yang mendalam dengan micro-interactions yang dirancang secara custom, animasi scroll yang halus, dan desain yang mencerminkan esensi merek.',
    tags: ['Next.js', 'Framer Motion', 'GSAP', 'Figma'],
    category: 'Branding',
    featured: false,
    year: '2023',
    thumbnail: 'linear-gradient(135deg,#0d1a0d,#1a2e1a,#0d2e0d)',
    thumbnailType: 'color',
    mediaFiles: [
      { type: 'image', url: '', caption: 'Landing Page' },
      { type: 'image', url: '', caption: 'Product Page' }
    ],
    technologies: [
      { name: 'Next.js', icon: '▲' },
      { name: 'Framer Motion', icon: '🎯' },
      { name: 'GSAP', icon: '⚡' }
    ],
    features: [
      'Custom scroll animations',
      'Micro-interaction design',
      'Product 3D viewer',
      'Responsive across all devices'
    ],
    stats: [
      { label: 'Total Teknologi', value: '3' },
      { label: 'Fitur Utama', value: '4' },
      { label: 'Lighthouse Score', value: '98' }
    ],
    liveUrl: 'https://flora.demo.dev',
    githubUrl: ''
  },
  {
    id: 5,
    title: 'CryptoTrack Pro',
    subtitle: 'Crypto Portfolio Tracker',
    description: 'Aplikasi pelacak portfolio crypto dengan chart real-time dan alert system.',
    longDescription: 'CryptoTrack Pro adalah aplikasi web untuk melacak portfolio cryptocurrency secara real-time. Dilengkapi dengan chart candlestick interaktif, sistem notifikasi harga, dan analisis teknikal otomatis berbasis machine learning.',
    tags: ['React', 'TypeScript', 'WebSocket', 'TradingView'],
    category: 'FinTech',
    featured: false,
    year: '2023',
    thumbnail: 'linear-gradient(135deg,#0d0d1a,#0a1a2e,#0d1a1a)',
    thumbnailType: 'color',
    mediaFiles: [
      { type: 'image', url: '', caption: 'Portfolio View' },
      { type: 'image', url: '', caption: 'Market Analysis' }
    ],
    technologies: [
      { name: 'React', icon: '⚛' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'WebSocket', icon: '🔌' }
    ],
    features: [
      'Real-time price tracking',
      'Portfolio analytics',
      'Price alert system',
      'Technical analysis tools'
    ],
    stats: [
      { label: 'Total Teknologi', value: '3' },
      { label: 'Fitur Utama', value: '4' },
      { label: 'Coins Tracked', value: '5000+' }
    ],
    liveUrl: 'https://crypto.demo.dev',
    githubUrl: 'https://github.com/demo/crypto'
  },
  {
    id: 6,
    title: 'AI Art Studio',
    subtitle: 'Generative Art Platform',
    description: 'Platform generasi seni AI dengan kontrol parameter visual yang mendalam.',
    longDescription: 'AI Art Studio adalah platform web untuk membuat karya seni digital menggunakan model AI generatif. Pengguna dapat mengontrol setiap aspek dari proses generasi melalui antarmuka parameter yang intuitif, menyimpan preset favorit, dan berbagi karya ke komunitas.',
    tags: ['Python', 'FastAPI', 'Stable Diffusion', 'Vue.js'],
    category: 'AI / Creative',
    featured: false,
    year: '2024',
    thumbnail: 'linear-gradient(135deg,#1a0d1a,#2e0d2e,#1a0d0d)',
    thumbnailType: 'color',
    mediaFiles: [
      { type: 'image', url: '', caption: 'Studio Interface' },
      { type: 'image', url: '', caption: 'Gallery View' }
    ],
    technologies: [
      { name: 'Python', icon: '🐍' },
      { name: 'FastAPI', icon: '⚡' },
      { name: 'Vue.js', icon: '💚' },
      { name: 'Stable Diffusion', icon: '🎨' }
    ],
    features: [
      'Text-to-image generation',
      'Style transfer controls',
      'Community gallery',
      'Prompt engineering tools',
      'Batch generation support'
    ],
    stats: [
      { label: 'Total Teknologi', value: '4' },
      { label: 'Fitur Utama', value: '5' },
      { label: 'Images Generated', value: '500K+' }
    ],
    liveUrl: 'https://aistudio.demo.dev',
    githubUrl: 'https://github.com/demo/aistudio'
  }
]

export function useProjects() {
  const activeFilter = ref('Semua')
  const categories = ['Semua', 'Web App', '3D Art', 'Dashboard', 'Branding', 'FinTech', 'AI / Creative']

  const featured = computed(() => projects.filter(p => p.featured))
  const filtered = computed(() =>
    activeFilter.value === 'Semua'
      ? projects
      : projects.filter(p => p.category === activeFilter.value)
  )

  return { projects, featured, filtered, activeFilter, categories }
}
