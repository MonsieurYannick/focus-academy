import { forwardRef, Suspense, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import { useThree, type ThreeEvent } from '@react-three/fiber'
import { device } from '../../lib/gear'
import { kelvinToRgb, MODIFIERS, renderedLightColor, type Vec3 } from '../../lib/photometry'
import {
  bounceSources, cameraPosition, cameraTarget, lightCandela, lightKind, lightPosition, lightTarget, subjectPoint,
  type Light, type Prop, type Scene,
} from '../model'
import { Person } from './Person'
import { PropBody } from './Props'
import { SetArchitecture } from './SetArchitecture'
import { Reflections } from './Reflections'

export type Variant = 'plateau' | 'photo'

export interface RenderContext {
  variant: Variant
  /** Multiplicateurs d'exposition appliqués aux sources (rendu linéaire). */
  gainFlash: number
  gainContinuous: number
  /** Balance des blancs de l'appareil (K), en vue photo. */
  cameraKelvin: number
  shadowSize: number
  shadows: boolean
  /** Sources autorisées à projeter une ombre (les plus fortes en qualité Éco). */
  shadowIds?: string[]
  shadowBlurSamples?: number
  /** Reflets des sources sur les matériaux brillants. */
  reflections?: boolean
  selection: string
  onSelect: (id: string) => void
}

const color = (rgb: [number, number, number]) => new THREE.Color(rgb[0], rgb[1], rgb[2])

function lightColor(kelvin: number, context: RenderContext) {
  if (context.variant === 'photo') return color(renderedLightColor(kelvin, context.cameraKelvin))
  const rgb = kelvinToRgb(kelvin)
  const max = Math.max(...rgb)
  return color(rgb.map((v) => v / max) as [number, number, number])
}

const click = (id: string, context: RenderContext) => (event: ThreeEvent<MouseEvent>) => {
  if (context.variant !== 'plateau') return
  event.stopPropagation()
  context.onSelect(id)
}

/* ------------------------------------------------------------------ Sources */

function Shell({ radius, segments, depth, rotation = 0, scale = [1, 1, 1], material }: { radius: number; segments: number; depth: number; rotation?: number; scale?: Vec3; material: ReactNode }) {
  const geometry = useMemo(() => {
    const result = new THREE.CylinderGeometry(radius, 0.07, depth, segments, 1, true)
    result.rotateX(Math.PI / 2)
    result.rotateZ(rotation)
    result.translate(0, 0, -depth / 2)
    return result
  }, [radius, segments, depth, rotation])
  return <mesh geometry={geometry} scale={scale}>{material}</mesh>
}

function ModifierBody({ light, glow, selected }: { light: Light; glow: THREE.Color; selected: boolean }) {
  const shell = <meshStandardMaterial color="#121314" roughness={0.65} side={THREE.DoubleSide} />
  const silver = <meshStandardMaterial color="#c9cdd0" roughness={0.25} metalness={0.9} side={THREE.DoubleSide} />
  const emit = <meshBasicMaterial color={light.enabled ? glow : '#2c2c2c'} toneMapped={false} side={THREE.DoubleSide} />
  const size = light.size
  const head = (offset: number) => <mesh position={[0, 0, offset]}>
    <boxGeometry args={[0.14, 0.14, 0.26]} />
    <meshStandardMaterial color={selected ? '#f5b544' : '#25272a'} roughness={0.45} metalness={0.3} />
  </mesh>
  switch (light.modifier) {
    case 'softbox':
    case 'stripbox': {
      const height = light.modifier === 'stripbox' ? Math.max(1.1, size * 3.6) : size * 0.72
      return <>
        <Shell radius={Math.SQRT1_2} segments={4} depth={0.42} rotation={Math.PI / 4} scale={[size, height, 1]} material={shell} />
        <mesh position={[0, 0, 0.003]}><planeGeometry args={[size * 0.97, height * 0.97]} />{emit}</mesh>
        {head(-0.55)}
      </>
    }
    case 'octabox':
      return <>
        <Shell radius={size / 2 / Math.cos(Math.PI / 8)} segments={8} depth={0.5} rotation={Math.PI / 8} material={shell} />
        <mesh position={[0, 0, 0.003]} rotation={[0, 0, Math.PI / 8]}><circleGeometry args={[size / 2, 8]} />{emit}</mesh>
        {head(-0.62)}
      </>
    case 'umbrella':
      return <>
        <Shell radius={size / 2} segments={16} depth={0.32} material={<meshStandardMaterial color="#f2f2f0" roughness={0.9} transparent opacity={0.85} side={THREE.DoubleSide} />} />
        <mesh position={[0, 0, -0.02]}><circleGeometry args={[size * 0.45, 16]} />{emit}</mesh>
        <mesh position={[0, 0, -0.3]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.005, 0.005, 0.6, 6]} /><meshStandardMaterial color="#888" /></mesh>
        {head(-0.5)}
      </>
    case 'beauty-dish':
      return <>
        <Shell radius={size / 2} segments={40} depth={0.17} material={silver} />
        <mesh position={[0, 0, -0.1]}><circleGeometry args={[size * 0.44, 40]} />{emit}</mesh>
        <mesh position={[0, 0, 0.02]}><circleGeometry args={[size * 0.13, 24]} />{silver}</mesh>
        {head(-0.3)}
      </>
    case 'reflector':
      return <>
        <Shell radius={size / 2 + 0.02} segments={32} depth={0.2} material={silver} />
        <mesh position={[0, 0, -0.13]}><circleGeometry args={[size * 0.35, 24]} />{emit}</mesh>
        {head(-0.33)}
      </>
    case 'snoot':
      return <>
        <Shell radius={0.045} segments={24} depth={0.34} material={shell} />
        <mesh position={[0, 0, -0.01]}><circleGeometry args={[0.042, 20]} />{emit}</mesh>
        {head(-0.47)}
      </>
    case 'bare':
      return <>
        <mesh position={[0, 0, -0.05]}><boxGeometry args={[0.08, 0.05, 0.1]} /><meshStandardMaterial color={selected ? '#f5b544' : '#1d1e20'} roughness={0.4} /></mesh>
        <mesh position={[0, 0, 0.001]}><planeGeometry args={[0.07, 0.04]} />{emit}</mesh>
        <mesh position={[0, -0.08, -0.08]}><boxGeometry args={[0.07, 0.12, 0.04]} /><meshStandardMaterial color="#1d1e20" roughness={0.4} /></mesh>
      </>
    case 'fresnel':
      return <>
        <mesh position={[0, 0, -0.18]}><boxGeometry args={[0.3, 0.3, 0.34]} /><meshStandardMaterial color={selected ? '#f5b544' : '#1c1d1f'} roughness={0.5} metalness={0.4} /></mesh>
        <mesh position={[0, 0, 0.002]}><circleGeometry args={[0.11, 32]} />{emit}</mesh>
        {[-1, 1].map((side) => <mesh key={side} position={[side * 0.2, 0, 0.06]} rotation={[0, side * 0.6, 0]}><planeGeometry args={[0.12, 0.3]} />{shell}</mesh>)}
      </>
    case 'panel':
      return <>
        <mesh position={[0, 0, -0.025]}><boxGeometry args={[size, size * 0.7, 0.05]} /><meshStandardMaterial color={selected ? '#f5b544' : '#1d1e20'} roughness={0.5} /></mesh>
        <mesh position={[0, 0, 0.001]}><planeGeometry args={[size * 0.94, size * 0.64]} />{emit}</mesh>
      </>
    case 'window': {
      const width = size
      const height = size * 1.25
      const frame = <meshStandardMaterial color={selected ? '#f5b544' : '#f1efe9'} roughness={0.6} />
      return <>
        <mesh position={[0, 0, -0.05]}><planeGeometry args={[width, height]} /><meshBasicMaterial color={light.enabled ? glow.clone().lerp(new THREE.Color('#cfe2ff'), 0.3) : '#4a4f55'} toneMapped={false} /></mesh>
        {[[0, height / 2, width + 0.1, 0.08], [0, -height / 2, width + 0.1, 0.08], [-width / 2, 0, 0.08, height], [width / 2, 0, 0.08, height], [0, 0, 0.04, height], [0, height * 0.1, width, 0.04]].map(([x, y, w, h], index) => <mesh key={index} position={[x, y, -0.02]}><boxGeometry args={[w, h, 0.06]} />{frame}</mesh>)}
      </>
    }
  }
}

