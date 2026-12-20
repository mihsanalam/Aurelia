import { useLayoutEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

function createGemGeometry() {
  const profile = [
    [0.0, -0.52],
    [0.2, -0.36],
    [0.43, -0.17],
    [0.62, 0.0],
    [0.62, 0.06],
    [0.48, 0.22],
    [0.37, 0.31],
  ].map(([x, y]) => new THREE.Vector2(x, y))

  return new THREE.LatheGeometry(profile, 16)
}

export default function RingScene({ modelRef, fallbackImage }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useLayoutEffect(() => {
    if (failed) return
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch (error) {
      setFailed(true)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.outputColorSpace = THREE.SRGBColorSpace

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60)
    camera.position.set(0, 0.04, 6.2)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = environment.texture

    const key = new THREE.DirectionalLight(0xfff1d6, 2.8)
    key.position.set(3.4, 5, 4.6)
    const rim = new THREE.DirectionalLight(0xd6e4ff, 1.5)
    rim.position.set(-4.5, 2.2, -3.4)
    const glow = new THREE.PointLight(0xffc27a, 14, 16, 2)
    glow.position.set(-2.6, -1.4, 3.4)
    scene.add(key, rim, glow)

    const model = new THREE.Group()
    const ring = new THREE.Group()

    const gold = new THREE.MeshStandardMaterial({
      color: 0xd8a752,
      metalness: 1,
      roughness: 0.22,
      envMapIntensity: 1.4,
    })
    const stone = new THREE.MeshPhysicalMaterial({
      color: 0xf4f8ff,
      metalness: 0.2,
      roughness: 0.02,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMapIntensity: 3.4,
      flatShading: true,
    })
    const gemMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf3f8ff,
      metalness: 0.15,
      roughness: 0.02,
      transparent: true,
      opacity: 0.8,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMapIntensity: 3.0,
      reflectivity: 1,
      ior: 2.3,
      flatShading: true,
    })

    const band = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.15, 48, 180), gold)
    ring.add(band)

    const shoulders = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 0.56, 32), gold)
    shoulders.position.y = 1.12
    ring.add(shoulders)

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 20, 80), gold)
    collar.rotation.x = Math.PI / 2
    collar.position.y = 1.36
    ring.add(collar)

    const haloGeometry = new THREE.OctahedronGeometry(0.07, 0)
    for (let index = 0; index < 20; index += 1) {
      const angle = (index / 20) * Math.PI * 2
      const haloStone = new THREE.Mesh(haloGeometry, stone)
      haloStone.position.set(Math.cos(angle) * 0.575, 1.41, Math.sin(angle) * 0.575)
      haloStone.rotation.set(angle, angle * 0.7, 0)
      ring.add(haloStone)
    }

    const gem = new THREE.Mesh(createGemGeometry(), gemMaterial)
    gem.position.y = 1.36
    ring.add(gem)

    const prongGeometry = new THREE.SphereGeometry(0.08, 16, 16)
    ;[45, 135, 225, 315].forEach((degrees) => {
      const angle = (degrees * Math.PI) / 180
      const prong = new THREE.Mesh(prongGeometry, gold)
      prong.position.set(Math.cos(angle) * 0.6, 1.38, Math.sin(angle) * 0.6)
      ring.add(prong)
    })

    ring.position.y = -0.16
    model.add(ring)
    scene.add(model)
    modelRef.current = model

    let visible = true
    const draw = () => {
      if (visible) renderer.render(scene, camera)
    }
    model.userData.invalidate = draw

    const resize = () => {
      const width = wrap.clientWidth
      const height = wrap.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      draw()
    }
    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(wrap)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) draw()
      },
      { rootMargin: '120px' }
    )
    intersectionObserver.observe(wrap)
    draw()

    return () => {
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      modelRef.current = null
      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
      environment.dispose()
      pmrem.dispose()
      renderer.dispose()
    }
  }, [failed, modelRef])

  return (
    <div
      className="hero-stage"
      ref={wrapRef}
      role="img"
      aria-label="Rotatable 3D view of the Céleste Halo diamond ring in recycled gold"
    >
      {failed ? (
        <img
          className="hero-stage-fallback"
          src={fallbackImage}
          alt="Céleste Halo diamond ring on a dark jewellery box"
          draggable="false"
        />
      ) : (
        <canvas className="hero-canvas" ref={canvasRef} />
      )}
    </div>
  )
}
