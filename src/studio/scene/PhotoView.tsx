import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { Bloom, DepthOfField, EffectComposer, HueSaturation, Noise, ToneMapping, Vignette } from '@react-three/postprocessing'
import { BlendFunction, ToneMappingMode } from 'postprocessing'
import { verticalFov } from '../../lib/photometry'
import { body as getBody } from '../../lib/gear'
import { cameraPosition, cameraTarget, exposureFactors, flashCoverage, focusDistance, frameAspect, frameHeightMm, sceneDepthOfField, type Scene } from '../model'
import { useStudio } from '../store'
import { StudioSet, type RenderContext } from './StudioSet'
import { watchContextLoss } from './WebGLGuard'
import { qualityContext } from './PlateauView'
import { QUALITY } from '../quality'

/** Calibrage : une exposition juste au posemètre donne une carnation bien exposée. */
export const RENDER_GAIN = 1.8

export interface PhotoHandle {
  canvas: HTMLCanvasElement | null
}

function CameraController({ scene }: { scene: Scene }) {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera
  const size = useThree((state) => state.size)
  useLayoutEffect(() => {
    const position = cameraPosition(scene)
    const target = cameraTarget(scene)
    camera.position.set(...position)
    camera.fov = verticalFov(scene.camera.focal, frameHeightMm(scene))
    camera.aspect = size.width / Math.max(1, size.height)
    camera.near = 0.05
    camera.far = 60
    camera.lookAt(target[0], target[1], target[2])
    camera.updateProjectionMatrix()
  })
  return null
}

function PhotoContents() {
  const scene = useStudio((state) => state.scene)
  const quality = useStudio((state) => state.quality)
  const factors = exposureFactors(scene)
  const context: RenderContext = { variant: 'photo', gainFlash: factors.flash * RENDER_GAIN, gainContinuous: factors.continuous * RENDER_GAIN, cameraKelvin: scene.settings.kelvin, ...qualityContext(scene, quality), selection: '', onSelect: () => undefined }
  const dof = sceneDepthOfField(scene)
  const camera = getBody(scene.camera.body)
  const noise = Math.min(1, Math.max(0, (Math.log2(scene.settings.iso / 100) / 7) * camera.noise))
  const bokeh = Math.min(7, Math.max(0.4, scene.camera.focal / scene.settings.aperture / 10))
  const spec = QUALITY[quality]
  return <>
    <CameraController scene={scene} />
    <StudioSet scene={scene} context={context} ambient={{ intensity: scene.ambient * 80 * factors.continuous * RENDER_GAIN }} />
    {spec.postEffects && <EffectComposer multisampling={spec.antialias ? 4 : 0}>
      {spec.depthOfField ? <DepthOfField focusDistance={focusDistance(scene)} focusRange={Math.min(30, Math.max(0.02, Number.isFinite(dof.total) ? dof.total : 30))} bokehScale={bokeh} /> : <></>}
      <Bloom intensity={0.25} luminanceThreshold={0.95} luminanceSmoothing={0.1} mipmapBlur />
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      <HueSaturation saturation={scene.settings.monochrome ? -1 : 0} />
      <Noise premultiply={false} blendFunction={BlendFunction.OVERLAY} opacity={noise * 0.45} />
      <Vignette offset={0.35} darkness={0.25} />
    </EffectComposer>}
  </>
}

/** Vue « à travers l'appareil » : exposition, balance des blancs, profondeur de champ et bruit réels. */
export function PhotoView({ onCanvas }: { onCanvas?: (canvas: HTMLCanvasElement | null) => void }) {
  const scene = useStudio((state) => state.scene)
  const quality = useStudio((state) => state.quality)
  const spec = QUALITY[quality]
  const host = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ width: 0, height: 0 })
  const aspect = frameAspect(scene)
  const coverage = scene.settings.mode === 'photo' && scene.lights.some((light) => light.enabled) ? flashCoverage(scene) : 1

  useEffect(() => () => onCanvas?.(null), [onCanvas])

  useEffect(() => {
    const element = host.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setBox({ width: entry.contentRect.width, height: entry.contentRect.height }))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  let width = box.width
  let height = width / aspect
  if (height > box.height) { height = box.height; width = height * aspect }

  return <div ref={host} className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black">
    {width > 0 && height > 0 && <div className="relative" style={{ width, height }}>
      <Canvas
        key={spec.postEffects ? 'post' : 'direct'}
        shadows="percentage"
        dpr={spec.dpr}
        frameloop={spec.onDemand ? 'demand' : 'always'}
        style={{ filter: !spec.postEffects && scene.settings.monochrome ? 'grayscale(1)' : undefined }}
        gl={{ antialias: false, preserveDrawingBuffer: true, toneMapping: spec.postEffects ? THREE.NoToneMapping : THREE.NeutralToneMapping }}
        camera={{ fov: 30, near: 0.05, far: 60 }}
        onCreated={(state) => { watchContextLoss(state.gl.domElement); onCanvas?.(state.gl.domElement); if (import.meta.env.DEV) (window as unknown as { __photoGl: THREE.WebGLRenderer }).__photoGl = state.gl }}
      >
        <color attach="background" args={['#000000']} />
        {!spec.onDemand && <PerformanceMonitor bounds={() => [22, 55]} flipflops={2} onDecline={() => useStudio.getState().degrade()} />}
        <Suspense fallback={null}><PhotoContents /></Suspense>
      </Canvas>
      {coverage < 1 && coverage > 0 && <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent via-black/90 to-black" style={{ height: `${(1 - coverage) * 100 + 8}%` }} />}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-1/3 w-px bg-white/10" /><div className="absolute inset-y-0 left-2/3 w-px bg-white/10" />
        <div className="absolute inset-x-0 top-1/3 h-px bg-white/10" /><div className="absolute inset-x-0 top-2/3 h-px bg-white/10" />
      </div>
    </div>}
  </div>
}
