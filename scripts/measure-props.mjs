// Mesure la boîte englobante (m) de chaque modèle glTF de public/assets/props à partir des
// bornes min/max des accesseurs POSITION et des transformations des nœuds.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import * as THREE from 'three'

const root = 'public/assets/props'
const result = {}
for (const id of readdirSync(root).sort()) {
  const file = readdirSync(join(root, id)).find((name) => name.endsWith('.gltf'))
  if (!file) continue
  const gltf = JSON.parse(readFileSync(join(root, id, file), 'utf8'))
  const box = new THREE.Box3()
  const visit = (index, parent) => {
    const node = gltf.nodes[index]
    const local = new THREE.Matrix4()
    if (node.matrix) local.fromArray(node.matrix)
    else local.compose(new THREE.Vector3(...(node.translation ?? [0, 0, 0])), new THREE.Quaternion(...(node.rotation ?? [0, 0, 0, 1])), new THREE.Vector3(...(node.scale ?? [1, 1, 1])))
    const world = parent.clone().multiply(local)
    if (node.mesh !== undefined) {
      for (const primitive of gltf.meshes[node.mesh].primitives) {
        const accessor = gltf.accessors[primitive.attributes.POSITION]
        const [a, b] = [accessor.min, accessor.max]
        for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const z of [a[2], b[2]]) box.expandByPoint(new THREE.Vector3(x, y, z).applyMatrix4(world))
      }
    }
    for (const child of node.children ?? []) visit(child, world)
  }
  for (const index of gltf.scenes[gltf.scene ?? 0].nodes) visit(index, new THREE.Matrix4())
  const size = box.getSize(new THREE.Vector3())
  result[id] = { file, size: size.toArray().map((v) => Number(v.toFixed(3))), minY: Number(box.min.y.toFixed(3)) }
}
console.log(JSON.stringify(result, null, 1))
