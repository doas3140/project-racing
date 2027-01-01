import type * as THREE from 'three'

/** Puts snow on everything of this material that points up. `cover.value` goes from 0 to 1. */
export function snowy(material: THREE.Material, cover: { value: number }) {
  material.onBeforeCompile = shader => {
    shader.uniforms.cover = cover
    shader.vertexShader = 'varying float vUpwards;\n' + shader.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      vec3 upwards = objectNormal;
      #ifdef USE_INSTANCING
        upwards = mat3(instanceMatrix) * upwards;
      #endif
      vUpwards = normalize(mat3(modelMatrix) * upwards).y;`)
    shader.fragmentShader = 'uniform float cover; varying float vUpwards;\n' + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .96), cover * smoothstep(.35, .7, vUpwards));`)
  }
  return material
}
