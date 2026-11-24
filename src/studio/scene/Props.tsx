import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js'
import { prop as propDef, type PropDef } from '../props/catalog'

/* ------------------------------------------------------------------ Modèles Poly Haven */

const gltfCache = new Map<string, Promise<GLTF>>()
function loadGltf(url: string) {
  let pending = gltfCache.get(url)
  if (!pending) {
    const loader = new GLTFLoader()
    // Décodage par <img> plutôt que createImageBitmap : plus fiable quand le GPU est très sollicité
    // (deux vues 3D simultanées), et identique au chemin utilisé par three.js sur Safari.
    loader.register((parser) => {
      const textureLoader = new THREE.TextureLoader(parser.options.manager)
      textureLoader.setCrossOrigin(parser.options.crossOrigin)
      ;(parser as unknown as { textureLoader: THREE.TextureLoader }).textureLoader = textureLoader
      return { name: 'focus-texture-loader' }
    })
    pending = loader.loadAsync(url)
    gltfCache.set(url, pending)
    pending.catch(() => gltfCache.delete(url))
  }
  return pending
}

/** Modèle Poly Haven : chargé une fois, cloné pour chaque vue (pas de Suspense). */
function PolyHavenModel({ def }: { def: PropDef }) {
  const [scene, setScene] = useState<THREE.Object3D | null>(null)
  useEffect(() => {
    let alive = true
    loadGltf(def.file!).then((gltf) => {
      if (!alive) return
      const copy = gltf.scene.clone(true)
      copy.traverse((node) => {
        const mesh = node as THREE.Mesh
        if (!mesh.isMesh) return
        mesh.castShadow = true
        mesh.receiveShadow = true
      })
      setScene(copy)
    }).catch((error: unknown) => console.warn(`Modèle introuvable : ${def.file}`, error))
    return () => { alive = false }
  }, [def.file])
  return scene ? <primitive object={scene} position={[0, def.baseY, 0]} /> : null
}

/* ------------------------------------------------------------------ Produits modélisés */

function lathe(points: [number, number][], segments = 64) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments)
}

function Glass({ color = '#ffffff', thickness = 0.01 }: { color?: string; thickness?: number }) {
  return <meshPhysicalMaterial color={color} transmission={1} thickness={thickness} roughness={0.03} ior={1.5} metalness={0} clearcoat={1} clearcoatRoughness={0.02} envMapIntensity={1} />
}

