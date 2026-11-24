import { useMemo } from 'react'
import * as THREE from 'three'
import { BACKDROP_Z, type Scene } from '../model'

/** Texture procédurale (parquet, carrelage, lattes) générée une fois par contexte. */
function useCanvasTexture(draw: (context: CanvasRenderingContext2D, size: number) => void, repeat: [number, number], key: string) {
  return useMemo(() => {
    const size = 512
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    draw(canvas.getContext('2d')!, size)
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(...repeat)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return texture
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}

function useWood(key: string, base: [number, number, number]) {
  return useCanvasTexture((context, size) => {
    const planks = 6
    for (let index = 0; index < planks; index++) {
      const shade = 0.85 + Math.sin(index * 12.9898) * 0.08
      context.fillStyle = `rgb(${base.map((v) => Math.round(v * shade)).join(',')})`
      context.fillRect(0, (index * size) / planks, size, size / planks)
      for (let grain = 0; grain < 40; grain++) {
        context.strokeStyle = `rgba(0,0,0,${0.04 + Math.random() * 0.05})`
        context.beginPath()
        const y = (index * size) / planks + Math.random() * (size / planks)
        context.moveTo(0, y)
        context.bezierCurveTo(size * 0.3, y + 3, size * 0.6, y - 3, size, y + Math.random() * 4 - 2)
        context.stroke()
      }
      context.fillStyle = 'rgba(0,0,0,0.35)'
      context.fillRect(0, (index * size) / planks, size, 2)
      context.fillRect(((index * 137) % size), (index * size) / planks, 2, size / planks)
    }
  }, [3, 3], key)
}

function useTiles(key: string) {
  return useCanvasTexture((context, size) => {
    context.fillStyle = '#d9d6d0'
    context.fillRect(0, 0, size, size)
    const rows = 8
    const columns = 4
    for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
      const offset = row % 2 ? size / columns / 2 : 0
      context.fillStyle = `hsl(40 12% ${92 + Math.sin(row * 7 + column * 3) * 2}%)`
      context.fillRect(column * (size / columns) + offset + 3, row * (size / rows) + 3, size / columns - 6, size / rows - 6)
    }
  }, [6, 3], key)
}

function Floor({ map, color = '#3a3b3c', roughness = 0.9 }: { map?: THREE.Texture; color?: string; roughness?: number }) {
  return <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[16, 16]} />
    <meshStandardMaterial color={map ? '#ffffff' : color} map={map ?? null} roughness={roughness} />
  </mesh>
}

function Wall({ position, rotation = 0, width, height = 3.2, color, map }: { position: [number, number, number]; rotation?: number; width: number; height?: number; color: string; map?: THREE.Texture }) {
  return <mesh position={[position[0], position[1] + height / 2, position[2]]} rotation={[0, rotation, 0]} receiveShadow castShadow>
    <boxGeometry args={[width, height, 0.08]} />
    <meshStandardMaterial color={map ? '#ffffff' : color} map={map ?? null} roughness={0.92} />
  </mesh>
}

function Cyclorama({ backdrop }: { backdrop: string }) {
  const geometry = useMemo(() => {
    const profile: [number, number][] = [[-0.6, 0.003], [-2.7, 0.003], [-3.2, 0.03], [-3.52, 0.15], [-3.74, 0.38], [-3.86, 0.68], [-3.9, 1], [-3.9, 4.5]]
    const width = 9
    const positions: number[] = []
    const indices: number[] = []
    for (const [z, y] of profile) positions.push(-width / 2, y, z, width / 2, y, z)
    for (let row = 0; row < profile.length - 1; row++) {
      const a = row * 2
      indices.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
    }
    const result = new THREE.BufferGeometry()
    result.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    result.setIndex(indices)
    result.computeVertexNormals()
    return result
  }, [])
  return <mesh geometry={geometry} receiveShadow><meshStandardMaterial color={backdrop} roughness={0.96} side={THREE.DoubleSide} /></mesh>
}

/** Papier de fond courbé posé sur la table de packshot, derrière le produit. */
function TableSweep({ scene }: { scene: Scene }) {
  const geometry = useMemo(() => {
    const profile: [number, number][] = [[0.38, 0], [-0.1, 0], [-0.26, 0.03], [-0.36, 0.11], [-0.41, 0.24], [-0.42, 0.4], [-0.42, 0.95]]
    const positions: number[] = []
    const indices: number[] = []
    for (const [z, y] of profile) positions.push(-0.6, y, z, 0.6, y, z)
    for (let row = 0; row < profile.length - 1; row++) {
      const a = row * 2
      indices.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
    }
    const result = new THREE.BufferGeometry()
    result.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    result.setIndex(indices)
    result.computeVertexNormals()
    return result
  }, [])
  return <mesh geometry={geometry} position={[scene.subject.x, scene.subject.elevation + 0.002, scene.subject.z]} receiveShadow>
    <meshStandardMaterial color={scene.backdrop} roughness={0.95} side={THREE.DoubleSide} />
  </mesh>
}

