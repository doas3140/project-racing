import * as THREE from 'three'
import * as style from '../design/art-style/cartoon-kart/api.ts'

type Spot = [number, number, number]

/** The same little blocks and discs for everyone. One draw each. */
export function shapes() {
  const white = style.paint('#ffffff')
  const box = style.block([1, 1, 1], [0, 0, 0], white, 0.26).geometry
  const round = style.disc(1, 1, [0, 0, 0], white).geometry.rotateZ(Math.PI / 2)

  function batch() {
    const blocks: THREE.Object3D[] = [], discs: THREE.Object3D[] = []
    function part(color: string, size: Spot, at: Spot, parts = blocks) {
      const piece = new THREE.Object3D()
      piece.position.set(...at); piece.scale.set(...size)
      piece.name = color
      parts.push(piece)
      return piece
    }
    const disc = (color: string, radius: number, width: number, at: Spot) => part(color, [width, radius, radius], at, discs)
    function build(pose: THREE.Group) {
      function copies(geometry: THREE.BufferGeometry, parts: THREE.Object3D[]) {
        const mesh = new THREE.InstancedMesh(geometry, white, parts.length)
        parts.forEach((piece, i) => mesh.setColorAt(i, new THREE.Color(piece.name)))
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
        // The crew can run a few meters either way from the box.
        mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10)
        return mesh
      }
      const boxes = copies(box, blocks), wheels = copies(round, discs)
      const root = style.group(boxes, wheels)
      function move(mesh: THREE.InstancedMesh, parts: THREE.Object3D[]) {
        for (let i = 0; i < parts.length; i++) mesh.setMatrixAt(i, parts[i].matrixWorld)
        mesh.instanceMatrix.needsUpdate = true
      }
      function update() {
        pose.updateMatrixWorld()
        move(boxes, blocks); move(wheels, discs)
      }
      return { root, update }
    }

    function person(color: string) {
      const { navy, cream, white, black } = style.COLORS
      const head = style.group(
        part(color, [0.83, 0.74, 0.78], [0, 0, 0]),
        part(white, [0.16, 0.75, 0.79], [0, 0, 0]),
        part(navy, [0.79, 0.4, 0.25], [0, -0.02, 0.3]),
      )
      head.position.y = 1.15
      const body = style.group(head, part(color, [0.59, 0.64, 0.49], [0, 0.59, 0]), part(cream, [0.61, 0.11, 0.51], [0, 0.51, 0]))
      const arms: THREE.Group[] = [], feet: THREE.Object3D[] = []
      for (const s of [-1, 1]) {
        head.add(disc(cream, 0.14, 0.09, [s * 0.41, 0, 0]), part(white, [0.14, 0.22, 0.06], [s * 0.16, 0, 0.42]),
          part(black, [0.07, 0.14, 0.04], [s * 0.14, -0.02, 0.45]))
        const arm = style.group(part(navy, [0.21, 0.42, 0.22], [0, -0.16, 0]), part(cream, [0.28, 0.26, 0.29], [0, -0.4, 0]))
        arm.position.set(s * 0.34, 0.75, 0)
        arms.push(arm)
        feet.push(part(navy, [0.29, 0.34, 0.45], [s * 0.17, 0.18, 0.06]))
      }
      body.add(...arms, ...feet)
      return { body, head, arms, feet }
    }
    return { block: part, disc, build, person }
  }
  return batch
}
export type Batch = ReturnType<ReturnType<typeof shapes>>