function labelTexture(text: string, background: string, ink: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const context = canvas.getContext('2d')!
  context.fillStyle = background
  context.fillRect(0, 0, 512, 256)
  context.fillStyle = ink
  context.font = '700 64px "Inter Tight", system-ui, sans-serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(text, 256, 118)
  context.font = '500 22px "Inter Tight", system-ui, sans-serif'
  context.fillText('FOCUS ACADEMY · 330 ML', 256, 178)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function Perfume() {
  const body = useMemo(() => new THREE.BoxGeometry(0.072, 0.09, 0.046, 4, 4, 4), [])
  const liquid = useMemo(() => new THREE.BoxGeometry(0.06, 0.066, 0.034), [])
  return <group>
    <mesh geometry={body} position={[0, 0.045, 0]} castShadow receiveShadow><Glass thickness={0.02} /></mesh>
    <mesh geometry={liquid} position={[0, 0.039, 0]}><meshPhysicalMaterial color="#e9b24c" transmission={0.85} thickness={0.03} roughness={0.05} ior={1.36} /></mesh>
    <mesh position={[0, 0.097, 0]} castShadow><cylinderGeometry args={[0.009, 0.009, 0.014, 24]} /><meshStandardMaterial color="#c9a35a" metalness={1} roughness={0.2} /></mesh>
    <mesh position={[0, 0.118, 0]} castShadow><boxGeometry args={[0.034, 0.03, 0.034]} /><meshStandardMaterial color="#111" metalness={0.3} roughness={0.15} /></mesh>
  </group>
}

function SodaCan() {
  const label = useMemo(() => labelTexture('FIZZ', '#c8102e', '#ffffff'), [])
  const shell = useMemo(() => lathe([[0.001, 0], [0.026, 0], [0.0325, 0.008], [0.0328, 0.112], [0.027, 0.12], [0.027, 0.122], [0.001, 0.122]]), [])
  return <group>
    <mesh geometry={shell} castShadow receiveShadow><meshStandardMaterial color="#d6d8da" metalness={1} roughness={0.25} /></mesh>
    <mesh position={[0, 0.06, 0]} castShadow><cylinderGeometry args={[0.0331, 0.0331, 0.098, 64, 1, true]} /><meshStandardMaterial map={label} metalness={0.55} roughness={0.32} /></mesh>
  </group>
}

function CosmeticJar() {
  return <group>
    <mesh position={[0, 0.022, 0]} castShadow receiveShadow><cylinderGeometry args={[0.042, 0.04, 0.044, 64]} /><meshPhysicalMaterial color="#f4ece4" roughness={0.15} clearcoat={1} /></mesh>
    <mesh position={[0, 0.054, 0]} castShadow><cylinderGeometry args={[0.043, 0.043, 0.022, 64]} /><meshStandardMaterial color="#c9a35a" metalness={1} roughness={0.25} /></mesh>
  </group>
}

function Lipstick() {
  return <group>
    <mesh position={[0, 0.025, 0]} castShadow receiveShadow><cylinderGeometry args={[0.011, 0.011, 0.05, 48]} /><meshStandardMaterial color="#1a1a1a" metalness={0.4} roughness={0.2} /></mesh>
    <mesh position={[0, 0.06, 0]} castShadow><cylinderGeometry args={[0.0095, 0.0095, 0.02, 48]} /><meshStandardMaterial color="#c9a35a" metalness={1} roughness={0.2} /></mesh>
    <mesh position={[0, 0.078, 0]} rotation={[0.5, 0, 0]} castShadow><cylinderGeometry args={[0.0065, 0.008, 0.018, 32]} /><meshStandardMaterial color="#b3122e" roughness={0.35} /></mesh>
  </group>
}

function Smartphone() {
  return <group rotation={[-0.25, 0, 0]} position={[0, 0, 0.02]}>
    <mesh position={[0, 0.08, 0]} castShadow receiveShadow><boxGeometry args={[0.075, 0.158, 0.008]} /><meshStandardMaterial color="#2c2f33" metalness={0.8} roughness={0.25} /></mesh>
    <mesh position={[0, 0.08, 0.0042]}><planeGeometry args={[0.07, 0.152]} /><meshPhysicalMaterial color="#0a0c10" roughness={0.05} clearcoat={1} metalness={0} emissive="#1b3a6b" emissiveIntensity={0.15} /></mesh>
    <mesh position={[0.018, 0.14, -0.0055]} castShadow><boxGeometry args={[0.03, 0.03, 0.004]} /><meshStandardMaterial color="#1a1c1f" metalness={0.6} roughness={0.3} /></mesh>
    <mesh position={[0, 0.015, -0.03]} rotation={[0.6, 0, 0]} castShadow><boxGeometry args={[0.05, 0.004, 0.07]} /><meshStandardMaterial color="#d8d8d8" metalness={0.9} roughness={0.3} /></mesh>
  </group>
}

function Headphones() {
  const band = useMemo(() => new THREE.TorusGeometry(0.085, 0.009, 16, 64, Math.PI), [])
  const finish = <meshStandardMaterial color="#e8e4dc" roughness={0.45} />
  return <group position={[0, 0.02, 0]}>
    <mesh geometry={band} position={[0, 0.105, 0]} castShadow>{finish}</mesh>
    {[-1, 1].map((side) => <group key={side} position={[side * 0.085, 0.07, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow><cylinderGeometry args={[0.042, 0.042, 0.03, 48]} />{finish}</mesh>
      <mesh position={[-side * 0.017, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.036, 0.036, 0.008, 48]} /><meshStandardMaterial color="#2a2a2a" roughness={0.9} /></mesh>
      <mesh position={[side * 0.016, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 0.002, 32]} /><meshStandardMaterial color="#c9a35a" metalness={1} roughness={0.25} /></mesh>
    </group>)}
  </group>
}

function Sneaker() {
  const upper = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-0.145, 0.02)
    shape.bezierCurveTo(-0.15, 0.08, -0.1, 0.11, -0.06, 0.11)
    shape.lineTo(0.0, 0.085)
    shape.bezierCurveTo(0.06, 0.07, 0.13, 0.06, 0.145, 0.03)
    shape.lineTo(0.145, 0.02)
    shape.lineTo(-0.145, 0.02)
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.09, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 6, curveSegments: 24 })
    geometry.translate(0, 0, -0.045)
    geometry.rotateY(Math.PI / 2)
    return geometry
  }, [])
  return <group>
    <mesh position={[0, 0.012, 0]} castShadow receiveShadow><boxGeometry args={[0.11, 0.024, 0.3]} /><meshStandardMaterial color="#f2f0ea" roughness={0.7} /></mesh>
    <mesh geometry={upper} castShadow receiveShadow><meshStandardMaterial color="#f4f4f2" roughness={0.55} /></mesh>
    <mesh position={[0.058, 0.055, 0.02]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.12, 0.03]} /><meshStandardMaterial color="#d4402b" roughness={0.5} side={THREE.DoubleSide} /></mesh>
  </group>
}

/* ------------------------------------------------------------------ Accessoires de studio */

function Stand({ height, selected }: { height: number; selected: boolean }) {
  return <>
    <mesh position={[0, height / 2, 0]} castShadow><cylinderGeometry args={[0.012, 0.016, height, 8]} /><meshStandardMaterial color={selected ? '#f5b544' : '#2a2c2e'} roughness={0.4} metalness={0.6} /></mesh>
    {[0, 1, 2].map((index) => {
      const angle = (index / 3) * Math.PI * 2
      return <mesh key={index} position={[Math.cos(angle) * 0.15, 0.1, Math.sin(angle) * 0.15]} rotation={[Math.sin(angle) * 1.05, 0, -Math.cos(angle) * 1.05]}>
        <cylinderGeometry args={[0.008, 0.008, 0.36, 6]} /><meshStandardMaterial color="#2a2c2e" roughness={0.4} metalness={0.6} />
      </mesh>
    })}
  </>
}

