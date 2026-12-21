import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { COCHES } from './config.js';
import { crearExpositor } from './expositor.js';
import { cargarConjuntoCoche } from './modelos.js';

const seccion = document.getElementById('garaje');
const canvas = document.getElementById('garage-canvas');
const aviso = document.getElementById('garage-status');
const escenario = canvas.closest('.garage-stage');
const botonConducir = document.getElementById('garage-drive-toggle');
const controlAdelante = botonConducir.querySelector('[data-i18n="garageDriveStart"]');
const controlVolver = botonConducir.querySelector('[data-i18n="garageDriveStop"]');
const botones = [...document.querySelectorAll('[data-vehicle]')];
const enlacePrueba = document.getElementById('garage-test');
const idsVehiculo = botones.map((boton) => boton.dataset.vehicle);
const parametros = new URLSearchParams(window.location.search);
const pistas = ['costa-turbo', 'ciudad-neon', 'cumbre-helada'];
const pista = pistas.includes(parametros.get('pista')) ? parametros.get('pista') : 'costa-turbo';
const cargador = new GLTFLoader();
const conjuntos = new Map();
const cargas = new Map();
const metricas = [
  { campo: 'velocidadMaxima', id: 'speed', factor: 3.6, unidad: 'km/h' },
  { campo: 'aceleracion', id: 'acceleration', factor: 1, unidad: 'm/s²' },
  { campo: 'frenada', id: 'braking', factor: 1, unidad: 'm/s²' },
  { campo: 'giroMaximoGrados', id: 'handling', factor: 1, unidad: '°' },
].map((metrica) => ({
  ...metrica,
  maximo: Math.max(...Object.values(COCHES).map(({ conduccion }) => conduccion[metrica.campo])),
}));

let expositor;
let vehiculoActual = idsVehiculo[0];
let solicitudActual = 0;
let dentroDeVista = false;
let visible = false;
let animationFrame = null;
let conduccionActiva = false;
const accionesPorFuente = new Map();
const fuentesPorAccion = new Map();
const accionesTeclado = new Map([
  ['w', 'adelante'],
  ['arrowup', 'adelante'],
  ['s', 'atras'],
  ['arrowdown', 'atras'],
  ['a', 'izquierda'],
  ['arrowleft', 'izquierda'],
  ['d', 'derecha'],
  ['arrowright', 'derecha'],
]);

function actualizarBotonConduccion() {
  controlAdelante.hidden = conduccionActiva;
  controlVolver.hidden = !conduccionActiva;
  botonConducir.setAttribute('aria-pressed', String(conduccionActiva));
  escenario.classList.toggle('is-driving', conduccionActiva);
}

function cambiarConduccion(activa) {
  if (!expositor || activa === conduccionActiva) return;
  conduccionActiva = activa;
  soltarAcciones();
  expositor.conducir(activa);
  actualizarBotonConduccion();
  if (activa) canvas.focus({ preventScroll: true });
  else botonConducir.focus({ preventScroll: true });
}

function registrarAccion(accion, fuente, activa) {
  if (!expositor) return;
  if (activa) {
    if (accionesPorFuente.has(fuente)) return;
    accionesPorFuente.set(fuente, accion);
    const fuentes = fuentesPorAccion.get(accion) ?? new Set();
    fuentes.add(fuente);
    fuentesPorAccion.set(accion, fuentes);
    expositor.accionar(accion, true);
    return;
  }
  const accionActiva = accionesPorFuente.get(fuente);
  if (!accionActiva) return;
  accionesPorFuente.delete(fuente);
  const fuentes = fuentesPorAccion.get(accionActiva);
  fuentes.delete(fuente);
  if (fuentes.size) return;
  fuentesPorAccion.delete(accionActiva);
  expositor.accionar(accionActiva, false);
}

function soltarAcciones() {
  for (const accion of fuentesPorAccion.keys()) expositor?.accionar(accion, false);
  accionesPorFuente.clear();
  fuentesPorAccion.clear();
}

