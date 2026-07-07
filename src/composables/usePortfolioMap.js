import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { MAP_NODES, SATELLITE_NODES } from '../data/mapNodes.js'

export function usePortfolioMap(containerRef, emit, activeSection) {
  const hoveredNode = ref(null)
  const tooltipPos = ref({ x: 0, y: 0 })
  const nodeLabels = ref([])

  let camera
  let renderer
  let scene
  let clock
  let frameId
  let particles
  let terrain
  let container
  let cleanup = () => {}
  let nodeMeshes = []

  const raycaster = new THREE.Raycaster()
  const mouse = new THREE.Vector2()
  const mouseWorld = { x: 0, y: 0 }
  let hoveredId = null
  let targetCameraPos = new THREE.Vector3(0, 18, 14)

  function isLight() {
    return document.documentElement.classList.contains('light')
  }

  function init(target) {
    const width = target.clientWidth
    const height = target.clientHeight

    scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050505, 0.025)

    camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 200)
    camera.position.set(0, 18, 14)
    camera.lookAt(0, 0, -2)

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x050505)
    target.appendChild(renderer.domElement)

    clock = new THREE.Clock()
    buildTerrain()
    buildGrid()
    buildMainNodes()
    buildSatelliteNodes()
    buildFilaments()
    buildParticles()
  }

  function buildTerrain() {
    const geo = new THREE.PlaneGeometry(60, 60, 40, 40)
    const pos = geo.attributes.position

    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      pos.setY(
        i,
        Math.sin(x * 0.3) * Math.cos(z * 0.3) * 0.6 +
          Math.sin(x * 0.8 + 1) * Math.sin(z * 0.5) * 0.3,
      )
    }

    geo.computeVertexNormals()
    terrain = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color: 0x0a0a12,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      }),
    )
    terrain.rotation.x = -Math.PI / 2
    scene.add(terrain)
  }

  function buildGrid() {
    const grid = new THREE.GridHelper(60, 40, 0x00F0FF, 0x111122)
    grid.material.opacity = 0.08
    grid.material.transparent = true
    scene.add(grid)
  }

  function buildMainNodes() {
    nodeMeshes = []

    MAP_NODES.forEach((node) => {
      const group = new THREE.Group()
      group.position.set(...node.position)

      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(node.size + 0.4, node.size + 0.8, 0.08, 32),
        new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.08 }),
      )
      group.add(base)

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(node.size + 0.2, node.size + 0.35, 48),
        new THREE.MeshBasicMaterial({
          color: node.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.4,
        }),
      )
      ring.rotation.x = -Math.PI / 2
      group.add(ring)

      const ring2 = new THREE.Mesh(
        new THREE.RingGeometry(node.size + 0.6, node.size + 0.75, 48),
        new THREE.MeshBasicMaterial({
          color: node.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.15,
        }),
      )
      ring2.rotation.x = -Math.PI / 2
      group.add(ring2)

      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(node.size, 24, 24),
        new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.75 }),
      )
      sphere.userData.clickable = true
      sphere.userData.nodeId = node.id
      group.add(sphere)

      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 8, 8),
        new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.12 }),
      )
      beam.position.y = 4
      group.add(beam)

      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 8, 8),
        new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.7 }),
      )
      cap.position.y = 8.1
      group.add(cap)

      scene.add(group)
      nodeMeshes.push({ group, sphere, ring, ring2, node })
    })
  }

  function buildSatelliteNodes() {
    SATELLITE_NODES.forEach((sat) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(sat.size, 10, 10),
        new THREE.MeshBasicMaterial({ color: sat.color, transparent: true, opacity: 0.5 }),
      )
      mesh.position.set(...sat.position)
      scene.add(mesh)

      const parent = MAP_NODES[sat.parentIdx].position
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(parent[0], 0.1, parent[2]),
        new THREE.Vector3(sat.position[0], 0.1, sat.position[2]),
      ])
      scene.add(
        new THREE.Line(
          lineGeo,
          new THREE.LineBasicMaterial({ color: sat.color, transparent: true, opacity: 0.12 }),
        ),
      )
    })
  }

  function buildFilaments() {
    ;[
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 3],
      [2, 3],
    ].forEach(([a, b]) => {
      const posA = new THREE.Vector3(...MAP_NODES[a].position)
      const posB = new THREE.Vector3(...MAP_NODES[b].position)
      const mid = posA.clone().add(posB).multiplyScalar(0.5)
      mid.y = 1.5
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(posA.x, 0.2, posA.z),
        mid,
        new THREE.Vector3(posB.x, 0.2, posB.z),
      )
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(30))
      const color = a === 0 || b === 0 ? 0x00F0FF : 0x7000FF
      scene.add(
        new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.18 })),
      )
    })
  }

  function buildParticles() {
    const count = 240
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 55
      positions[i * 3 + 1] = Math.random() * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 55
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particles = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0x00F0FF, size: 0.07, transparent: true, opacity: 0.45 }),
    )
    scene.add(particles)
  }

  function onMouseMove(event) {
    const rect = container.getBoundingClientRect()
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    mouseWorld.x = event.clientX / window.innerWidth - 0.5
    mouseWorld.y = event.clientY / window.innerHeight - 0.5

    raycaster.setFromCamera(mouse, camera)
    const hits = raycaster.intersectObjects(nodeMeshes.map((entry) => entry.sphere))

    if (hits.length > 0) {
      const id = hits[0].object.userData.nodeId
      hoveredId = id
      hoveredNode.value = MAP_NODES.find((node) => node.id === id)
      tooltipPos.value = { x: event.clientX, y: event.clientY }
      container.style.cursor = 'pointer'
      return
    }

    hoveredId = null
    hoveredNode.value = null
    container.style.cursor = 'default'
  }

  function moveCameraToNode(id) {
    const node = MAP_NODES.find((entry) => entry.id === id)
    if (!node) {
      targetCameraPos = new THREE.Vector3(0, 18, 14)
      return
    }
    targetCameraPos = new THREE.Vector3(node.position[0], 12, node.position[2] + 10)
  }

  function onClick() {
    raycaster.setFromCamera(mouse, camera)
    const hits = raycaster.intersectObjects(nodeMeshes.map((entry) => entry.sphere))

    if (hits.length > 0) {
      const id = hits[0].object.userData.nodeId
      moveCameraToNode(id)
      emit('node-click', id)
    }
  }

  function updateNodeLabels() {
    if (!camera || !container) return

    const width = container.clientWidth
    const height = container.clientHeight

    nodeLabels.value = nodeMeshes.map(({ group, node }) => {
      const worldPosition = new THREE.Vector3()
      group.getWorldPosition(worldPosition)
      worldPosition.y += node.size + 1.35

      const projected = worldPosition.clone().project(camera)
      const isVisible = projected.z > -1 && projected.z < 1

      return {
        id: node.id,
        label: node.label.replace('\n', ' '),
        sublabel: node.sublabel,
        color: `#${node.color.toString(16).padStart(6, '0')}`,
        x: (projected.x * 0.5 + 0.5) * width,
        y: (-projected.y * 0.5 + 0.5) * height,
        visible: isVisible,
      }
    })
  }

  function animate() {
    frameId = requestAnimationFrame(animate)
    const t = clock.getElapsedTime()

    camera.position.x += (targetCameraPos.x + mouseWorld.x * 4 - camera.position.x) * 0.02
    camera.position.z += (targetCameraPos.z + mouseWorld.y * -3 - camera.position.z) * 0.02
    camera.position.y += (targetCameraPos.y + mouseWorld.y * -2 - camera.position.y) * 0.02
    camera.lookAt(camera.position.x * 0.2, 0, camera.position.z * 0.2 - 8)

    if (particles) particles.rotation.y = t * 0.025
    if (terrain) terrain.material.opacity = isLight() ? 0.18 : 0.35

    nodeMeshes.forEach(({ group, sphere, ring, ring2, node }, index) => {
      const isHovered = hoveredId === node.id
      const isActive = activeSection.value === node.id
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.5 + index)
      group.position.y = Math.sin(t * 0.8 + index * 1.5) * 0.25
      ring.material.opacity = isHovered || isActive ? 0.72 : 0.3 + pulse * 0.2
      ring2.material.opacity = isHovered || isActive ? 0.42 : 0.05 + pulse * 0.1
      const scale = isHovered || isActive ? 1.2 : 1
      sphere.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1)
    })

    updateNodeLabels()
    renderer.render(scene, camera)
  }

  function onResize() {
    const width = container.clientWidth
    const height = container.clientHeight
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
  }

  watch(
    () => activeSection.value,
    (id) => moveCameraToNode(id),
  )

  onMounted(() => {
    container = containerRef.value
    init(container)
    animate()
    container.addEventListener('mousemove', onMouseMove)
    container.addEventListener('click', onClick)
    window.addEventListener('resize', onResize)

    cleanup = () => {
      cancelAnimationFrame(frameId)
      container.removeEventListener('mousemove', onMouseMove)
      container.removeEventListener('click', onClick)
      window.removeEventListener('resize', onResize)
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) object.material.dispose()
      })
      renderer.dispose()
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement)
    }
  })

  onUnmounted(() => cleanup())

  return { hoveredNode, tooltipPos, nodeLabels }
}
