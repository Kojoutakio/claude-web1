import { onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

export function useThreeScene(canvasId: string) {
  let renderer: THREE.WebGLRenderer
  let scene: THREE.Scene
  let camera: THREE.PerspectiveCamera
  let animId: number
  let mouseX = 0, mouseY = 0
  let scrollY = 0
  const geoObjs: THREE.Mesh[] = []
  let particles: THREE.Points
  const clock = new THREE.Clock()

  function init() {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement
    if (!canvas) { console.warn('Canvas not found:', canvasId); return }

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 30

    // Particles
    const geo = new THREE.BufferGeometry()
    const N = 2800
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const palette: [number,number,number][] = [
      [232/255, 255/255, 59/255],
      [255/255, 59/255, 107/255],
      [59/255, 255/255, 216/255],
      [1, 1, 1]
    ]
    for (let i = 0; i < N; i++) {
      pos[i*3]   = (Math.random()-0.5)*130
      pos[i*3+1] = (Math.random()-0.5)*130
      pos[i*3+2] = (Math.random()-0.5)*90
      const c = palette[Math.floor(Math.random()*palette.length)]
      const t = Math.random()*.35 + .08
      col[i*3] = c[0]*t; col[i*3+1] = c[1]*t; col[i*3+2] = c[2]*t
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    particles = new THREE.Points(geo, new THREE.PointsMaterial({
      size: .22, vertexColors: true, transparent: true, opacity: .85
    }))
    scene.add(particles)

    // Wireframe geometry objects — FIX: no broken optional-call syntax
    function makeWire(g: THREE.BufferGeometry, color: number, x: number, y: number, z: number) {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
        color, wireframe: true, transparent: true, opacity: .14
      }))
      m.position.set(x, y, z)
      scene.add(m)
      geoObjs.push(m)
      return m
    }
    makeWire(new THREE.TorusKnotGeometry(5, 1.5, 128, 16), 0xe8ff3b, 16, 2, -10)
    makeWire(new THREE.TorusKnotGeometry(3.5, .9, 80, 12), 0xff3b6b, -18, 6, -15)
    makeWire(new THREE.IcosahedronGeometry(3.5, 1), 0x3bffd8, 0, -13, -5)
    makeWire(new THREE.OctahedronGeometry(4, 0), 0xe8ff3b, -9, 9, -8)
    makeWire(new THREE.TorusGeometry(6, .4, 16, 80), 0xa855f7, 5, -5, -20)

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, .25))
    const pl = new THREE.PointLight(0xe8ff3b, 1.5, 80)
    pl.position.set(10, 10, 10)
    scene.add(pl)
    const pl2 = new THREE.PointLight(0xff3b6b, 1, 60)
    pl2.position.set(-15, -5, 5)
    scene.add(pl2)

    window.addEventListener('mousemove', onMouse)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    animate()
  }

  function onMouse(e: MouseEvent) {
    mouseX = (e.clientX / window.innerWidth - .5) * 2
    mouseY = (e.clientY / window.innerHeight - .5) * 2
  }
  function onScroll() { scrollY = window.scrollY }
  function onResize() {
    if (!renderer || !camera) return
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }

  function animate() {
    animId = requestAnimationFrame(animate)
    const t = clock.getElapsedTime()

    if (particles) {
      particles.rotation.y = t * .012
      particles.rotation.x = t * .006
    }

    // FIX: plain array access — no broken syntax
    if (geoObjs[0]) { geoObjs[0].rotation.x = t*.30; geoObjs[0].rotation.y = t*.20 }
    if (geoObjs[1]) { geoObjs[1].rotation.x = -t*.22; geoObjs[1].rotation.z = t*.15 }
    if (geoObjs[2]) { geoObjs[2].rotation.x = t*.18; geoObjs[2].rotation.y = t*.28 }
    if (geoObjs[3]) { geoObjs[3].rotation.y = t*.40; geoObjs[3].rotation.z = t*.12 }
    if (geoObjs[4]) { geoObjs[4].rotation.z = t*.08; geoObjs[4].rotation.x = t*.05 }

    camera.position.x += (mouseX * 3 - camera.position.x) * .03
    camera.position.y += (-mouseY * 2 - camera.position.y) * .03
    camera.position.z = 30 - scrollY * .018
    camera.lookAt(0, 0, 0)

    renderer.render(scene, camera)
  }

  onMounted(init)
  onUnmounted(() => {
    cancelAnimationFrame(animId)
    window.removeEventListener('mousemove', onMouse)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    renderer?.dispose()
  })
}