function Stand({ position, height, selected }: { position: Vec3; height: number; selected: boolean }) {
  const top = Math.max(0.15, height - 0.1)
  return <group position={[position[0], 0, position[2]]}>
    <mesh position={[0, top / 2, 0]}><cylinderGeometry args={[0.013, 0.018, top, 10]} /><meshStandardMaterial color={selected ? '#f5b544' : '#2a2c2e'} roughness={0.4} metalness={0.6} /></mesh>
    {[0, 1, 2].map((index) => {
      const angle = (index / 3) * Math.PI * 2
      return <mesh key={index} position={[Math.cos(angle) * 0.17, 0.12, Math.sin(angle) * 0.17]} rotation={[Math.sin(angle) * 1.05, 0, -Math.cos(angle) * 1.05]}>
        <cylinderGeometry args={[0.009, 0.009, 0.42, 6]} /><meshStandardMaterial color="#2a2c2e" roughness={0.4} metalness={0.6} />
      </mesh>
    })}
  </group>
}

export const LightUnit = forwardRef<THREE.Group, { scene: Scene; light: Light; context: RenderContext }>(function LightUnit({ scene, light, context }, ref) {
  const position = lightPosition(scene, light)
  const target = lightTarget(scene, light)
  const head = useRef<THREE.Group>(null)
  const targetObject = useMemo(() => new THREE.Object3D(), [])
  const spotRef = useRef<THREE.SpotLight>(null)
  const spec = MODIFIERS[light.modifier]
  const tint = lightColor(light.kelvin, context)
  const selected = context.selection === light.id && context.variant === 'plateau'
  const gain = lightKind(light) === 'flash' ? context.gainFlash : context.gainContinuous

  useLayoutEffect(() => {
    targetObject.position.set(...target)
    targetObject.updateMatrixWorld()
    head.current?.lookAt(target[0], target[1], target[2])
    if (spotRef.current) spotRef.current.target = targetObject
  })

  const on = light.enabled && gain > 0
  const isWindow = light.modifier === 'window'
  return <group>
    <group ref={ref} position={position} userData={{ id: light.id }} onClick={click(light.id, context)}>
      <group ref={head}>
        {(context.variant === 'plateau' || isWindow || light.modifier !== 'bare') && <ModifierBody light={light} glow={tint} selected={selected} />}
      </group>
      <spotLight
        ref={spotRef}
        color={tint}
        intensity={on ? lightCandela(light) * gain : 0}
        distance={0}
        decay={2}
        angle={THREE.MathUtils.degToRad(Math.min(spec.beamDeg / 2, 85))}
        penumbra={spec.penumbra}
        castShadow={context.shadows && on && (!context.shadowIds || context.shadowIds.includes(light.id))}
        shadow-mapSize={[context.shadowSize, context.shadowSize]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-radius={spec.diffuse ? 3 + light.size * 9 : 1.5}
        shadow-blurSamples={context.shadowBlurSamples ?? 20}
        shadow-camera-near={0.05}
        shadow-camera-far={14}
      />
    </group>
    {context.variant === 'plateau' && !isWindow && <group onClick={click(light.id, context)}><Stand position={position} height={position[1]} selected={selected} /></group>}
    <primitive object={targetObject} />
  </group>
})

/* ------------------------------------------------------------------ Appareil photo */

export const CameraBody = forwardRef<THREE.Group, { scene: Scene; context: RenderContext }>(function CameraBody({ scene, context }, ref) {
  const head = useRef<THREE.Group>(null)
  const position = cameraPosition(scene)
  const target = cameraTarget(scene)
  const selected = context.selection === 'camera'
  useLayoutEffect(() => { head.current?.lookAt(target[0], target[1], target[2]) })
  const metal = <meshStandardMaterial color={selected ? '#f5b544' : '#1d1f21'} roughness={0.4} metalness={0.4} />
  return <group>
    <group ref={ref} position={position} onClick={click('camera', context)}>
      <group ref={head}>
        <mesh position={[0, 0, -0.04]}><boxGeometry args={[0.15, 0.11, 0.08]} />{metal}</mesh>
        <mesh position={[0.065, -0.005, -0.015]}><boxGeometry args={[0.04, 0.1, 0.06]} />{metal}</mesh>
        <mesh position={[0, 0, 0.065]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.036, 0.04, 0.13, 24]} /><meshStandardMaterial color="#0e0e0f" roughness={0.3} metalness={0.5} /></mesh>
      </group>
    </group>
    <group position={[position[0], 0, position[2]]} onClick={click('camera', context)}>
      {[0, 1, 2].map((index) => {
        const angle = (index / 3) * Math.PI * 2 + 0.5
        const spread = 0.32
        const top = Math.max(0.2, position[1] - 0.08)
        return <group key={index} rotation={[0, -angle, 0]}>
          <mesh position={[spread / 2, top / 2, 0]} rotation={[0, 0, Math.atan2(spread, top)]}><cylinderGeometry args={[0.008, 0.011, Math.hypot(spread, top), 6]} /><meshStandardMaterial color="#2a2c2e" roughness={0.4} metalness={0.6} /></mesh>
        </group>
      })}
    </group>
  </group>
})

