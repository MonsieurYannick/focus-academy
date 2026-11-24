import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerformanceMonitor, TransformControls } from '@react-three/drei'
import { formatAperture } from '../../lib/photometry'
import { lightPosition, meter, worldToPolar, type Scene } from '../model'
import { useStudio } from '../store'
import { QUALITY, type Quality } from '../quality'
import { StudioSet, strongestLights, type RenderContext } from './StudioSet'
import { watchContextLoss } from './WebGLGuard'

/** Contexte de rendu commun aux deux vues pour un niveau de qualité donné. */
export function qualityContext(scene: Scene, quality: Quality) {
  const spec = QUALITY[quality]
  return {
    shadowSize: spec.shadowSize,
    shadows: true,
    shadowIds: spec.maxShadows === null ? undefined : strongestLights(scene, spec.maxShadows),
    shadowBlurSamples: spec.shadowBlurSamples,
    reflections: spec.reflections,
  }
}

type TagMap = Map<string, HTMLDivElement>

/** Projette chaque étiquette de source sur l'écran à chaque image (pas de racine React supplémentaire). */
function TagProjector({ tags }: { tags: React.RefObject<TagMap> }) {
  const scene = useStudio((state) => state.scene)
  const vector = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera, size }) => {
    for (const light of scene.lights) {
      const element = tags.current.get(light.id)
      if (!element) continue
      const position = lightPosition(scene, light)
      vector.set(position[0], position[1] + 0.45, position[2]).project(camera)
      const visible = vector.z < 1 && Math.abs(vector.x) < 1.1 && Math.abs(vector.y) < 1.1
      element.style.opacity = visible ? '1' : '0'
      element.style.transform = `translate(-50%, -100%) translate(${((vector.x + 1) / 2) * size.width}px, ${((1 - vector.y) / 2) * size.height}px)`
    }
  })
  return null
}

function LightTags({ scene, tags }: { scene: Scene; tags: React.RefObject<TagMap> }) {
  const reading = meter(scene)
  return <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {scene.lights.map((light) => {
      const value = reading.readings.find((item) => item.id === light.id)
      return <div key={light.id} ref={(element) => { if (element) tags.current.set(light.id, element); else tags.current.delete(light.id) }}
        className={`absolute left-0 top-0 whitespace-nowrap rounded-md border px-2 py-1 font-mono text-[11px] leading-tight shadow-lg transition-opacity ${light.enabled ? 'border-white/15 bg-black/75 text-white' : 'border-white/5 bg-black/50 text-white/40'}`}>
        <div className="font-sans font-semibold">{light.name}</div>
        <div className="text-amber-300">{light.enabled ? formatAperture(value?.aperture ?? 0) : 'éteinte'}{reading.keyId === light.id && light.enabled ? ' · clé' : ''}</div>
      </div>
    })}
  </div>
}

function Gizmo({ object }: { object: THREE.Object3D | null }) {
  const selection = useStudio((state) => state.selection)
  const gizmo = useStudio((state) => state.gizmo)
  const update = useStudio((state) => state.update)
  if (!object) return null
  const ground = selection === 'subject'
  const mode = selection === 'subject' ? gizmo : 'translate'
  const onChange = () => {
    const position: [number, number, number] = [object.position.x, object.position.y, object.position.z]
    update((scene) => {
      if (selection === 'subject') {
        if (mode === 'rotate') return { ...scene, subject: { ...scene.subject, facing: Math.round((object.rotation.y * 180) / Math.PI) } }
        return { ...scene, subject: { ...scene.subject, x: round(position[0]), z: round(position[2]) } }
      }
      if (selection === 'camera') {
        const polar = worldToPolar(scene, position)
        return { ...scene, camera: { ...scene.camera, ...polar, distance: Math.max(0.8, polar.distance) } }
      }
      if (selection.startsWith('prop-')) return { ...scene, props: scene.props.map((prop) => prop.id === selection ? { ...prop, x: round(position[0]), y: Math.max(0, round(position[1])), z: round(position[2]) } : prop) }
      const polar = worldToPolar(scene, position)
      return { ...scene, lights: scene.lights.map((light) => light.id === selection ? { ...light, ...polar, height: Math.min(4.2, polar.height) } : light) }
    }, { coalesce: `gizmo-${selection}` })
  }
  return <TransformControls object={object} mode={mode} size={0.8} showY={mode === 'rotate' || !ground} showX={mode === 'translate'} showZ={mode === 'translate'} onObjectChange={onChange} />
}