function manejarTecla(evento, presionada) {
  if (!conduccionActiva) return;
  if (evento.key === 'Escape' && presionada) {
    evento.preventDefault();
    evento.stopPropagation();
    cambiarConduccion(false);
    return;
  }
  const objetivo = evento.target;
  if (
    objetivo instanceof Element &&
    objetivo.closest('input, select, textarea, a, button:not([data-garage-control])')
  ) return;
  const accion = accionesTeclado.get(evento.key.toLowerCase());
  if (!accion) return;
  evento.preventDefault();
  registrarAccion(accion, 'key:' + evento.code, presionada);
}

function mostrarAviso(clave) {
  const idioma = document.documentElement.lang;
  const mensajes = {
    es: {
      loadingVehicle: 'Cargando vehículo…',
      vehicleLoadError: 'No se ha podido cargar este vehículo. Prueba otro o inténtalo de nuevo.',
      garageUnavailable: 'Vista 3D no disponible en este navegador.',
    },
    ca: {
      loadingVehicle: 'Carregant vehicle…',
      vehicleLoadError: 'No s’ha pogut carregar aquest vehicle. Prova’n un altre o torna-ho a provar.',
      garageUnavailable: 'Vista 3D no disponible en aquest navegador.',
    },
    en: {
      loadingVehicle: 'Loading vehicle…',
      vehicleLoadError: 'Could not load this vehicle. Try another one or try again.',
      garageUnavailable: '3D preview is unavailable in this browser.',
    },
  };
  aviso.textContent = mensajes[idioma]?.[clave] ?? mensajes.es[clave];
  aviso.hidden = false;
}

function actualizarPrestaciones(id) {
  const { conduccion } = COCHES[id];
  const idioma = document.documentElement.lang;
  const formato = new Intl.NumberFormat(idioma, { maximumFractionDigits: 1 });
  for (const metrica of metricas) {
    const valor = conduccion[metrica.campo];
    const dato = document.getElementById('garage-' + metrica.id);
    const barra = document.getElementById('garage-' + metrica.id + '-meter');
    dato.textContent = formato.format(valor * metrica.factor) + ' ' + metrica.unidad;
    barra.style.setProperty('--proporcion', String(valor / metrica.maximo));
  }
}

function actualizarEnlacePrueba(id) {
  const idioma = ['es', 'ca', 'en'].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : 'es';
  enlacePrueba.href =
    'jugar.html?' +
    new URLSearchParams({ lang: idioma, modo: '1', pista, coche1: id }).toString();
}

function cargarVehiculo(id) {
  if (conjuntos.has(id)) return Promise.resolve(conjuntos.get(id));
  if (!cargas.has(id)) {
    const { modelos, ajustes } = COCHES[id];
    const carga = cargarConjuntoCoche(cargador, modelos, ajustes)
      .then((conjunto) => {
        conjuntos.set(id, conjunto);
        cargas.delete(id);
        return conjunto;
      })
      .catch((error) => {
        cargas.delete(id);
        throw error;
      });
    cargas.set(id, carga);
  }
  return cargas.get(id);
}

async function seleccionarVehiculo(id) {
  if (id !== vehiculoActual) {
    if (conduccionActiva) cambiarConduccion(false);
    else expositor?.conducir(false);
  }
  vehiculoActual = id;
  solicitudActual += 1;
  const solicitud = solicitudActual;
  const botonActual = botones.find((boton) => boton.dataset.vehicle === id);
  document.getElementById('garage-count').textContent =
    String(idsVehiculo.indexOf(id) + 1).padStart(2, '0') + ' / ' + String(idsVehiculo.length).padStart(2, '0');
  document.getElementById('garage-name').textContent =
    botonActual.querySelector('strong').textContent;
  botones.forEach((boton) => {
    const seleccionado = boton.dataset.vehicle === id;
    boton.setAttribute('aria-pressed', String(seleccionado));
    boton.classList.toggle('is-active', seleccionado);
  });
  actualizarPrestaciones(id);
  actualizarEnlacePrueba(id);
  if (!expositor) return;
  mostrarAviso('loadingVehicle');
  try {
    const conjunto = await cargarVehiculo(id);
    if (solicitud !== solicitudActual) return;
    expositor.mostrar(id, conjunto);
  } catch (error) {
    console.error('No se pudo cargar el modelo del vehículo ' + id + '.', error);
    if (solicitud === solicitudActual) mostrarAviso('vehicleLoadError');
  }
}

