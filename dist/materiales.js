import * as THREE from 'three';

// Una sola textura de grano con mipmaps evita el parpadeo del firme a distancia.
function crearGrano() {
  const datos = new Uint8Array(256 * 256);
  let semilla = 31;
  for (let i = 0; i < datos.length; i++) {
    semilla = (Math.imul(1664525, semilla) + 1013904223) >>> 0;
    datos[i] = semilla >>> 24;
  }
  const mapa = new THREE.DataTexture(datos, 256, 256, THREE.RedFormat);
  mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping;
  mapa.generateMipmaps = true;
  mapa.magFilter = THREE.LinearFilter;
  mapa.minFilter = THREE.LinearMipmapLinearFilter;
  mapa.needsUpdate = true;
  return mapa;
}
const grano = crearGrano();

// Proyección en coordenadas de mundo para enlazar tramos sin depender de las UV del GLB.
function asfalto(shader) {
  shader.uniforms.grano = { value: grano };
  shader.vertexShader = 'varying vec2 firme;\n' + shader.vertexShader.replace(
    '#include <project_vertex>',
    '#include <project_vertex>\n firme = (modelMatrix * vec4(transformed, 1.0)).xz;',
  );
  shader.fragmentShader = 'varying vec2 firme; uniform sampler2D grano;\n' +
    shader.fragmentShader.replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      float piedra = texture2D(grano, firme / 10.0).r - 0.5;
      float desgaste = texture2D(grano, firme / 480.0).r - 0.5;
      diffuseColor.rgb *= 1.0 + 0.30 * piedra + 0.18 * desgaste;
      roughnessFactor = clamp(roughnessFactor + 0.16 * piedra, 0.0, 1.0);
    `);
}

export function prepararSuperficies(circuito) {
  const vistos = new Set();
  circuito.traverse((m) => {
    if (!m.isMesh) return;
    const materiales = Array.isArray(m.material) ? m.material : [m.material];
    m.receiveShadow = true;
    // La calzada alpina también forma el puente que proyecta sombra sobre el cruce.
    const soloReceptor = /Asfalto|Terreno|Hierba|Césped|Nieve|Material\.01[02]|Agua|Espuma|Marcas/;
    m.castShadow = materiales.some(mat => !mat.transparent && !soloReceptor.test(mat.name));
    for (const mat of materiales) {
      if (vistos.has(mat) || !mat.isMeshStandardMaterial) continue;
      vistos.add(mat);
      if (/^(Asfalto · carbón|Calzada|Asfalto negro|Asfalto|Material\.010)$/.test(mat.name)) {
        if (mat.name === 'Calzada') mat.color.setHex(0x57595c);
        mat.roughness = 0.88;
        mat.metalness = 0;
      }
      if (/^(Asfalto · carbón|Asfalto · azul noche|Calzada|Asfalto negro|Asfalto|Material\.010)$/.test(mat.name))
        mat.onBeforeCompile = asfalto;
      if (mat.name === 'Hielo') mat.color.setHex(0x79b6cd);
      if (mat.name === 'Coral') mat.color.setHex(0xa84638);
      if (/Follaje|Hierba|Césped|Terreno|Piano|Bordillo|Roca|Pizarra/.test(mat.name)) {
        mat.color.offsetHSL(0, -0.12, 0);
        mat.roughness = 0.95;
      }
    }
  });
}

export function prepararCoche(conjunto, color, materialPintura) {
  conjunto.modelo.traverse((m) => {
    if (!m.isMesh) return;
    m.castShadow = m.receiveShadow = true;
    function pintar(mat) {
      const chapa = materialPintura ? materialPintura.test(mat.name) : conjunto.delanteras
        ? /^(Material\.001|Material\.006|Material\.007)$/.test(mat.name)
        : /carroceria|body/i.test(mat.name);
      if (!chapa || !mat.isMeshStandardMaterial) return mat;
      if (materialPintura) {
        if (color) mat.color.set(color);
        return mat;
      }
      const pintura = new THREE.MeshPhysicalMaterial({
        name: mat.name, side: mat.side, map: mat.map, normalMap: mat.normalMap,
        color: color ?? mat.color, metalness: 0.45, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12,
      });
      mat.dispose();
      return pintura;
    }
    m.material = Array.isArray(m.material) ? m.material.map(pintar) : pintar(m.material);
  });
}
