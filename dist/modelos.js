import * as THREE from 'three';

export function agruparPalmeras(circuito) {
  circuito.updateWorldMatrix(true, true);
  const grupos = new Map();
  for (const palmera of circuito.children) {
    if (!palmera.name.startsWith('Palmera_')) continue;
    // Lotes por zona para que el motor pueda descartar los árboles fuera de cámara.
    const x = Math.floor(palmera.position.x / 160);
    const z = Math.floor(palmera.position.z / 160);
    palmera.traverse((m) => {
      if (!m.isMesh || m.isSkinnedMesh || Array.isArray(m.material)) return;
      const clave = [x, z, m.geometry.uuid, m.material.uuid].join(':');
      if (!grupos.has(clave)) grupos.set(clave, []);
      grupos.get(clave).push(m);
    });
  }

  const inversa = circuito.matrixWorld.clone().invert();
  const matriz = new THREE.Matrix4();
  for (const meshes of grupos.values()) {
    if (meshes.length < 2) continue;
    const { geometry, material } = meshes[0];
    const lote = new THREE.InstancedMesh(geometry, material, meshes.length);
    lote.name = 'Palmeras agrupadas';
    meshes.forEach((m, indice) => {
      lote.setMatrixAt(indice, matriz.multiplyMatrices(inversa, m.matrixWorld));
      m.removeFromParent();
    });
    lote.instanceMatrix.needsUpdate = true;
    lote.computeBoundingSphere();
    circuito.add(lote);
  }
}

// Geometría compartida, ruedas y materiales independientes para cada jugador.
export function clonarConjuntoCoche(origen) {
  const modelo = origen.modelo.clone(true);
  const localizar = (objeto) => {
    if (!objeto) return null;
    const ruta = [];
    for (let p = objeto; p && p !== origen.modelo; p = p.parent)
      ruta.unshift(p.parent.children.indexOf(p));
    return ruta.reduce((p, i) => p.children[i], modelo);
  };
  modelo.traverse((m) => {
    if (m.isMesh)
      m.material = Array.isArray(m.material)
        ? m.material.map((x) => x.clone())
        : m.material.clone();
  });
  return { modelo, delanteras: localizar(origen.delanteras), traseras: localizar(origen.traseras) };
}

async function cargarCocheCompleto(loader, rutas) {
  const gltf = await loader.loadAsync(rutas.modelo);
  const escena = gltf.scene;
  escena.updateWorldMatrix(true, true);
  const nombres = rutas.objetos ?? [];
  const objetos = nombres.map((nombre) => {
    const coincidencias = [];
    escena.traverse((objeto) => {
      if (objeto.name === nombre) coincidencias.push(objeto);
    });
    if (coincidencias.length !== 1)
      throw new Error(
        `${rutas.modelo}: ${nombre} ${coincidencias.length ? 'está duplicado' : 'no se encuentra'}.`,
      );
    return coincidencias[0];
  });
  const modelo = new THREE.Group();
  modelo.name = 'CocheCompleto';
  for (const objeto of objetos) modelo.attach(objeto);
  if (new THREE.Box3().setFromObject(modelo, true).isEmpty())
    throw new Error(`${rutas.modelo} no contiene geometría visible.`);
  return { modelo, delanteras: null, traseras: null };
}

// Los tres archivos mantienen las posiciones relativas exportadas en Blender.
export async function cargarConjuntoCoche(loader, rutas, ajustes) {
  if (rutas.modelo) return cargarCocheCompleto(loader, rutas);
  const claves = ['chasis', 'ruedasDelanteras', 'ruedasTraseras'];
  const resultados = await Promise.allSettled(
    claves.map((clave) => loader.loadAsync(rutas[clave])),
  );
  const errores = resultados.flatMap((resultado, i) =>
    resultado.status === 'rejected'
      ? [`${claves[i]}: ${rutas[claves[i]]}\n${resultado.reason}`]
      : [],
  );
  if (errores.length) throw new Error(errores.join('\n'));

  const modelo = new THREE.Group();
  modelo.name = 'CocheMontado';
  const piezas = {};
  resultados.forEach((resultado, i) => {
    const clave = claves[i];
    const pieza = resultado.value.scene;
    if (new THREE.Box3().setFromObject(pieza, true).isEmpty()) {
      throw new Error(`${rutas[clave]} no contiene geometría visible.`);
    }
    const ajuste = ajustes.piezas?.[clave];
    if (ajuste) {
      if (!(ajuste.escala > 0)) throw new Error(`La escala de ${clave} debe ser positiva.`);
      pieza.scale.multiplyScalar(ajuste.escala);
      pieza.rotation.y += (ajuste.giroGrados * Math.PI) / 180;
      pieza.position.add(new THREE.Vector3(...ajuste.posicion));
    }
    piezas[clave] = pieza;
    modelo.add(pieza);
  });
  return { modelo, delanteras: piezas.ruedasDelanteras, traseras: piezas.ruedasTraseras };
}
