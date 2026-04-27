import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'

export function useThreeBackground(canvasId: string) {
  let renderer: THREE.WebGLRenderer
  let scene: THREE.Scene
  let camera: THREE.PerspectiveCamera
  let animFrameId: number
  let mouseX = 0
  let mouseY = 0
  let scrollY = 0

  const isReady = ref(false)

  const geoObjects: { mesh: THREE.Mesh; speedX: number; speedY: number; speedZ: number }[] = []

  const onMouseMove = (e: MouseEvent) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2
  }

  const onScroll = () => {
    scrollY = window.scrollY
  }

  const onResize = () => {
    if (!renderer || !camera) return
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }

  function addGeo(
    geometry: THREE.BufferGeometry,
    color: number,
    x: number, y: number, z: number,
    sx = 0.3, sy = 0.2, sz = 0.1
  ) {
    const mat = new THREE.MeshBasicMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.12
    })
    const mesh = new THREE.Mesh(geometry, mat)
    mesh.position.set(x, y, z)
    scene.add(mesh)
    geoObjects.push({ mesh, speedX: sx, speedY: sy, speedZ: sz })
    return mesh
  }

  onMounted(() => {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement
    if (!canvas) return

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 30

    // Particles
    const N = 3000
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const palette = [
      [232 / 255, 255 / 255, 59 / 255],
      [255 / 255, 59 / 255, 107 / 255],
      [59 / 255, 255 / 255, 216 / 255],
      [1, 1, 1]
    ]
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 140
      pos[i * 3 + 1] = (Math.random() - 0.5) * 140
      pos[i * 3 + 2] = (Math.random() - 0.5) * 90
      const c = palette[Math.floor(Math.random() * palette.length)]
      const t = Math.random() * 0.35 + 0.05
      col[i * 3] = c[0] * t
      col[i * 3 + 1] = c[1] * t
      col[i * 3 + 2] = c[2] * t
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const pMat = new THREE.PointsMaterial({ size: 0.22, vertexColors: true, transparent: true, opacity: 0.85 })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // Geometric objects
    addGeo(new THREE.TorusKnotGeometry(5, 1.5, 128, 16), 0xe8ff3b, 16, 2, -12, 0.28, 0.18, 0.09)
    addGeo(new THREE.TorusKnotGeometry(3.5, 0.9, 80, 12), 0xff3b6b, -18, 6, -16, 0.22, 0.15, 0.12)
    addGeo(new THREE.IcosahedronGeometry(3.5, 1), 0x3bffd8, 2, -13, -6, 0.18, 0.28, 0.08)
    addGeo(new THREE.OctahedronGeometry(4, 0), 0xe8ff3b, -9, 9, -9, 0.35, 0.12, 0.18)
    addGeo(new THREE.TorusGeometry(4, 1, 16, 48), 0x3bffd8, 20, -10, -14, 0.15, 0.32, 0.22)
    addGeo(new THREE.DodecahedronGeometry(3, 0), 0xff3b6b, -22, -6, -10, 0.25, 0.2, 0.15)

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const pl1 = new THREE.PointLight(0xe8ff3b, 1.5, 80)
    pl1.position.set(10, 10, 10)
    scene.add(pl1)

    const clock = new THREE.Clock()

    function animate() {
      animFrameId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      particles.rotation.y = t * 0.012
      particles.rotation.x = t * 0.006

      geoObjects.forEach(({ mesh, speedX, speedY, speedZ }) => {
        mesh.rotation.x += speedX * 0.01
        mesh.rotation.y += speedY * 0.01
        mesh.rotation.z += speedZ * 0.01
      })

      camera.position.x += (mouseX * 3 - camera.position.x) * 0.025
      camera.position.y += (-mouseY * 2 - camera.position.y) * 0.025
      camera.position.z = 30 - scrollY * 0.015
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animate()
    isReady.value = true

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('scroll', onScroll)
    window.addEventListener('resize', onResize)
  })

  onUnmounted(() => {
    cancelAnimationFrame(animFrameId)
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    renderer?.dispose()
  })

  return { isReady }
}
