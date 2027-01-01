import * as THREE from 'three'

/** The colors of the game. */
export const COLORS = {
  red: '#e02a1c', blue: '#1765e0', cream: '#f7ead0', dark: '#23222b', rubber: '#1d1c22', metal: '#b9bac0', yellow: '#ffc31f',
  orange: '#ff8a1c', green: '#35a853', white: '#fbfaf6', navy: '#1f2740', wood: '#8a5630', black: '#0c0c10', pink: '#eba7ad',
}
const ready = new Map<string, THREE.MeshStandardMaterial>()

/** A plain colored material. The same color and shine always gives the same material. */
export function paint(color: string, roughness = 0.6, metalness = 0) {
  const name = color + roughness + metalness
  if (!ready.has(name)) ready.set(name, new THREE.MeshStandardMaterial({ color, roughness, metalness }))
  return ready.get(name)!
}

/** A material that shines by itself. */
export const glow = (color: string, strength: number) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: strength, roughness: 0.4 })
