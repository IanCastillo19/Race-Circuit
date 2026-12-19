import * as THREE from 'three';
import { COCHES } from './config.js';
import { prepararCoche } from './materiales.js';
import { clonarConjuntoCoche } from './modelos.js';
import { crearVehiculo } from './vehiculo.js';

export function crearExpositor(canvas, aviso) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(31, 1, 0.1, 50);
  escena.add(new THREE.HemisphereLight(0xebf6ff, 0x686b7d, 2.8));
  const focos = [
    { color: 0xfff1de, fuerza: 3.3, posicion: [3, 5, -4] },
    { color: 0x89d7ff, fuerza: 2, posicion: [-4, 2, 4] },
  ];
  const [principal, relleno] = focos.map(({ color, fuerza, posicion }) => {
    const luz = new THREE.DirectionalLight(color, fuerza);
    luz.position.set(...posicion);
    escena.add(luz);
    return luz;
  });

  const plato = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3.08, .20, 80),
    new THREE.MeshStandardMaterial({ color: 0x202530, roughness: 0.66, metalness: 0.22 }),
  );
  plato.position.y = -.107;
  escena.add(plato);
  const borde = new THREE.Mesh(
    new THREE.RingGeometry(2.90, 2.97, 80),
    new THREE.MeshBasicMaterial({ color: 0xffce39 }),
  );
  borde.rotation.x = -Math.PI / 2;
  borde.position.y = -.004;
  escena.add(borde);

  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = 64;
  const ctx = lienzo.getContext('2d');
  const sombra = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  sombra.addColorStop(0, '#000c');
  sombra.addColorStop(0.7, '#0008');
  sombra.addColorStop(1, '#0000');
  ctx.fillStyle = sombra;
  ctx.fillRect(0, 0, 64, 64);
  const base = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 5.35),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(lienzo), transparent: true, depthWrite: false }),
  );
  base.rotation.x = -Math.PI / 2;
  base.position.y = -.002;
  const soporte = new THREE.Group();
  soporte.add(base);
  escena.add(soporte);

  const modelos = new Map();
  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
  let coche, modelo, pista, ancho = 0, alto = 0, ultimo, pendiente = true;

  function ambientar(id) {
    if (pista === id) return;
    pista = id;
    const tema = getComputedStyle(canvas);
    for (const [material, variable] of [
      [principal, '--luz-principal-expositor'],
      [relleno, '--luz-secundaria-expositor'],
      [plato.material, '--plato-expositor'],
      [borde.material, '--acento-menu'],
    ]) material.color.set(tema.getPropertyValue(variable).trim());
    pendiente = true;
  }

  function mostrar(id, origen) {
    if (!origen || id === coche) return;
    if (!modelos.has(id)) {
      const { ajustes, materialPintura } = COCHES[id];
      const conjunto = clonarConjuntoCoche(origen);
      prepararCoche(conjunto, null, materialPintura);
      const { actor } = crearVehiculo(conjunto.modelo, ajustes, conjunto);
      modelos.set(id, actor);
    }
    if (modelo) soporte.remove(modelo);
    modelo = modelos.get(id);
    soporte.add(modelo);
    coche = id;
    soporte.rotation.y = 0.19;
    pendiente = true;
    aviso.hidden = true;
  }

  function dibujar(instante) {
    if (!modelo) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== ancho || h !== alto) {
      ancho = w;
      alto = h;
      renderer.setSize(w, h, false);
      camara.aspect = w / h;
      const distancia = Math.max(1, 1.52 / camara.aspect);
      camara.position.set(6.7 * distancia, 4.0 * distancia, -8.2 * distancia);
      camara.lookAt(0, 0.58, 0);
      camara.updateProjectionMatrix();
      pendiente = true;
    }
    if (!movimientoReducido.matches) {
      const segundos = Math.min(0.05, (instante - (ultimo ?? instante)) / 1000);
      soporte.rotation.y = (soporte.rotation.y + segundos * 0.48) % (2 * Math.PI);
      pendiente = true;
    }
    ultimo = instante;
    if (pendiente) renderer.render(escena, camara);
    pendiente = false;
  }
  return { mostrar, dibujar, ambientar };
}
