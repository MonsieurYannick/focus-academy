// Extrait une pose (rotations des os à un instant donné) d'une animation Rocketbox FBX.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, basename } from 'node:path'
import * as THREE from 'three'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'

const [,, srcDir, outFile] = process.argv
const loader = new FBXLoader()
const poses = {}
for (const file of readdirSync(srcDir).filter((f) => f.endsWith('.fbx')).sort()) {
  const buffer = readFileSync(join(srcDir, file))
  const object = loader.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength), '')
  const clip = object.animations[0]
  const mixer = new THREE.AnimationMixer(object)
  mixer.clipAction(clip).play()
  mixer.setTime(Math.min(1, clip.duration * 0.25))
  const bones = {}
  let root = null
  object.traverse((node) => {
    if (!node.isBone && !node.name.startsWith('Bip01')) return
    bones[node.name] = node.quaternion.toArray().map((v) => Number(v.toFixed(5)))
    if (node.name === 'Bip01') root = node.position.toArray().map((v) => Number(v.toFixed(3)))
  })
  poses[basename(file, '.fbx')] = { root, bones }
  console.log(file, Object.keys(bones).length, 'os', 'durée', clip.duration.toFixed(1), 'racine', root)
}
writeFileSync(outFile, JSON.stringify(poses))