/* ------------------------------------------------------------------ Sujet et objets */

/** Silhouette provisoire pendant le chargement d'un personnage. */
function LoadingFigure() {
  return <mesh position={[0, 0.9, 0]}><capsuleGeometry args={[0.2, 1.2, 8, 16]} /><meshStandardMaterial color="#666" transparent opacity={0.35} /></mesh>
}

export const PropItem = forwardRef<THREE.Group, { scene: Scene; item: Prop; context: RenderContext }>(function PropItem({ scene, item, context }, ref) {
  const selected = context.selection === item.id && context.variant === 'plateau'
  return <group ref={ref} position={[item.x, item.y, item.z]} rotation={[0, (item.rotation * Math.PI) / 180, 0]} scale={item.scale} onClick={click(item.id, context)}>
    <Suspense fallback={null}><PropBody kind={item.kind} selected={selected} target={subjectPoint(scene)} /></Suspense>
  </group>
})

/** Lumière renvoyée par les réflecteurs et V-flats vers le sujet. */
function BounceLights({ scene, context }: { scene: Scene; context: RenderContext }) {
  const point = subjectPoint(scene)
  const target = useMemo(() => new THREE.Object3D(), [])
  useLayoutEffect(() => { target.position.set(...point); target.updateMatrixWorld() })
  return <>
    <primitive object={target} />
    {bounceSources(scene).map((source) => {
      const offset = new THREE.Vector3(point[0] - source.position[0], point[1] - source.position[1], point[2] - source.position[2]).normalize().multiplyScalar(0.06)
      const gain = context.gainFlash * source.flashShare + context.gainContinuous * (1 - source.flashShare)
      return <spotLight key={source.id} target={target} position={[source.position[0] + offset.x, source.position[1] + offset.y, source.position[2] + offset.z]}
        color={lightColor(source.kelvin, context)} intensity={source.intensity * gain} distance={0} decay={2} angle={1.2} penumbra={1} />
    })}
  </>
}

