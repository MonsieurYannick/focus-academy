import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { MODIFIERS, renderedLightColor, kelvinToRgb } from '../../lib/photometry'
import { lightCandela, lightKind, lightPosition, subjectPoint, type Scene } from '../model'
import type { RenderContext } from './StudioSet'

/**
 * Carte d'environnement construite à partir des vraies sources : chaque boîte à lumière devient un
 * panneau lumineux à sa place et à sa luminance réelle. Le verre et le métal reflètent ainsi les
 * softbox et stripbox, comme en studio. Elle n'est appliquée qu'aux matériaux brillants (métal,
 * verre, vernis) pour ne pas ajouter de lumière diffuse non mesurée.
 */
export function Reflections({ scene, context }: { scene: Scene; context: RenderContext }) {
  const gl = useThree((state) => state.gl)
  const root = useThree((state) => state.scene)
  const envRef = useRef<THREE.Texture | null>(null)
  const pmrem = useMemo(() => new THREE.PMREMGenerator(gl), [gl])
  const frame = useRef(0)

  const signature = JSON.stringify([scene.lights, scene.subject.x, scene.subject.z, scene.subject.elevation, scene.subject.kind, scene.subject.pose, scene.set, scene.backdrop, context.gainFlash, context.gainContinuous, context.cameraKelvin, context.variant])

  useEffect(() => {
    const envScene = new THREE.Scene()
    const backdrop = new THREE.Color(scene.backdrop).multiplyScalar(0.04)
    envScene.background = backdrop
    const center = new THREE.Vector3(...subjectPoint(scene))
    const disposables: (THREE.BufferGeometry | THREE.Material)[] = []
    for (const light of scene.lights) {
      if (!light.enabled) continue
      const spec = MODIFIERS[light.modifier]
      const width = Math.max(0.08, light.size)
      const height = light.modifier === 'stripbox' ? Math.max(1.1, light.size * 3.6) : light.modifier === 'window' ? light.size * 1.25 : light.modifier === 'softbox' ? light.size * 0.72 : width
      const area = Math.max(0.005, width * height * (spec.diffuse ? 1 : 0.6))
      const gain = lightKind(light) === 'flash' ? context.gainFlash : context.gainContinuous
      const luminance = (lightCandela(light) * gain) / area
      const rgb = context.variant === 'photo' ? renderedLightColor(light.kelvin, context.cameraKelvin) : kelvinToRgb(light.kelvin)
      const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false })
      material.color.setRGB(rgb[0] * luminance, rgb[1] * luminance, rgb[2] * luminance)
      const geometry = spec.diffuse && light.modifier !== 'octabox' ? new THREE.PlaneGeometry(width, height) : new THREE.CircleGeometry(width / 2, 32)
      disposables.push(material, geometry)
      const panel = new THREE.Mesh(geometry, material)
      panel.position.set(...lightPosition(scene, light)).sub(center)
      panel.lookAt(0, 0, 0)
      envScene.add(panel)
    }
    const target = pmrem.fromScene(envScene, 0, 0.05, 50)
    envRef.current?.dispose()
    envRef.current = target.texture
    disposables.forEach((item) => item.dispose())
    frame.current = 0
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature, pmrem])

  useEffect(() => () => { envRef.current?.dispose(); pmrem.dispose() }, [pmrem])

  // Applique la carte aux matériaux brillants, y compris aux modèles chargés après coup.
  useFrame(() => {
    if (frame.current++ % 30 !== 0 || !envRef.current) return
    root.traverse((node) => {
      const mesh = node as THREE.Mesh
      if (!mesh.isMesh || (mesh as THREE.SkinnedMesh).isSkinnedMesh) return
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      for (const material of materials) {
        const physical = material as THREE.MeshPhysicalMaterial
        if (!(physical.isMeshStandardMaterial)) continue
        const shiny = (physical.metalness ?? 0) >= 0.3 || (physical.transmission ?? 0) > 0 || (physical.clearcoat ?? 0) > 0.5
        if (!shiny || physical.envMap === envRef.current) continue
        physical.envMap = envRef.current
        physical.envMapIntensity = 1
        physical.needsUpdate = true
      }
    })
  })
  return null
}
