import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'

export function useThreeJS(canvasId: string) {
  let renderer: THREE.WebGLRenderer | null = null
  let animId: number | null = null
  const loaded = ref(false)

  function init() {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement
    if (!canvas) return
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 28

    // Particles
    const N = 3000
    const pGeo = new THREE.BufferGeometry()
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const palette = [[0.9, 1, 0.23],[1, 0.23, 0.42],[0.23, 1, 0.85],[0.6, 0.4, 1],[1,1,1]]
    for (let i = 0; i < N; i++) {
      pos[i*3]   = (Math.random() - .5) * 140
      pos[i*3+1] = (Math.random() - .5) * 140
      pos[i*3+2] = (Math.random() - .5) * 90
      const c = palette[Math.floor(Math.random() * palette.length)]
      const b = Math.random() * .3 + .05
      col[i*3] = c[0]*b; col[i*3+1] = c[1]*b; col[i*3+2] = c[2]*b
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: .22, vertexColors: true, transparent: true, opacity: .9 }))
    scene.add(pts)

    // Geometric objects
    const geos = [
      { g: new THREE.TorusKnotGeometry(5, 1.4, 120, 16), c: 0xe8ff3b, p: [14, 2, -8] },
      { g: new THREE.TorusKnotGeometry(3.5, .9, 80, 12), c: 0xff3b6b, p: [-16, 4, -12] },
      { g: new THREE.IcosahedronGeometry(3.5, 1), c: 0x3bffd8, p: [0, -12, -4] },
      { g: new THREE.OctahedronGeometry(3.5, 0), c: 0xe8ff3b, p: [-7, 9, -7] },
      { g: new THREE.TorusGeometry(4, 1, 16, 60), c: 0xaa3bff, p: [6, -6, -14] },
    ]
    const meshes: THREE.Mesh[] = []
    geos.forEach(({ g, c, p }) => {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: .13 }))
      m.position.set(p[0], p[1], p[2])
      scene.add(m)
      meshes.push(m)
    })

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, .3))
    const pl1 = new THREE.PointLight(0xe8ff3b, 2, 80)
    pl1.position.set(10, 10, 10)
    scene.add(pl1)
    const pl2 = new THREE.PointLight(0xff3b6b, 1.5, 60)
    pl2.position.set(-15, -5, 5)
    scene.add(pl2)

    let mx = 0, my = 0, sy = 0
    document.addEventListener('mousemove', e => { mx = (e.clientX/innerWidth-.5)*2; my = (e.clientY/innerHeight-.5)*2 })
    window.addEventListener('scroll', () => { sy = window.scrollY })
    window.addEventListener('resize', () => {
      camera.aspect = innerWidth/innerHeight
      camera.updateProjectionMatrix()
      renderer!.setSize(innerWidth, innerHeight)
    })

    const clock = new THREE.Clock()
    const speeds = [.28,.22,.3,.38,.18]
    function tick() {
      animId = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()
      pts.rotation.y = t * .012; pts.rotation.x = t * .007
      meshes.forEach((m, i) => {
        m.rotation.x = t * speeds[i]; m.rotation.y = t * speeds[i] * .7
      })
      camera.position.x += (mx * 3 - camera.position.x) * .03
      camera.position.y += (-my * 2 - camera.position.y) * .03
      camera.position.z = 28 - sy * .018
      camera.lookAt(0, 0, 0)
      renderer!.render(scene, camera)
    }
    tick()
    loaded.value = true
  }

  onMounted(() => { setTimeout(init, 100) })
  onUnmounted(() => {
    if (animId) cancelAnimationFrame(animId)
    renderer?.dispose()
  })

  return { loaded }
}