/** Panneau qui s'oriente vers le sujet (réflecteurs, V-flat). */
function FacingPanel({ target, children, y = 0, tilt = true }: { target: [number, number, number]; children: ReactNode; y?: number; tilt?: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useLayoutEffect(() => {
    const group = ref.current
    if (!group) return
    const world = group.getWorldPosition(new THREE.Vector3())
    group.lookAt(target[0], tilt ? target[1] : world.y, target[2])
  })
  return <group ref={ref} position={[0, y, 0]}>{children}</group>
}

function StudioItem({ def, selected, target }: { def: PropDef; selected: boolean; target: [number, number, number] }) {
  const edge = selected ? '#f5b544' : '#2a2c2e'
  switch (def.id) {
    case 'v-flat':
      return <FacingPanel target={target} tilt={false}>
        {[-1, 1].map((side) => <mesh key={side} position={[side * 0.27, 1, -0.12]} rotation={[0, -side * 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 2, 0.04]} /><meshStandardMaterial color={selected ? '#fff3d6' : '#f4f3ef'} roughness={0.9} />
        </mesh>)}
      </FacingPanel>
    case 'reflector-panel':
    case 'reflector-gold':
      return <>
        <Stand height={0.95} selected={selected} />
        <FacingPanel target={target} y={0.95}>
          <mesh castShadow receiveShadow><circleGeometry args={[0.5, 48]} /><meshStandardMaterial color={def.id === 'reflector-gold' ? '#e2b65c' : '#d8dadc'} roughness={0.2} metalness={0.85} side={THREE.DoubleSide} /></mesh>
          <mesh position={[0, 0, -0.004]}><ringGeometry args={[0.49, 0.515, 48]} /><meshStandardMaterial color={edge} side={THREE.DoubleSide} /></mesh>
        </FacingPanel>
      </>
    case 'apple-box':
      return <mesh position={[0, 0.1, 0]} castShadow receiveShadow><boxGeometry args={[0.5, 0.2, 0.3]} /><meshStandardMaterial color={selected ? '#d9a35a' : '#a27a4f'} roughness={0.7} /></mesh>
    case 'stool':
      return <>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow><cylinderGeometry args={[0.19, 0.19, 0.04, 32]} /><meshStandardMaterial color="#6d553d" roughness={0.6} /></mesh>
        <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.02, 0.06, 0.58, 12]} /><meshStandardMaterial color={edge} roughness={0.4} metalness={0.6} /></mesh>
      </>
    case 'plinth-cube':
      return <mesh position={[0, 0.45, 0]} castShadow receiveShadow><boxGeometry args={[0.4, 0.9, 0.4]} /><meshStandardMaterial color={selected ? '#fff6e0' : '#f2f1ee'} roughness={0.85} /></mesh>
    case 'plinth-round':
      return <mesh position={[0, 0.4, 0]} castShadow receiveShadow><cylinderGeometry args={[0.18, 0.18, 0.8, 64]} /><meshStandardMaterial color={selected ? '#3a3328' : '#151515'} roughness={0.35} /></mesh>
    case 'acrylic-block':
      return <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[0.2, 0.06, 0.2]} /><Glass thickness={0.06} /></mesh>
    case 'studio-table':
      return <>
        <mesh position={[0, 0.76, 0]} castShadow receiveShadow><boxGeometry args={[1.2, 0.04, 0.8]} /><meshStandardMaterial color="#d9d6cf" roughness={0.8} /></mesh>
        {[[-0.55, -0.35], [0.55, -0.35], [-0.55, 0.35], [0.55, 0.35]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.37, z]} castShadow><boxGeometry args={[0.04, 0.74, 0.04]} /><meshStandardMaterial color={edge} metalness={0.7} roughness={0.35} /></mesh>)}
      </>
    default:
      return null
  }
}

/** Rendu d'un objet du catalogue, sans transformation (posé à l'origine). */
export function PropBody({ kind, selected = false, target = [0, 1.5, 0] }: { kind: string; selected?: boolean; target?: [number, number, number] }) {
  const def = propDef(kind)
  if (def.source === 'polyhaven' && def.file) return <PolyHavenModel def={def} />
  switch (kind) {
    case 'perfume': return <Perfume />
    case 'soda-can': return <SodaCan />
    case 'cosmetic-jar': return <CosmeticJar />
    case 'lipstick': return <Lipstick />
    case 'smartphone': return <Smartphone />
    case 'headphones': return <Headphones />
    case 'sneaker': return <Sneaker />
    default: return <StudioItem def={def} selected={selected} target={target} />
  }
}