const round = (value: number) => Math.round(value * 100) / 100

function PlateauContents({ tags }: { tags: React.RefObject<TagMap> }) {
  const scene = useStudio((state) => state.scene)
  const selection = useStudio((state) => state.selection)
  const select = useStudio((state) => state.select)
  const quality = useStudio((state) => state.quality)
  const objects = useRef(new Map<string, THREE.Object3D>())
  const [selected, setSelected] = useState<THREE.Object3D | null>(null)
  const register = useCallback((id: string) => (object: THREE.Object3D | null) => {
    if (object) objects.current.set(id, object)
    else objects.current.delete(id)
  }, [])
  const refs = useMemo(() => ({ subject: register('subject'), camera: register('camera'), light: register, prop: register }), [register])

  useEffect(() => { setSelected(objects.current.get(selection) ?? null) }, [selection, scene.lights.length, scene.props.length])

  // Vue de travail : exposition automatique, flashs visibles comme des lampes pilotes.
  const unit = meter({ ...scene, settings: { ...scene.settings, mode: 'photo', iso: 100, aperture: 1, shutter: 1 / 125, ndStops: 0 } })
  const factors = { flash: 1, continuous: 1 }
  const gain = Math.min(0.1, Math.max(0.0005, 2.5 / Math.max(unit.exposure, 25)))
  const context: RenderContext = { variant: 'plateau', gainFlash: gain * factors.flash, gainContinuous: gain * factors.continuous, cameraKelvin: scene.settings.kelvin, ...qualityContext(scene, quality), selection, onSelect: select }
  return <>
    <StudioSet scene={scene} context={context} ambient={{ intensity: scene.ambient * 80 * gain + 1.3 }} refs={refs} />
    <TagProjector tags={tags} />
    <Gizmo object={selected} />
  </>
}

export function PlateauView() {
  const quality = useStudio((state) => state.quality)
  const select = useStudio((state) => state.select)
  const scene = useStudio((state) => state.scene)
  const tags = useRef<TagMap>(new Map())
  const spec = QUALITY[quality]
  return <div className="relative h-full w-full">
    <Canvas
      key={spec.antialias ? 'aa' : 'no-aa'}
      shadows="percentage"
      dpr={spec.dpr}
      frameloop={spec.onDemand ? 'demand' : 'always'}
      camera={{ position: [5.2, 4, 6.4], fov: 40, near: 0.1, far: 80 }}
      gl={{ antialias: spec.antialias, toneMapping: THREE.NeutralToneMapping }}
      onPointerMissed={(event) => { if (event.button === 0) select('') }}
      onCreated={(state) => { watchContextLoss(state.gl.domElement); if (import.meta.env.DEV) (window as unknown as { __plateau: THREE.Scene }).__plateau = state.scene }}
    >
      <color attach="background" args={['#141516']} />
      {!spec.onDemand && <PerformanceMonitor bounds={() => [22, 55]} flipflops={2} onDecline={() => useStudio.getState().degrade()} />}
      <Suspense fallback={null}><PlateauContents tags={tags} /></Suspense>
      <OrbitControls makeDefault target={[0, 1.1, -0.2]} minDistance={1.2} maxDistance={15} maxPolarAngle={Math.PI * 0.495} enableDamping={!spec.onDemand} dampingFactor={0.08} />
    </Canvas>
    <LightTags scene={scene} tags={tags} />
  </div>
}
