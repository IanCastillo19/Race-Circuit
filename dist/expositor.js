import * as THREE from 'three';
import { COCHES } from './config.js';
import { prepararCoche } from './materiales.js';
import { clonarConjuntoCoche } from './modelos.js';
import { crearVehiculo } from './vehiculo.js';

function crearTexturaHormigon() {
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = 256;
  const contexto = lienzo.getContext('2d');
  contexto.fillStyle = '#777a75';
  contexto.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i += 1) {
    const tono = 70 + Math.random() * 75;
    contexto.fillStyle = `rgba(${tono}, ${tono}, ${tono}, ${Math.random() * 0.13})`;
    contexto.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 3, 1 + Math.random() * 2);
  }
  const textura = new THREE.CanvasTexture(lienzo);
  textura.wrapS = textura.wrapT = THREE.RepeatWrapping;
  textura.repeat.set(7, 7);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

export function crearExpositor(
  canvas,
  aviso,
  { rotacionInteractiva = false, escenarioCircuito = false } = {},
) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0x000000, escenarioCircuito ? 0 : 1);

  const escena = new THREE.Scene();
  escena.background = escenarioCircuito ? null : new THREE.Color(0x171d20);
  const camara = new THREE.PerspectiveCamera(31, 1, 0.1, 50);
  escena.add(new THREE.HemisphereLight(0xe4eff4, 0x454746, 2.2));
  const focos = [
    { color: 0xfff0dc, fuerza: 3.6, posicion: [3, 5, 5] },
    { color: 0xa1d8ed, fuerza: 2.1, posicion: [-4, 2, -4] },
  ];
  const [principal, relleno] = focos.map(({ color, fuerza, posicion }) => {
    const luz = new THREE.DirectionalLight(color, fuerza);
    luz.position.set(...posicion);
    escena.add(luz);
    return luz;
  });

  const garaje = new THREE.Group();
  garaje.visible = !escenarioCircuito;
  escena.add(garaje);
  const materialPared = new THREE.MeshStandardMaterial({ color: 0x394044, roughness: 0.91 });
  const materialPanel = new THREE.MeshStandardMaterial({ color: 0x252c30, roughness: 0.78, metalness: 0.24 });
  const materialPorton = new THREE.MeshStandardMaterial({ color: 0x62696b, roughness: 0.68, metalness: 0.32 });
  const materialAcero = new THREE.MeshStandardMaterial({ color: 0x9ba2a1, roughness: 0.4, metalness: 0.72 });
  const materialRojo = new THREE.MeshStandardMaterial({ color: 0xb83c31, roughness: 0.48, metalness: 0.28 });
  const materialGoma = new THREE.MeshStandardMaterial({ color: 0x191b1b, roughness: 0.86 });
  const materialHormigon = new THREE.MeshStandardMaterial({
    color: 0x686b66,
    map: crearTexturaHormigon(),
    roughness: 0.94,
  });
  const materialLuz = new THREE.MeshBasicMaterial({ color: 0xffe0b0 });

  function caja(ancho, alto, fondo, material, x, y, z, padre = garaje) {
    const malla = new THREE.Mesh(new THREE.BoxGeometry(ancho, alto, fondo), material);
    malla.position.set(x, y, z);
    padre.add(malla);
    return malla;
  }

  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(42, 42), materialHormigon);
  suelo.rotation.x = -Math.PI / 2;
  suelo.position.y = -0.22;
  garaje.add(suelo);
  caja(24, 10, 0.45, materialPared, 0, 4.7, -20);
  caja(0.45, 9, 20, materialPared, -10.8, 4.25, -12);
  caja(0.45, 9, 20, materialPared, 10.8, 4.25, -12);
  caja(21, 0.35, 20, materialPanel, 0, 8.65, -12);

  for (const x of [-6.65, 6.65]) {
    caja(0.55, 7.1, 0.65, materialPanel, x, 3.55, -6.5);
    caja(0.12, 6.8, 0.035, materialAcero, x, 3.55, -6.12);
  }
  caja(13.8, 0.7, 0.65, materialPanel, 0, 7.05, -6.5);
  const porton = new THREE.Group();
  porton.position.set(0, 3.25, -6.5);
  garaje.add(porton);
  caja(12.5, 6.3, 0.12, materialPorton, 0, 0, 0, porton);
  for (let y = -2.9; y < 3; y += 0.35) {
    caja(12.35, 0.035, 0.035, materialAcero, 0, y, 0.09, porton);
  }
  for (const x of [-4.6, 4.6]) {
    const foco = new THREE.PointLight(0xffddb0, 10, 18, 2);
    foco.position.set(x, 6.5, -10);
    garaje.add(foco);
    caja(2.4, 0.1, 0.65, materialPanel, x, 6.72, -10);
    caja(2.1, 0.035, 0.42, materialLuz, x, 6.64, -10);
  }

  for (const x of [-5.15, 5.15]) {
    const mesa = new THREE.Group();
    garaje.add(mesa);
    caja(1.75, 0.82, 0.7, materialRojo, x, 0.48, -13.2, mesa);
    caja(1.9, 0.12, 0.82, materialAcero, x, 0.95, -13.2, mesa);
    for (let nivel = 0; nivel < 3; nivel += 1) {
      caja(1.42, 0.025, 0.025, materialAcero, x, 0.27 + nivel * 0.25, -12.83, mesa);
      caja(0.22, 0.035, 0.035, materialPanel, x, 0.27 + nivel * 0.25, -12.79, mesa);
    }
    caja(2.1, 1.65, 0.12, materialPanel, x, 2.15, -15.9, mesa);
    for (let herramienta = 0; herramienta < 5; herramienta += 1) {
      caja(
        0.045,
        0.35 + (herramienta % 2) * 0.16,
        0.08,
        herramienta % 2 ? materialAcero : materialRojo,
        x - 0.72 + herramienta * 0.35,
        2.02,
        -15.79,
        mesa,
      );
    }
  }
  for (let nivel = 0; nivel < 3; nivel += 1) {
    const rueda = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.12, 12, 28),
      materialGoma,
    );
    rueda.position.set(7.1, 0.2 + nivel * 0.38, -13);
    garaje.add(rueda);
  }
  const luzTecho = new THREE.PointLight(0xfff0d7, 13, 24, 2);
  luzTecho.position.set(0, 7.2, 1);
  garaje.add(luzTecho);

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
  const controladores = new Map();
  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
  const acciones = new Set();
  let coche, modelo, pista, ancho = 0, alto = 0, ultimo, pendiente = true;
  let controlVehiculo, conduciendo = false, velocidad = 0, rumbo = 0;
  let faseEntrada = 'inactivo', cocheAparcado = false;
  let distanciaCamara = 1;
  let arrastreRotacion = null, giroManual = false;

  if (rotacionInteractiva) {
    canvas.classList.add('expositor-interactivo');
    canvas.addEventListener('pointerdown', (evento) => {
      if (evento.button !== 0 || conduciendo) return;
      arrastreRotacion = { id: evento.pointerId, x: evento.clientX };
      canvas.setPointerCapture(evento.pointerId);
      canvas.classList.add('is-dragging');
      evento.preventDefault();
    });
    canvas.addEventListener('pointermove', (evento) => {
      if (!arrastreRotacion || evento.pointerId !== arrastreRotacion.id) return;
      const desplazamiento = evento.clientX - arrastreRotacion.x;
      if (!desplazamiento) return;
      arrastreRotacion.x = evento.clientX;
      soporte.rotation.y += desplazamiento * 0.012;
      giroManual = true;
      pendiente = true;
    });
    const finalizarArrastre = (evento) => {
      if (!arrastreRotacion || evento.pointerId !== arrastreRotacion.id) return;
      arrastreRotacion = null;
      canvas.classList.remove('is-dragging');
    };
    canvas.addEventListener('pointerup', finalizarArrastre);
    canvas.addEventListener('pointercancel', finalizarArrastre);
    canvas.addEventListener('keydown', (evento) => {
      if (evento.code !== 'ArrowLeft' && evento.code !== 'ArrowRight') return;
      evento.preventDefault();
      evento.stopPropagation();
      soporte.rotation.y += evento.code === 'ArrowLeft' ? -0.16 : 0.16;
      giroManual = true;
      pendiente = true;
    });
  }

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
      const vehiculo = crearVehiculo(conjunto.modelo, ajustes, conjunto);
      modelos.set(id, vehiculo.actor);
      controladores.set(id, vehiculo);
    }
    if (modelo) soporte.remove(modelo);
    modelo = modelos.get(id);
    controlVehiculo = controladores.get(id);
    modelo.position.set(0, 0, 0);
    modelo.rotation.y = 0;
    soporte.add(modelo);
    coche = id;
    soporte.rotation.y = 0.19;
    giroManual = false;
    base.position.set(0, -.002, 0);
    controlVehiculo.reiniciarRuedas();
    velocidad = 0;
    rumbo = 0;
    conduciendo = false;
    cocheAparcado = escenarioCircuito || movimientoReducido.matches;
    faseEntrada = cocheAparcado ? 'inactivo' : 'abriendo';
    if (cocheAparcado) {
      modelo.position.z = escenarioCircuito ? 0 : -12;
      porton.position.y = 3.25;
    }
    plato.visible = escenarioCircuito;
    borde.visible = escenarioCircuito;
    pendiente = true;
    aviso.hidden = true;
  }

  function conducir(activo) {
    conduciendo = activo;
    faseEntrada = 'inactivo';
    cocheAparcado = false;
    velocidad = 0;
    rumbo = 0;
    acciones.clear();
    if (modelo && !activo) {
      modelo.position.set(0, 0, 0);
      modelo.rotation.y = 0;
      controlVehiculo?.reiniciarRuedas();
    }
    if (modelo && activo) modelo.rotation.y = 0;
    base.position.x = modelo?.position.x ?? 0;
    base.position.z = modelo?.position.z ?? 0;
    soporte.rotation.y = activo ? 0 : 0.19;
    plato.visible = !activo;
    borde.visible = !activo;
    pendiente = true;
  }

  function accionar(nombre, activa) {
    if (!conduciendo) return;
    if (activa) acciones.add(nombre);
    else acciones.delete(nombre);
  }

  function actualizarConduccion(segundos) {
    const entradaEnCurso = faseEntrada === 'abriendo' || faseEntrada === 'entrando';
    const alturaPorton = conduciendo || entradaEnCurso ? 10.2 : 3.25;
    porton.position.y += (alturaPorton - porton.position.y) * (1 - Math.exp(-4.5 * segundos));
    if (Math.abs(alturaPorton - porton.position.y) > 0.01) pendiente = true;

    if (faseEntrada === 'abriendo' && porton.position.y >= 9.5) {
      faseEntrada = 'entrando';
    }
    if (faseEntrada === 'entrando' && modelo) {
      velocidad = Math.min(3.6, velocidad + 3.8 * segundos);
      const zAnterior = modelo.position.z;
      modelo.position.z = Math.max(-12, zAnterior - velocidad * segundos);
      controlVehiculo?.actualizarRuedas(zAnterior - modelo.position.z, 0);
      base.position.z = modelo.position.z;
      pendiente = true;
      if (modelo.position.z <= -12) {
        velocidad = 0;
        faseEntrada = 'cerrando';
        cocheAparcado = true;
      }
    }
    if (faseEntrada === 'cerrando' && porton.position.y <= 3.27) {
      faseEntrada = 'inactivo';
    }
    if (!conduciendo || !modelo) return;

    if (acciones.has('adelante')) velocidad = Math.min(5, velocidad + 4.2 * segundos);
    else if (acciones.has('atras')) velocidad = Math.max(-2.2, velocidad - 5 * segundos);
    else velocidad *= Math.exp(-2.2 * segundos);
    if (Math.abs(velocidad) < 0.015) velocidad = 0;

    const giro = Number(acciones.has('derecha')) - Number(acciones.has('izquierda'));
    const sensibilidad = 0.25 + 0.75 * Math.min(1, Math.abs(velocidad) / 2);
    rumbo -= giro * sensibilidad * 0.82 * segundos;
    modelo.rotation.y = rumbo;

    const distancia = velocidad * segundos;
    const x = THREE.MathUtils.clamp(
      modelo.position.x - Math.sin(rumbo) * distancia,
      -8.4,
      8.4,
    );
    let z = modelo.position.z - Math.cos(rumbo) * distancia;
    if (
      z < -4.5 &&
      z > -8.5 &&
      (porton.position.y < 9.5 || Math.abs(x) > 4.4)
    ) z = -4.5;
    modelo.position.set(x, 0, Math.max(-17, z));
    base.position.x = modelo.position.x;
    base.position.z = modelo.position.z;
    controlVehiculo?.actualizarRuedas(distancia, -giro * 0.42);
    pendiente = true;
  }

  function dibujar(instante) {
    if (!modelo) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const campoVision = escenarioCircuito ? 34 : cocheAparcado ? 43 : 31;
    if (camara.fov !== campoVision) {
      camara.fov = campoVision;
      camara.updateProjectionMatrix();
      pendiente = true;
    }
    if (w !== ancho || h !== alto) {
      ancho = w;
      alto = h;
      renderer.setSize(w, h, false);
      camara.aspect = w / h;
      distanciaCamara = Math.max(1, 1.52 / camara.aspect);
      camara.updateProjectionMatrix();
      pendiente = true;
    }
    const segundos = Math.min(0.05, (instante - (ultimo ?? instante)) / 1000);
    if (!movimientoReducido.matches) {
      if (!conduciendo && !cocheAparcado && !giroManual && faseEntrada === 'inactivo') {
        soporte.rotation.y = (soporte.rotation.y + segundos * 0.48) % (2 * Math.PI);
      }
    }
    actualizarConduccion(segundos);
    if (conduciendo || (faseEntrada !== 'inactivo' && !cocheAparcado)) {
      camara.position.set(
        modelo.position.x + 6.7 * distanciaCamara,
        4 * distanciaCamara,
        modelo.position.z + 8.2 * distanciaCamara,
      );
      camara.lookAt(modelo.position.x, 0.58, modelo.position.z);
    } else if (escenarioCircuito) {
      camara.position.set(
        modelo.position.x + 8 * distanciaCamara,
        5.5 * distanciaCamara,
        modelo.position.z + 10 * distanciaCamara,
      );
      camara.lookAt(modelo.position.x, 0.58, modelo.position.z);
    } else if (cocheAparcado) {
      camara.position.set(
        modelo.position.x + 4.8 * distanciaCamara,
        4.6 * distanciaCamara,
        modelo.position.z - 5 * distanciaCamara,
      );
      camara.lookAt(modelo.position.x, 0.58, modelo.position.z + 2.5);
    } else {
      camara.position.set(6.7 * distanciaCamara, 4 * distanciaCamara, 8.2 * distanciaCamara);
      camara.lookAt(0, 0.58, 0);
    }
    ultimo = instante;
    if (pendiente) renderer.render(escena, camara);
    pendiente = false;
  }
  return { mostrar, dibujar, ambientar, conducir, accionar };
}