function dibujar(instante) {
  if (!visible || document.hidden || !expositor) {
    animationFrame = null;
    return;
  }
  expositor?.dibujar(instante);
  animationFrame = window.requestAnimationFrame(dibujar);
}

function actualizarVisibilidad(estaVisible) {
  dentroDeVista = estaVisible;
  visible = dentroDeVista && !document.hidden;
  if (visible && expositor && animationFrame === null) {
    animationFrame = window.requestAnimationFrame(dibujar);
  } else if (!visible && animationFrame !== null) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }
}

function iniciarGaraje() {
  if (expositor) return;
  try {
    expositor = crearExpositor(canvas, aviso);
    expositor.ambientar(pista);
  } catch (error) {
    console.error('No se pudo iniciar la vista 3D del garaje.', error);
    mostrarAviso('garageUnavailable');
    return;
  }
  seleccionarVehiculo(vehiculoActual);
}

botones.forEach((boton) =>
  boton.addEventListener('click', () => seleccionarVehiculo(boton.dataset.vehicle)),
);
document.querySelectorAll('[data-vehicle-step]').forEach((boton) =>
  boton.addEventListener('click', () => {
    const indice = idsVehiculo.indexOf(vehiculoActual);
    const paso = Number(boton.dataset.vehicleStep);
    const siguiente = (indice + paso + idsVehiculo.length) % idsVehiculo.length;
    seleccionarVehiculo(idsVehiculo[siguiente]);
  }),
);
botonConducir.addEventListener('click', () => cambiarConduccion(!conduccionActiva));
seccion.addEventListener('keydown', (evento) => manejarTecla(evento, true));
seccion.addEventListener('keyup', (evento) => manejarTecla(evento, false));
document.addEventListener(
  'keyup',
  (evento) => {
    const fuente = 'key:' + evento.code;
    if (!accionesPorFuente.has(fuente)) return;
    evento.preventDefault();
    registrarAccion(accionesPorFuente.get(fuente), fuente, false);
  },
  true,
);
window.addEventListener('blur', soltarAcciones);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) soltarAcciones();
});
document.querySelectorAll('[data-garage-control]').forEach((boton) => {
  const accion = boton.dataset.garageControl;
  boton.addEventListener('pointerdown', (evento) => {
    if (!conduccionActiva) return;
    evento.preventDefault();
    boton.setPointerCapture(evento.pointerId);
    registrarAccion(accion, 'touch:' + evento.pointerId, true);
  });
  for (const tipo of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    boton.addEventListener(tipo, (evento) => {
      registrarAccion(accion, 'touch:' + evento.pointerId, false);
    });
  }
});
document.querySelectorAll('[data-language]').forEach((boton) =>
  boton.addEventListener('click', () => {
    window.requestAnimationFrame(() => {
      actualizarBotonConduccion();
      document.getElementById('garage-name').textContent =
        botones.find((elemento) => elemento.dataset.vehicle === vehiculoActual)
          .querySelector('strong').textContent;
      actualizarPrestaciones(vehiculoActual);
      actualizarEnlacePrueba(vehiculoActual);
      if (!aviso.hidden && aviso.textContent) {
        const clave = !expositor ? 'garageUnavailable' : cargas.has(vehiculoActual) ? 'loadingVehicle' : 'vehicleLoadError';
        mostrarAviso(clave);
      }
    });
  }),
);
seleccionarVehiculo(vehiculoActual);
document.addEventListener('visibilitychange', () => actualizarVisibilidad(dentroDeVista));

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(([entrada]) => {
    if (entrada.isIntersecting) iniciarGaraje();
    actualizarVisibilidad(entrada.isIntersecting);
  });
  observador.observe(seccion);
} else {
  iniciarGaraje();
  actualizarVisibilidad(true);
}
