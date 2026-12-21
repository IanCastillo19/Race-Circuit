import * as THREE from 'three';

const paso = new THREE.Vector3(8, 4, 8);
const alcance = 22;
const energiaMaxima = 4;

// Aproxima el rebote estático de los emisores del GLB en una textura 3D.
// El volumen se genera una vez al cargar y se comparte entre las cámaras.
export function iluminarCiudadNeon(circuito) {
  const minimo = new THREE.Vector3(-920, -8, -850);
  const tam = new THREE.Vector3(231, 39, 214);
  const extension = tam.clone().multiply(paso);
  const datos = new Float32Array(tam.x * tam.y * tam.z * 3);
  const matriz = new THREE.Matrix4();
  const local = new THREE.Matrix4();
  const caja = new THREE.Box3();
  const centro = new THREE.Vector3();
  const dimensiones = new THREE.Vector3();
  const materiales = new Set();

  function acumular(pos, color, intensidad, radio, alto) {
    const limite = alcance + radio;
    const x0 = Math.max(0, Math.floor((pos.x - limite - minimo.x) / paso.x));
    const x1 = Math.min(tam.x - 1, Math.floor((pos.x + limite - minimo.x) / paso.x));
    const y0 = Math.max(0, Math.floor((pos.y - alcance - alto - minimo.y) / paso.y));
    const y1 = Math.min(tam.y - 1, Math.floor((pos.y + alcance + alto - minimo.y) / paso.y));
    const z0 = Math.max(0, Math.floor((pos.z - limite - minimo.z) / paso.z));
    const z1 = Math.min(tam.z - 1, Math.floor((pos.z + limite - minimo.z) / paso.z));
    for (let z = z0; z <= z1; z++) {
      const dz = minimo.z + (z + 0.5) * paso.z - pos.z;
      for (let y = y0; y <= y1; y++) {
        const dy = Math.max(0, Math.abs(minimo.y + (y + 0.5) * paso.y - pos.y) - alto);
        let i = (x0 + tam.x * (y + tam.y * z)) * 3;
        for (let x = x0; x <= x1; x++, i += 3) {
          const dx = minimo.x + (x + 0.5) * paso.x - pos.x;
          const distancia = Math.hypot(Math.hypot(dx, dz) - radio, dy);
          const caida = Math.max(0, 1 - distancia / alcance);
          const aporte = intensidad * caida ** 2 / (1 + distancia * distancia / 35);
          datos[i] += color.r * aporte;
          datos[i + 1] += color.g * aporte;
          datos[i + 2] += color.b * aporte;
        }
      }
    }
  }

  circuito.updateWorldMatrix(true, true);
  circuito.traverse((m) => {
    if (!m.isMesh || Array.isArray(m.material) || !m.material.isMeshStandardMaterial) return;
    const mat = m.material;
    materiales.add(mat);
    if (mat.name.startsWith('Luna')) return;
    if (mat.emissiveIntensity < 2 || !mat.emissive ||
        mat.emissive.r + mat.emissive.g + mat.emissive.b === 0) return;
    const posiciones = m.geometry.getAttribute('position');
    m.geometry.computeBoundingBox();
    const limites = m.geometry.boundingBox;
    const potencia = Math.min(mat.emissiveIntensity / 12, 1.45);

    for (let instancia = 0; instancia < (m.isInstancedMesh ? m.count : 1); instancia++) {
      matriz.copy(m.matrixWorld);
      if (m.isInstancedMesh) {
        m.getMatrixAt(instancia, local);
        matriz.multiply(local);
      }
      caja.copy(limites).applyMatrix4(matriz);
      caja.getSize(dimensiones);
      if (Math.max(dimensiones.x, dimensiones.z) > 85 && posiciones.count > 400) {
        // Las tiras largas usan puntos a lo largo de la geometría, no su centro.
        for (let i = 0; i < posiciones.count; i += 16) {
          centro.fromBufferAttribute(posiciones, i).applyMatrix4(matriz);
          acumular(centro, mat.emissive, potencia * 0.6, 0, 0);
        }
      } else {
        caja.getCenter(centro);
        const horizontal = Math.min(dimensiones.x, dimensiones.z);
        const radio = dimensiones.y < 3 && horizontal > 5 ? horizontal * 0.44 : 0;
        acumular(centro, mat.emissive, potencia, radio, dimensiones.y * 0.4);
      }
    }
  });

  const rgba = new Uint8Array(tam.x * tam.y * tam.z * 4);
  for (let i = 0, j = 0; i < datos.length; i += 3, j += 4) {
    rgba[j] = Math.round(Math.min(1, datos[i] / energiaMaxima) * 255);
    rgba[j + 1] = Math.round(Math.min(1, datos[i + 1] / energiaMaxima) * 255);
    rgba[j + 2] = Math.round(Math.min(1, datos[i + 2] / energiaMaxima) * 255);
  }
  const textura = new THREE.Data3DTexture(rgba, tam.x, tam.y, tam.z);
  textura.minFilter = textura.magFilter = THREE.LinearFilter;
  textura.needsUpdate = true;

  function aplicar(mat) {
    const prepararMaterial = mat.onBeforeCompile;
    const clave = mat.customProgramCacheKey();
    mat.customProgramCacheKey = () => clave + ':luz-neon';
    mat.onBeforeCompile = function (shader, renderer) {
      prepararMaterial.call(this, shader, renderer);
      shader.uniforms.neonLuz = { value: textura };
      shader.uniforms.neonMinimo = { value: minimo };
      shader.uniforms.neonExtension = { value: extension };
      shader.vertexShader = 'varying vec3 posicionNeon;\n' + shader.vertexShader.replace(
        '#include <project_vertex>', `
          #include <project_vertex>
          vec4 puntoNeon = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            puntoNeon = instanceMatrix * puntoNeon;
          #endif
          posicionNeon = (modelMatrix * puntoNeon).xyz;
        `);
      shader.fragmentShader = `
        varying vec3 posicionNeon;
        uniform highp sampler3D neonLuz;
        uniform vec3 neonMinimo, neonExtension;
      ` + shader.fragmentShader.replace('#include <lights_fragment_end>', `
        #include <lights_fragment_end>
        vec3 normalMundo = transformNormalByInverseViewMatrix(normal, viewMatrix);
        vec3 celda = (posicionNeon + normalMundo * 1.8 - neonMinimo) / neonExtension;
        if (all(greaterThan(celda, vec3(0.0))) && all(lessThan(celda, vec3(1.0)))) {
          vec3 rebote = texture(neonLuz, celda).rgb * ${energiaMaxima.toFixed(1)};
          reflectedLight.indirectDiffuse += rebote * mix(vec3(0.14), diffuseColor.rgb, 0.55);
        }
      `);
    };
  }
  materiales.forEach(aplicar);

  // El coche muestrea la luz del tramo por el que circula con la misma textura.
  return function iluminarCoche(modelo) {
    const pintura = new Set();
    modelo.traverse((m) => {
      if (!m.isMesh) return;
      for (const mat of Array.isArray(m.material) ? m.material : [m.material])
        if (mat.isMeshStandardMaterial) pintura.add(mat);
    });
    pintura.forEach(aplicar);
  };
}
