import * as THREE from 'three';

export function crearEfectosDerrape(escena) {
  const geometriaMarca = new THREE.PlaneGeometry(0.2, 0.78);
  geometriaMarca.rotateX(-Math.PI / 2);
  const materialMarca = new THREE.MeshBasicMaterial({
    color: 0x091016,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const geometriaHumo = new THREE.SphereGeometry(0.18, 7, 5);
  const marcas = [];
  const humos = [];
  const temporizadores = new Map();

  function posicionTrasera(jugador, lado, alturaEn) {
    const huella = jugador.vehiculo.huella;
    const localX = lado * huella.semiancho * 0.72;
    const localZ = huella.semilargo * 0.7;
    const c = Math.cos(jugador.estado.rumbo);
    const s = Math.sin(jugador.estado.rumbo);
    const x = jugador.estado.x + localX * c + localZ * s;
    const z = jugador.estado.z - localX * s + localZ * c;
    return { x, y: (alturaEn(x, z, jugador.estado.y) ?? 0) + 0.025, z };
  }

  function crearMarca(posicion, rumbo) {
    const marca = new THREE.Mesh(geometriaMarca, materialMarca);
    marca.position.set(posicion.x, posicion.y, posicion.z);
    marca.rotation.y = rumbo;
    marca.renderOrder = 1;
    escena.add(marca);
    marcas.push(marca);
    if (marcas.length > 320) escena.remove(marcas.shift());
  }

  function crearHumo(posicion, color) {
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const humo = new THREE.Mesh(geometriaHumo, material);
    humo.position.set(posicion.x, posicion.y + 0.12, posicion.z);
    humo.userData.vida = 0.65;
    humo.userData.vidaMaxima = 0.65;
    escena.add(humo);
    humos.push(humo);
    if (humos.length > 90) {
      const viejo = humos.shift();
      escena.remove(viejo);
      viejo.material.dispose();
    }
  }

  function actualizar(jugadores, dt, alturaEn) {
    for (let i = humos.length - 1; i >= 0; i--) {
      const humo = humos[i];
      humo.userData.vida -= dt;
      if (humo.userData.vida <= 0) {
        escena.remove(humo);
        humo.material.dispose();
        humos.splice(i, 1);
        continue;
      }
      const progreso = 1 - humo.userData.vida / humo.userData.vidaMaxima;
      humo.position.y += dt * 0.7;
      humo.scale.setScalar(1 + progreso * 2.2);
      humo.material.opacity = 0.34 * (1 - progreso);
    }

    for (const jugador of jugadores) {
      let tiempo = temporizadores.get(jugador.id) ?? 0;
      if (!jugador.derrape?.activo || jugador.carrera.fase === 'terminada') {
        temporizadores.set(jugador.id, 0);
        continue;
      }
      tiempo += dt;
      if (tiempo < 0.055) {
        temporizadores.set(jugador.id, tiempo);
        continue;
      }
      temporizadores.set(jugador.id, 0);
      const color = jugador.derrape.nivel
        ? jugador.derrape.config.niveles[jugador.derrape.nivel - 1].color
        : '#c8d2d8';
      for (const lado of [-1, 1]) {
        const posicion = posicionTrasera(jugador, lado, alturaEn);
        crearMarca(posicion, jugador.estado.rumbo);
        crearHumo(posicion, color);
      }
    }
  }

  function limpiar() {
    for (const marca of marcas) escena.remove(marca);
    marcas.length = 0;
    for (const humo of humos) {
      escena.remove(humo);
      humo.material.dispose();
    }
    humos.length = 0;
    temporizadores.clear();
  }

  return { actualizar, limpiar };
}