function DarkStudio() {
  return <>
    <Floor color="#2f3032" />
    <Wall position={[0, 0, BACKDROP_Z - 0.4]} width={16} height={5} color="#202224" />
    <Wall position={[-7, 0, 0]} rotation={Math.PI / 2} width={16} height={5} color="#202224" />
    <Wall position={[7, 0, 0]} rotation={Math.PI / 2} width={16} height={5} color="#202224" />
  </>
}

export function SetArchitecture({ scene, plateau }: { scene: Scene; plateau: boolean }) {
  const oak = useWood('oak', [168, 124, 84])
  const walnut = useWood('walnut', [92, 64, 44])
  const tiles = useTiles('tiles')
  switch (scene.set) {
    case 'cyclo':
      return <>
        <DarkStudio />
        <Cyclorama backdrop={scene.backdrop} />
        {plateau && <gridHelper args={[16, 32, '#55595c', '#45484a']} position={[0, 0.004, 0]} />}
      </>
    case 'packshot':
      return <>
        <DarkStudio />
        <TableSweep scene={scene} />
      </>
    case 'living':
      return <>
        <Floor map={oak} roughness={0.55} />
        <Wall position={[0, 0, BACKDROP_Z]} width={7} color={scene.backdrop} />
        <Wall position={[-2.6, 0, -0.5]} rotation={Math.PI / 2} width={7} color="#ece8e1" />
        <Wall position={[3.2, 0, -0.5]} rotation={Math.PI / 2} width={7} color={scene.backdrop} />
        <mesh position={[0, 0.06, BACKDROP_Z + 0.05]}><boxGeometry args={[7, 0.12, 0.02]} /><meshStandardMaterial color="#f4f1ea" /></mesh>
        <mesh position={[0.2, 0.006, -1.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[2.6, 1.8]} /><meshStandardMaterial color="#b9a58a" roughness={1} /></mesh>
      </>
    case 'kitchen':
      return <>
        <Floor map={walnut} roughness={0.6} />
        <Wall position={[0, 0, BACKDROP_Z]} width={7} map={tiles} color="#e9e5dd" />
        <Wall position={[2.6, 0, -0.8]} rotation={Math.PI / 2} width={7} color={scene.backdrop} />
        <Wall position={[-3.2, 0, -0.8]} rotation={Math.PI / 2} width={7} color={scene.backdrop} />
        <group position={[-0.4, 0, BACKDROP_Z + 0.35]}>
          <mesh position={[0, 0.45, 0]} castShadow receiveShadow><boxGeometry args={[3.2, 0.9, 0.62]} /><meshStandardMaterial color="#3d4a45" roughness={0.6} /></mesh>
          <mesh position={[0, 0.92, 0.02]} castShadow receiveShadow><boxGeometry args={[3.24, 0.04, 0.66]} /><meshStandardMaterial color="#e8e4dc" roughness={0.3} /></mesh>
          {[-1.2, -0.4, 0.4, 1.2].map((x) => <mesh key={x} position={[x, 0.75, 0.315]}><boxGeometry args={[0.18, 0.02, 0.02]} /><meshStandardMaterial color="#c9a35a" metalness={1} roughness={0.3} /></mesh>)}
          <mesh position={[0, 1.6, -0.12]} castShadow receiveShadow><boxGeometry args={[2.4, 0.03, 0.28]} /><meshStandardMaterial color="#8a6a4a" roughness={0.6} /></mesh>
        </group>
      </>
    case 'interview':
      return <>
        <Floor map={walnut} roughness={0.7} />
        <Wall position={[0, 0, BACKDROP_Z]} width={8} color={scene.backdrop} />
        {Array.from({ length: 14 }, (_, index) => <mesh key={index} position={[-3.25 + index * 0.5, 1.6, BACKDROP_Z + 0.07]} castShadow receiveShadow>
          <boxGeometry args={[0.08, 3.2, 0.06]} /><meshStandardMaterial color="#1b2329" roughness={0.7} />
        </mesh>)}
        <Wall position={[-4, 0, -0.5]} rotation={Math.PI / 2} width={8} color="#1d2226" />
        <Wall position={[4, 0, -0.5]} rotation={Math.PI / 2} width={8} color="#1d2226" />
        <mesh position={[0, 0.006, -0.3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[1.5, 48]} /><meshStandardMaterial color="#5a3b2e" roughness={1} /></mesh>
      </>
  }
}
