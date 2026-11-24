import { useLayoutEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useLoader } from '@react-three/fiber'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js'
import posesData from '../people/poses.json'
import { person as personInfo, poseInfo } from '../people/catalog'

type PoseData = Record<string, { root: [number, number, number] | null; bones: Record<string, [number, number, number, number]> }>
const POSES = posesData as unknown as PoseData

/** Les FBX Rocketbox référencent des textures TGA : on les redirige vers nos JPG/PNG optimisés. */
function textureRedirect(folder: string) {
  return (url: string) => {
    if (!/\.tga$/i.test(url)) return url
    const name = url.split(/[\\/]/).pop()!.replace(/\.tga$/i, '')
    if (/specular/i.test(name)) return '/assets/people/neutral_specular.jpg'
    if (/opacity/i.test(name)) return `/assets/people/${folder}/${name}.png`
    return `/assets/people/${folder}/${name}.jpg`
  }
}

/** Matériaux PBR à partir des matériaux Phong du FBX : peau, tissus et cheveux. */
function toStandard(source: THREE.Material): THREE.Material {
  const phong = source as THREE.MeshPhongMaterial
  const name = `${phong.name} ${phong.map?.name ?? ''} ${(phong.map?.image as HTMLImageElement | undefined)?.src ?? ''}`.toLowerCase()
  const isHair = name.includes('opacity')
  const isHead = name.includes('head')
  if (phong.map) phong.map.colorSpace = THREE.SRGBColorSpace
  const material = new THREE.MeshStandardMaterial({
    name: phong.name,
    map: phong.map ?? null,
    normalMap: phong.normalMap ?? null,
    color: phong.map ? '#ffffff' : phong.color,
    roughness: isHair ? 0.55 : isHead ? 0.48 : 0.82,
    metalness: 0,
    transparent: false,
    alphaTest: isHair ? 0.45 : 0,
    side: isHair ? THREE.DoubleSide : THREE.FrontSide,
  })
  if (material.normalMap) material.normalScale.set(0.8, -0.8)
  return material
}

function prepare(template: THREE.Group) {
  const root = cloneSkinned(template) as THREE.Group
  root.traverse((node) => {
    const mesh = node as THREE.SkinnedMesh
    if (!mesh.isMesh) return
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.frustumCulled = false
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(toStandard) : toStandard(mesh.material)
  })
  return root
}

function applyPose(root: THREE.Object3D, poseId: string) {
  const pose = POSES[poseId]
  if (!pose) return
  root.traverse((node) => {
    const quaternion = pose.bones[node.name]
    if (quaternion) node.quaternion.fromArray(quaternion)
    if (node.name === 'Bip01' && pose.root) node.position.set(0, pose.root[1], 0)
  })
  root.updateMatrixWorld(true)
}

/** Assise neutre (tabouret haut ou chaise) sous un personnage assis. */
function Seat({ seat }: { seat: 'chair' | 'table' }) {
  const height = seat === 'table' ? 0.46 : 0.46
  return <group position={[0, 0, -0.08]}>
    <mesh position={[0, height - 0.025, 0]} castShadow receiveShadow><boxGeometry args={[0.46, 0.05, 0.44]} /><meshStandardMaterial color="#2b2b2d" roughness={0.55} /></mesh>
    <mesh position={[0, height + 0.25, -0.21]} castShadow receiveShadow><boxGeometry args={[0.46, 0.5, 0.04]} /><meshStandardMaterial color="#2b2b2d" roughness={0.55} /></mesh>
    {[[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, (height - 0.05) / 2, z]} castShadow><cylinderGeometry args={[0.014, 0.014, height - 0.05, 8]} /><meshStandardMaterial color="#888" metalness={0.8} roughness={0.3} /></mesh>)}
  </group>
}

export function Person({ id, pose }: { id: string; pose: string }) {
  const template = useLoader(FBXLoader, `/assets/people/${id}/model.fbx`, (loader) => {
    const manager = new THREE.LoadingManager()
    manager.setURLModifier(textureRedirect(id))
    loader.manager = manager
  })
  const model = useMemo(() => prepare(template), [template])
  const info = personInfo(id)

  useLayoutEffect(() => { applyPose(model, pose) }, [model, pose])

  useLayoutEffect(() => () => {
    model.traverse((node) => {
      const mesh = node as THREE.Mesh
      if (!mesh.isMesh) return
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      materials.forEach((material) => material.dispose())
    })
  }, [model])

  // Les avatars Rocketbox sont en centimètres ; on les met à la taille annoncée du personnage.
  const scale = 0.01 * (info.height / (info.gender === 'f' ? 1.68 : 1.78))
  const seat = poseInfo(pose).seat
  return <group>
    <primitive object={model} scale={scale} />
    {seat !== 'none' && <Seat seat={seat} />}
  </group>
}

useLoader.preload(FBXLoader, '/assets/people/Female_Adult_05/model.fbx', (loader) => {
  const manager = new THREE.LoadingManager()
  manager.setURLModifier(textureRedirect('Female_Adult_05'))
  loader.manager = manager
})