export interface StudioSetProps {
  scene: Scene
  context: RenderContext
  ambient: { intensity: number }
  refs?: {
    subject?: React.Ref<THREE.Group>
    camera?: React.Ref<THREE.Group>
    light?: (id: string) => React.Ref<THREE.Group>
    prop?: (id: string) => React.Ref<THREE.Group>
  }
}

/** Les sources les plus puissantes, qui gardent leur ombre en qualité réduite. */
export function strongestLights(scene: Scene, count: number) {
  return [...scene.lights].filter((light) => light.enabled).sort((a, b) => lightCandela(b) - lightCandela(a)).slice(0, count).map((light) => light.id)
}

/**
 * En rendu à la demande, certaines modifications (pose, visée des sources, modèles chargés)
 * touchent directement les objets 3D : on redemande une image juste après, puis une seconde fois
 * pour les chargements différés.
 */
function RenderOnChange({ scene, context }: { scene: Scene; context: RenderContext }) {
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => {
    invalidate()
    const timers = [120, 600, 1500].map((delay) => window.setTimeout(() => invalidate(), delay))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [scene, context.selection, context.shadowSize, context.gainFlash, context.gainContinuous, invalidate])
  return null
}

export function StudioSet({ scene, context, ambient, refs }: StudioSetProps) {
  const ambientTint = lightColor(5500, context)
  const { subject } = scene
  return <>
    <hemisphereLight color={ambientTint} groundColor={ambientTint.clone().multiplyScalar(0.5)} intensity={ambient.intensity} />
    <RenderOnChange scene={scene} context={context} />
    <SetArchitecture scene={scene} plateau={context.variant === 'plateau'} />
    <group ref={refs?.subject} position={[subject.x, subject.kind === 'product' ? subject.elevation : 0, subject.z]} rotation={[0, (subject.facing * Math.PI) / 180, 0]} onClick={click('subject', context)}>
      {subject.kind === 'person'
        ? <Suspense fallback={<LoadingFigure />}><Person key={subject.person} id={subject.person} pose={subject.pose} /></Suspense>
        : <group scale={subject.productScale}><Suspense fallback={null}><PropBody kind={subject.product} target={subjectPoint(scene)} /></Suspense></group>}
    </group>
    {scene.lights.map((light) => <LightUnit key={light.id} ref={refs?.light?.(light.id)} scene={scene} light={light} context={context} />)}
    {scene.props.map((item) => <PropItem key={item.id} ref={refs?.prop?.(item.id)} scene={scene} item={item} context={context} />)}
    <BounceLights scene={scene} context={context} />
    {context.reflections !== false && <Reflections scene={scene} context={context} />}
    {context.variant === 'plateau' && <CameraBody ref={refs?.camera} scene={scene} context={context} />}
  </>
}

export { device }
