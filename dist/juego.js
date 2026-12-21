import { prepararCoche } from './materiales.js';
import { crearExpositor } from './expositor.js';
import { cambiarMarcha, limiteMarcha, MARCHAS } from './marchas.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { crearRenderNeon, prepararCiudadNeon } from './ciudad-neon.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { crearFisica } from './fisica.js';
import { CONFIG, COCHES } from './config.js';
import { PISTAS } from './pistas.js';
import { crearEstado, conduccionEnTerreno } from './movimiento.js';
import { crearVehiculo } from './vehiculo.js';
import { agruparDecoracion, cargarConjuntoCoche, clonarConjuntoCoche } from './modelos.js';
import { crearDetectorTerreno } from './terreno.js';
import { crearLimite } from './limites.js';
import {
  crearCarrera,
  iniciarCarrera,
  actualizarCarrera,
  formatearTiempo,
} from './carrera.js';
import {
  crearNitro,
  reiniciarNitro,
  actualizarNitro,
  ajustarConduccion,
} from './nitro.js';
import { crearZonasNitro } from './nitro-modelos.js';
import {
  crearDerrape,
  reiniciarDerrape,
  cancelarDerrape,
  actualizarDerrape,
  ajustarConduccionDerrape,
} from './derrape.js';
import { crearEfectosDerrape } from './derrape-efectos.js';
import { AJUSTES } from './ajustes-juego.js';
import {
  circuloContraCoche,
  resolverGanador,
  dividirPantallas,
  localesFinalizados,
  bloquearSalidaLocal,
} from './colisiones.js';
import { crearObjetos, crearSenales, crearAmbiente } from './objetos.js';
import { crearInterfaz, crearMinimapa, TEXTOS } from './interfaz.js';
import { crearAudio } from './audio.js';
import { leerMarca, guardarMarca } from './records.js';
import {
  claveFantasma,
  crearGrabacion,
  grabarPose,
  guardarFantasma,
  leerFantasma,
  poseFantasma,
} from './fantasma.js';

const $ = (id) => document.getElementById(id),
  ui = crearInterfaz(),
  audio = crearAudio(),
  teclas = new Set();
const parametros = new URLSearchParams(location.search),
  modoTest = parametros.has('test'),
  modoTutorial = parametros.get('tutorial') === '1';
const CLAVE_ACCESO_TUTORIAL = 'race-circuit-tutorial-access';
ui.setTransmisionAutomatica(modoTutorial);
const permitidos = {
  modo: ['1', '2'],
  pista: Object.keys(PISTAS),
  division: ['vertical', 'horizontal'],
  coche1: Object.keys(COCHES),
  coche2: Object.keys(COCHES),
  idioma: ['es', 'ca', 'en'],
};
const vueltasPorPista = {};
let opciones = {
  modo: '1',
  pista: 'costa-turbo',
  division: window.innerWidth >= 850 ? 'vertical' : 'horizontal',
  coche1: 'clasico',
  coche2: 'mustang',
  objetos: true,
  sonido: true,
  fantasma: false,
  idioma: 'es',
};
if ((parametros.get('pista') ?? opciones.pista) === 'ciudad-neon') {
  opciones.coche1 = 'mustang';
  opciones.coche2 = 'clasico';
}
try {
  const prev = JSON.parse(localStorage.getItem('race-circuit-ajustes-v2'));
  if (prev && typeof prev === 'object') {
    for (const k of Object.keys(opciones)) {
      if (permitidos[k]?.includes(prev[k]) || (!permitidos[k] && typeof prev[k] === 'boolean'))
        opciones[k] = prev[k];
    }
    for (const pista of permitidos.pista) {
      const guardadas = prev.vueltasPorPista?.[pista] ?? (pista === 'costa-turbo' ? prev.vueltasCostaTurbo : null);
      for (const modo of permitidos.modo) {
        const vueltas = guardadas?.[modo];
        if ([1, 2, 3].includes(vueltas)) (vueltasPorPista[pista] ??= {})[modo] = vueltas;
      }
    }
  }
} catch {
  /* Almacenamiento opcional. */
}
let idiomaAnterior;
try {
  idiomaAnterior = localStorage.getItem('race-circuit-language');
} catch {}
opciones.idioma = permitidos.idioma.includes(parametros.get('lang'))
  ? parametros.get('lang')
  : permitidos.idioma.includes(idiomaAnterior)
    ? idiomaAnterior
    : opciones.idioma;
for (const k of ['modo', 'pista', 'coche1', 'coche2'])
  if (permitidos[k].includes(parametros.get(k))) opciones[k] = parametros.get(k);
if (modoTutorial) {
  opciones.pista = 'circuito-tutorial';
  opciones.modo = '1';
  opciones.coche1 = 'clasico';
  opciones.objetos = true;
  opciones.fantasma = false;
  document.body.classList.add('modo-tutorial');
  for (const control of $('pista').querySelectorAll('input[name="pista"]'))
    control.closest('label').hidden = control.value !== 'circuito-tutorial';
  $('modo').querySelector('input[value="2"]').closest('label').hidden = true;
  $('coche1').disabled = true;
  document.querySelectorAll('.pasos-vehiculo button').forEach((boton) => (boton.disabled = true));
  $('objetos').disabled = true;
  $('fantasma').disabled = true;
}
const estadisticasExpositor = [
  { campo: 'velocidadMaxima', dato: 'punta', unidad: 'km/h', factor: 3.6 },
  { campo: 'aceleracion', dato: 'acel', unidad: 'm/s²', factor: 1 },
  { campo: 'frenada', dato: 'freno', unidad: 'm/s²', factor: 1 },
].map((estadistica) => ({
  ...estadistica,
  maximo: Math.max(...Object.values(COCHES).map(({ conduccion }) => conduccion[estadistica.campo])),
}));
const guiasPistas = {
  'costa-turbo': { descripcion: 'descripcionCosta', consejo: 'consejoCosta' },
  'cumbre-helada': { descripcion: 'descripcionCumbre', consejo: 'consejoCumbre', placasHielo: 5 },
  'ciudad-neon': { descripcion: 'descripcionNeon', consejo: 'consejoNeon' },
  'circuito-tutorial': { descripcion: 'descripcionTutorial', consejo: 'consejoTutorial', placasHielo: 7 },
};
const tiposObjetoPista = {
  nitro: { icono: 'N₂O', nombre: 'objetoNitro', efecto: 'efectoNitroPista' },
  roca: { icono: 'R', nombre: 'objetoRoca', efecto: 'efectoRocaPista' },
  rocaHelada: { icono: 'R', nombre: 'objetoRocaHelada', efecto: 'efectoRocaPista' },
  platano: { icono: 'B', nombre: 'objetoPlatano', efecto: 'efectoPlatanoPista' },
  placaHielo: { icono: 'ICE', nombre: 'objetoPlacaHielo', efecto: 'efectoHieloPista' },
};

for (const id of ['coche1', 'coche2']) {
  for (const coche of permitidos[id]) {
    const opcion = document.createElement('option');
    opcion.value = coche;
    opcion.dataset.i18n = coche;
    $(id).append(opcion);
  }
  $(id).value = opciones[id];
}
for (const [k, valor] of Object.entries(opciones)) {
  if (typeof valor === 'boolean') $(k).checked = valor;
  else if (!$(k).matches('select')) $(k).querySelector('input[value="' + valor + '"]').checked = true;
}
let expositor;
let pilotoExpositor = '1';
ui.traducir(opciones.idioma);
pintarOpcionesMenu();

const escena = new THREE.Scene();
escena.background = new THREE.Color('#07111e');
const efectosDerrape = crearEfectosDerrape(escena);
const inspeccionCamara = new THREE.PerspectiveCamera(65, 1, 0.05, 2500);
inspeccionCamara.position.set(0, 80, 90);
let fisica,
  renderer,
  renderNeon,
  orbit,
  circuito,
  loader,
  pistaActiva,
  basesCoche = {},
  terreno,
  limite,
  objetos,
  nitroVisual,
  senales,
  ambiente,
  minimapa;
const pistasCargadas = new Map();
let solicitudPista = 0;
let listo = false,
  jugadores = [],
  puertas = [],
  salidaBase = null,
  salidaPrueba = null,
  pantallas = [],
  ancho = 1,
  alto = 1,
  acumulador = 0,
  ultimoInstante,
  iniciando = false,
  radioActiva = false,
  radioSilenciada = false,
  solicitudRadio = 0;
let partida = { fase: 'menu', cuenta: 3, previa: 'corriendo', ganador: null, inspeccion: false };
let compartidas = [],
  diagnosticos = [],
  mensajeHasta = 0,
  segundoCuenta = 0,
  recordAnterior = null,
  nuevoRecord = false;
let grabacionFantasma = null;
let cocheFantasma = null;
let tutorialPaso = -1,
  tutorialGuiaActiva = false,
  tutorialEsperandoAccion = false,
  tutorialAccionPendiente = false,
  tutorialDemoraPausa = 0,
  tutorialAvisoActual = null,
  tutorialConsejoFinalVisto = false,
  tutorialAvisosPendientes = [],
  tutorialAvisosProgramados = new Set(),
  tutorialAvisosMostrados = new Set();
const objetivosTutorial = ['acelerar', 'girar', 'frenar', 'miniturbo'];
const avisosTutorial = ['checkpoint', 'nitro', 'obstaculos', 'hielo'];

function mensaje(texto) {
  $('mensaje').textContent = texto;
  mensajeHasta = performance.now() + 3600;
}
function pintarRadio() {
  const boton = $('radio-control'),
    texto = !radioActiva ? 'radioActivar' : radioSilenciada ? 'radioActivarSonido' : 'radioSilenciar';
  boton.closest('.radio-menu').classList.toggle('reproduciendo', radioActiva);
  boton.setAttribute('aria-pressed', String(radioActiva && radioSilenciada));
  boton.dataset.i18n = texto;
  boton.textContent = ui.t[texto];
}
async function reproducirRadioMenu() {
  if (partida.fase !== 'menu') return false;
  const reproductor = $('radio-audio'),
    solicitud = ++solicitudRadio;
  try {
    await reproductor.play();
    if (solicitud !== solicitudRadio || partida.fase !== 'menu') return false;
    radioActiva = true;
  } catch (error) {
    if (solicitud !== solicitudRadio) return false;
    radioActiva = false;
    if (!['NotAllowedError', 'AbortError'].includes(error?.name)) {
      console.error(error);
      mensaje(ui.t.noSonido);
    }
  }
  pintarRadio();
  return radioActiva;
}
function detenerRadioMenu() {
  solicitudRadio++;
  const reproductor = $('radio-audio');
  reproductor.pause();
  reproductor.currentTime = 0;
  radioActiva = false;
  pintarRadio();
}
function guardarOpciones() {
  if (modoTutorial) return;
  try {
    localStorage.setItem('race-circuit-ajustes-v2', JSON.stringify({ ...opciones, vueltasPorPista }));
    localStorage.setItem('race-circuit-language', opciones.idioma);
  } catch {
    /* El juego sigue funcionando. */
  }
}
function leerOpciones() {
  for (const k of Object.keys(opciones)) {
    const control = $(k);
    if (typeof opciones[k] === 'boolean') opciones[k] = control.checked;
    else opciones[k] = control.matches('select') ? control.value : control.querySelector(':checked').value;
  }
  if (modoTutorial) {
    opciones.pista = 'circuito-tutorial';
    opciones.modo = '1';
    opciones.objetos = true;
    opciones.fantasma = false;
  }
  guardarOpciones();
}
function numeroVueltas(trazado) {
  if (!trazado.vueltasSolo) return trazado.vueltas;
  return vueltasPorPista[opciones.pista]?.[opciones.modo] ?? (opciones.modo === '1' ? trazado.vueltasSolo : trazado.vueltas);
}
function pintarOpcionesMenu() {
  $('division').hidden = opciones.modo !== '2';
  const { ambienteFijo, trazado, obstaculos, cesped } = PISTAS[opciones.pista];
  const etiqueta = $('etiqueta-objetos');
  etiqueta.dataset.i18n = obstaculos.rocasHeladas ? 'rocasHeladas' : 'obstaculos';
  etiqueta.textContent = ui.t[etiqueta.dataset.i18n];
  $('aviso-hielo').hidden = !cesped.nombreHielo;
  $('aviso-neon').hidden = ambienteFijo !== 'neon';
  $('pantalla-menu').dataset.pista = opciones.pista;
  expositor?.ambientar(opciones.pista);
  pintarGuiaPista();
  const vueltas = numeroVueltas(trazado);
  $('opcion-fantasma').hidden = modoTutorial || opciones.modo !== '1';
  const ayudaFantasma = $('ayuda-fantasma');
  ayudaFantasma.hidden = opciones.modo !== '1' || !opciones.fantasma;
  ayudaFantasma.dataset.i18n = vueltas === 1 ? 'fantasmaSprint' : 'fantasmaCarrera';
  ayudaFantasma.textContent = ui.t[ayudaFantasma.dataset.i18n];
  $('vueltas').hidden = !trazado.vueltasSolo;
  $('vueltas').querySelector('[value="' + vueltas + '"]').checked = true;
  const multi = opciones.modo === '2';
  if (!multi) pilotoExpositor = '1';
  $('pilotos-expositor').hidden = !multi;
  document.querySelectorAll('[data-control-j2]').forEach((celda) => (celda.hidden = !multi));
  document.querySelectorAll('[data-control-solo]').forEach((celda) => (celda.hidden = multi));
  document.querySelector('[data-control-manual]').hidden = modoTutorial;
  $('control-caja-automatica').hidden = !modoTutorial;
  pintarExpositor();
}
function pintarGuiaPista() {
  const id = opciones.pista;
  const definicion = PISTAS[id];
  const guia = guiasPistas[id];
  $('guia-pista-titulo').textContent = nombrePista();
  $('guia-numero-controles').textContent = String(definicion.trazado.controles.length);
  $('guia-descripcion').textContent = ui.t[guia.descripcion];
  $('guia-consejo').textContent = ui.t[guia.consejo];

  const objetos = [
    { tipo: 'nitro', cantidad: definicion.nitro.posiciones.length },
    {
      tipo: definicion.obstaculos.rocasHeladas ? 'rocaHelada' : 'roca',
      cantidad: definicion.obstaculos.rocas.length,
    },
    ...(definicion.obstaculos.platanos.length
      ? [{ tipo: 'platano', cantidad: definicion.obstaculos.platanos.length }]
      : []),
    ...(guia.placasHielo ? [{ tipo: 'placaHielo', cantidad: guia.placasHielo }] : []),
  ];
  const lista = $('guia-lista-objetos');
  lista.replaceChildren();
  for (const objeto of objetos) {
    const detalle = tiposObjetoPista[objeto.tipo];
    const desactivado =
      objeto.tipo !== 'nitro' &&
      objeto.tipo !== 'placaHielo' &&
      !opciones.objetos;
    const tarjeta = document.createElement('article');
    tarjeta.className = 'guia-objeto' + (desactivado ? ' is-disabled' : '');
    tarjeta.setAttribute('role', 'listitem');
    if (desactivado) tarjeta.setAttribute('aria-disabled', 'true');

    const cabecera = document.createElement('div');
    cabecera.className = 'guia-objeto-cabecera';
    const icono = document.createElement('span');
    icono.className = 'guia-objeto-icono';
    icono.setAttribute('aria-hidden', 'true');
    icono.textContent = detalle.icono;
    const nombre = document.createElement('h4');
    nombre.textContent = ui.t[detalle.nombre];
    const cantidad = document.createElement('span');
    cantidad.className = 'guia-objeto-cantidad';
    cantidad.textContent = String(objeto.cantidad).padStart(2, '0');
    cabecera.append(icono, nombre, cantidad);
    if (desactivado) {
      const estado = document.createElement('span');
      estado.className = 'guia-objeto-estado';
      estado.textContent = ui.t.objetoDesactivado;
      cabecera.append(estado);
    }

    const efecto = document.createElement('p');
    efecto.textContent = ui.t[detalle.efecto];
    tarjeta.append(cabecera, efecto);
    lista.append(tarjeta);
  }
}
function pintarExpositor() {
  const id = opciones['coche' + pilotoExpositor];
  const datos = COCHES[id].conduccion;
  const numero = new Intl.NumberFormat(opciones.idioma, { maximumFractionDigits: 2 });
  const indiceCoche = Object.keys(COCHES).indexOf(id) + 1;
  $('indice-coche').textContent = String(indiceCoche).padStart(2, '0');
  $('total-coches').textContent = String(Object.keys(COCHES).length).padStart(2, '0');
  $('nombre-expositor').textContent = ui.t[id];
  for (const { campo, dato, unidad, factor, maximo } of estadisticasExpositor) {
    const valor = datos[campo];
    $(dato + '-expositor').textContent = numero.format(valor * factor) + ' ' + unidad;
    $('barra-' + dato).style.setProperty('--proporcion', valor / maximo);
  }
  const selector = 'coche' + pilotoExpositor;
  $('coche1').hidden = pilotoExpositor !== '1';
  $('coche2').hidden = pilotoExpositor !== '2';
  const etiqueta = $('etiqueta-coche');
  etiqueta.htmlFor = selector;
  etiqueta.dataset.i18n = opciones.modo === '1' ? 'vehiculoMenu' : 'cocheJ' + pilotoExpositor;
  etiqueta.textContent = ui.t[etiqueta.dataset.i18n];
  document.querySelectorAll('[data-i18n-titulo]').forEach((boton) => {
    const texto = ui.t[boton.dataset.i18nTitulo];
    boton.setAttribute('aria-label', texto);
    boton.title = texto;
  });
  $('rasgo-expositor').textContent = ui.t[id + 'Perfil'];
  $('expositor').dataset.jugador = pilotoExpositor;
  document.querySelectorAll('[data-expositor-jugador]').forEach((boton) => {
    boton.setAttribute('aria-pressed', String(boton.dataset.expositorJugador === pilotoExpositor));
  });
  if (expositor) expositor.mostrar(id, basesCoche[id]);
}
function claveRecord(trazado, vueltas) {
  return (
    'race-circuit-record:manual-v1:solo:' +
    trazado.id +
    ':' +
    vueltas +
    ':' +
    (opciones.objetos ? 'objetos' : 'libre')
  );
}
function leerRecord(trazado) {
  try {
    return leerMarca(localStorage, claveRecord(trazado, numeroVueltas(trazado)));
  } catch {
    return null;
  }
}
function pintarMarcaMenu() {
  const e = $('marca-menu');
  e.hidden = opciones.modo !== '1';
  const n = leerRecord(PISTAS[opciones.pista].trazado);
  e.textContent = ui.t.record + ': ' + (n === null ? ui.t.sinRecord : formatearTiempo(n));
}

function transformarPuerta(circuito, p) {
  const centro = circuito.localToWorld(new THREE.Vector3(p.x, 0, p.z)),
    n = new THREE.Vector3(p.nx, 0, p.nz).transformDirection(circuito.matrixWorld);
  const l = Math.hypot(p.nx, p.nz),
    borde = circuito.localToWorld(
      new THREE.Vector3(p.x - ((p.nz / l) * p.ancho) / 2, 0, p.z + ((p.nx / l) * p.ancho) / 2),
    );
  return {
    x: centro.x,
    z: centro.z,
    nx: n.x,
    nz: n.z,
    ancho: 2 * Math.hypot(borde.x - centro.x, borde.z - centro.z),
  };
}
function configurarTrazado(circuito, trazado) {
  const puertas = [...trazado.controles, trazado.meta].map((p) => transformarPuerta(circuito, p));
  const p = circuito.localToWorld(new THREE.Vector3(...trazado.salida.posicion)),
    r = (trazado.salida.rumboGrados * Math.PI) / 180;
  const d = new THREE.Vector3(-Math.sin(r), 0, -Math.cos(r)).transformDirection(
    circuito.matrixWorld,
  );
  const salidaBase = { x: p.x, z: p.z, rumbo: Math.atan2(-d.x, -d.z) };
  return { puertas, salidaBase };
}
function apta(e, huella, asfalto = false) {
  if (limite && !limite.contiene(e.x, e.z, e.rumbo, huella)) return false;
  if (terreno.alturaEn(e.x, e.z) === null) return false;
  if (asfalto && terreno.tipoEn(e.x, e.z) !== 'asfalto') return false;
  return !opciones.objetos || !objetos.rocas.some((r) => r.modelo.visible && circuloContraCoche(e, huella, r));
}
function buscarPosicion(pose, j, desplazamiento = 0) {
  const c = Math.cos(pose.rumbo),
    s = Math.sin(pose.rumbo);
  for (const lado of [desplazamiento, 0, desplazamiento + 1, desplazamiento - 1])
    for (const avance of [0, -1, 1, -2, 2]) {
      const e = {
        x: pose.x + lado * c - avance * s,
        z: pose.z - lado * s - avance * c,
        rumbo: pose.rumbo,
      };
      if (apta(e, j.vehiculo.huella, true)) return e;
    }
  const segura = limite?.salidaSegura([pose.x, 0, pose.z], pose.rumbo, j.vehiculo.huella);
  if (segura) return { x: segura[0], z: segura[2], rumbo: pose.rumbo };
  throw new Error('No se encuentra una posición válida de salida.');
}
function colocar(j, pose) {
  j.estado = crearEstado([pose.x, 0, pose.z], (pose.rumbo * 180) / Math.PI);
  j.camaraInmediata = true;
  j.vehiculo.reiniciarRuedas();
  j.distanciaFrame = 0;
  j.trompo = 0;
  reiniciarDerrape(j.derrape);
  const y = terreno.alturaEn(pose.x, pose.z);
  fisica.colocar(j, pose, (y ?? 0) + 0.015);
  j.vehiculo.actor.position.set(pose.x, (y ?? 0) + 0.015, pose.z);
  j.vehiculo.actor.rotation.y = pose.rumbo;
  reiniciarNitro(j.nitro, j.estado);
}
function liberarJugadores() {
  for (const j of jugadores) {
    fisica.quitarCoche(j);
    escena.remove(j.vehiculo.actor, j.sombra);
    j.sombra.geometry.dispose();
    j.sombra.material.dispose();
    j.vehiculo.actor.traverse((m) => {
      if (m.isMesh)
        for (const mat of Array.isArray(m.material) ? m.material : [m.material]) mat.dispose();
    });
  }
  jugadores = [];
}

// Sombra de contacto compartida, también visible con el ambiente neón.
const lienzo = document.createElement('canvas');
lienzo.width = lienzo.height = 64;
const ctx = lienzo.getContext('2d');
const degradado = ctx.createRadialGradient(32, 32, 8, 32, 32, 32);
degradado.addColorStop(0, '#fff');
degradado.addColorStop(1, '#ffffff00');
ctx.fillStyle = degradado;
ctx.fillRect(0, 0, 64, 64);
const contacto = new THREE.CanvasTexture(lienzo);

function prepararJugadores() {
  efectosDerrape.limpiar();
  liberarJugadores();
  const n = Number(opciones.modo);
  for (let i = 0; i < n; i++) {
    const coche = opciones['coche' + (i + 1)],
      definicion = COCHES[coche],
      conjunto = clonarConjuntoCoche(basesCoche[coche]),
      color = AJUSTES.colores[i];
    const pintura = !definicion.materialPintura || (i === 1 && coche === opciones.coche1)
      ? AJUSTES.pinturas[i] : null;
    prepararCoche(conjunto, pintura, definicion.materialPintura);
    pistaActiva.iluminarCoche?.(conjunto.modelo, escena);
    const vehiculo = crearVehiculo(conjunto.modelo, definicion.ajustes, conjunto);
    vehiculo.actor.name = 'Jugador_' + (i + 1);
    escena.add(vehiculo.actor);
    const sombra = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.8),
      new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.42,
        map: contacto,
        depthWrite: false,
      }),
    );
    sombra.rotation.x = -Math.PI / 2;
    escena.add(sombra);
    const j = {
      id: i + 1,
      esBot: false,
      color,
      coche,
      acelerador: 0,
      definicion,
      cespedConfig: { ...pistaActiva.cesped, ...definicion.cesped },
      vehiculo,
      sombra,
      camara: new THREE.PerspectiveCamera(65, 1, 0.05, 2500),
      objetivoSuave: new THREE.Vector3(),
      nitro: crearNitro(nitroVisual.zonas, pistaActiva.nitro),
      carrera: crearCarrera(puertas, numeroVueltas(pistaActiva.trazado), 0),
      puntos: vehiculo.ruedas.map((r) => ({ x: r.centro.x, z: r.centro.z })),
      penalizacionSalida: 0,
      aturdimiento: 0,
      recuperando: 0,
      fantasma: 0,
      trompo: 0,
      derrape: crearDerrape(CONFIG.derrape, definicion.derrape),
      cesped: 0,
      nieve: pistaActiva.ambienteFijo === 'alpino',
      hielo: false,
      malSentido: false,
      golpe: 0,
      distanciaFrame: 0,
    };
    if (j.puntos.length !== Object.keys(definicion.ajustes.ruedas).length)
      j.puntos = [-1, 1].flatMap((x) =>
        [-1, 1].map((z) => ({
          x: x * vehiculo.huella.semiancho * 0.85,
          z: z * vehiculo.huella.semilargo * 0.65,
        })),
      );
    const pose = buscarPosicion(
      i === 0 && salidaPrueba ? salidaPrueba : salidaBase,
      j,
      n === 2 ? (i === 0 ? -1 : 1) * (pistaActiva.trazado.salida.separacion ?? 1.5) : 0,
    );
    j.fisica = fisica.crearCoche(j);
    colocar(j, pose);
    j.ultimoPunto = { ...pose };
    jugadores.push(j);
    diagnosticos.push(...vehiculo.avisos.map((x) => 'J' + j.id + ': ' + x));
  }
  redimensionar();
}

function limpiarFantasma() {
  grabacionFantasma = null;
  if (!cocheFantasma) return;
  escena.remove(cocheFantasma.vehiculo.actor);
  cocheFantasma.material.dispose();
  cocheFantasma = null;
}

function rumboVisible(j) {
  const giro = j.trompo > 0 ? (1 - j.trompo / AJUSTES.duracionPlatano) * Math.PI * 2 : 0;
  return j.estado.rumbo + giro;
}

function prepararFantasma(piloto) {
  if (jugadores.length !== 1 || salidaPrueba) return;
  const clave = claveFantasma(claveRecord(pistaActiva.trazado, piloto.carrera.vueltas));
  if (!modoTest && !modoTutorial) {
    grabacionFantasma = crearGrabacion();
    grabacionFantasma.clave = clave;
    grabacionFantasma.tomarPose = () => ({
      ...piloto.estado,
      y: (terreno.alturaEn(piloto.estado.x, piloto.estado.z, piloto.estado.y) ?? 0) + 0.015,
      rumbo: rumboVisible(piloto),
    });
    grabarPose(grabacionFantasma, 0, grabacionFantasma.tomarPose);
  }
  if (!opciones.fantasma) return;
  let datos;
  try {
    datos = leerFantasma(localStorage, clave);
  } catch {
    return;
  }
  if (!datos || !Object.hasOwn(COCHES, datos.coche)) return;

  const conjunto = clonarConjuntoCoche(basesCoche[datos.coche]);
  const material = new THREE.MeshStandardMaterial({
    color: 0x7adffa,
    emissive: 0x164653,
    roughness: 0.6,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
  });
  const descartados = new Set();
  conjunto.modelo.traverse((objeto) => {
    if (!objeto.isMesh) return;
    for (const anterior of Array.isArray(objeto.material) ? objeto.material : [objeto.material])
      descartados.add(anterior);
    objeto.material = material;
  });
  descartados.forEach((anterior) => anterior.dispose());
  const vehiculo = crearVehiculo(conjunto.modelo, COCHES[datos.coche].ajustes, conjunto);
  vehiculo.actor.name = 'FantasmaPersonal';
  vehiculo.actor.visible = false;
  escena.add(vehiculo.actor);
  cocheFantasma = { datos, vehiculo, material, posicionado: false };
}

function pintarFantasma() {
  if (!cocheFantasma) return;
  const piloto = jugadores[0];
  const { datos, vehiculo } = cocheFantasma;
  const pose = partida.fase === 'corriendo' || (partida.fase === 'pausa' && partida.previa === 'corriendo')
    ? poseFantasma(datos, piloto.carrera.tiempo) : null;
  if (!pose) {
    vehiculo.actor.visible = false;
    return;
  }
  const { x, y, z, rumbo, direccion } = pose;
  const dx = x - vehiculo.actor.position.x, dz = z - vehiculo.actor.position.z;
  const distancia = cocheFantasma.posicionado && Math.hypot(dx, dz) < 6
    ? -dx * Math.sin(rumbo) - dz * Math.cos(rumbo) : 0;
  vehiculo.actor.position.set(x, y, z);
  orientarSobrePista(vehiculo.actor, rumbo, terreno.superficieEn(x, z, y)?.normal);
  vehiculo.actualizarRuedas(distancia, direccion);
  // Desvanece el coche fantasma al solaparse con el jugador.
  const separacion = Math.hypot(x - piloto.estado.x, z - piloto.estado.z);
  cocheFantasma.material.opacity = 0.38 * THREE.MathUtils.clamp((separacion - 1.4) / 3, 0, 1);
  vehiculo.actor.visible = cocheFantasma.material.opacity > 0;
  cocheFantasma.posicionado = true;
}

function prepararSonidoCarrera() {
  audio.activar(opciones.sonido).then((disponible) => {
    if (opciones.sonido && !disponible) mensaje(ui.t.noSonido);
  });
}

function iniciarPartida() {
  if (!listo || iniciando || bloquearSalidaLocal(jugadores, partida.fase)) return;
  const retomarTutorial = modoTutorial && partida.fase === 'resultado' && tutorialGuiaActiva;
  iniciando = true;
  detenerRadioMenu();
  audio.detener();
  for (const id of ['empezar', 'revancha', 'reiniciar']) $(id).disabled = true;
  try {
    leerOpciones();
    limpiarFantasma();
    $('controles-menu').open = false;
    $('ajustes-carrera').open = false;
    partida = {
      fase: 'cuenta',
      cuenta: modoTutorial ? 0 : pistaActiva.trazado.cuentaAtras,
      previa: 'corriendo',
      ganador: null,
      inspeccion: false,
    };
    orbit.enabled = false;
    acumulador = 0;
    ultimoInstante = undefined;
    const aceleradoresPulsados = [...teclas].filter(t => t === 'KeyW' || t === 'ArrowUp');
    teclas.clear();
    for (const t of aceleradoresPulsados) teclas.add(t);
    $('cuenta-texto').textContent = String(Math.ceil(partida.cuenta));
    segundoCuenta = 0;
    recordAnterior = leerRecord(pistaActiva.trazado);
    nuevoRecord = false;
    if (!retomarTutorial) {
      tutorialPaso = modoTutorial ? 0 : -1;
      tutorialGuiaActiva = modoTutorial;
      tutorialConsejoFinalVisto = false;
      tutorialAvisosPendientes = [];
      tutorialAvisosProgramados = new Set();
      tutorialAvisosMostrados = new Set();
    }
    tutorialEsperandoAccion = false;
    tutorialAccionPendiente = false;
    tutorialDemoraPausa = 0;
    tutorialAvisoActual = null;
    document.querySelector('.resultado-tarjeta').classList.remove('ganador');
    objetos.grupo.visible = opciones.objetos;
    fisica.activarObjetos(opciones.objetos);
    objetos.reiniciar();
    compartidas = nitroVisual.zonas.map((p) => ({ ...p, recarga: 0 }));
    nitroVisual.actualizar({ zonas: compartidas });
    ambiente.cambiar();
    prepararJugadores();
    prepararFantasma(jugadores[0]);
    pintarPantallas();
    for (const t of aceleradoresPulsados) comprobarSalida(t);
    redimensionar();
    $('escena').focus({ preventScroll: true });
    if (!modoTutorial) prepararSonidoCarrera();
    if (partida.fase === 'cuenta') {
      if (partida.cuenta <= 0) salida();
      pintarPantallas();
    }
  } catch (error) {
    console.error(error);
    limpiarFantasma();
    partida.fase = 'menu';
    mensaje(ui.t.error);
    pintarPantallas();
    reproducirRadioMenu();
  } finally {
    iniciando = false;
    for (const id of ['empezar', 'revancha', 'reiniciar']) $(id).disabled = false;
  }
}
function salida() {
  partida.fase = 'corriendo';
  jugadores.forEach((j) => iniciarCarrera(j.carrera));
  audio.efecto('salida');
  mensaje(ui.t.juega);
  if (tutorialGuiaActiva && !tutorialConsejoFinalVisto) {
    pausar();
  } else {
    pintarPantallas();
  }
}
function pausar() {
  if (!['corriendo', 'cuenta'].includes(partida.fase)) return;
  partida.previa = partida.fase;
  jugadores.forEach((j) => cancelarDerrape(j.derrape));
  partida.fase = 'pausa';
  teclas.clear();
  audio.actualizar([], false);
  pintarPantallas();
}
function continuar() {
  if (partida.fase !== 'pausa') return;
  partida.fase = partida.previa;
  partida.inspeccion = false;
  orbit.enabled = false;
  jugadores.forEach((j) => (j.camaraInmediata = true));
  ultimoInstante = undefined;
  teclas.clear();
  $('escena').focus({ preventScroll: true });
  prepararSonidoCarrera();
  pintarPantallas();
}
function continuarTutorial() {
  if (partida.fase !== 'pausa') return;
  if (modoTutorial && tutorialGuiaActiva) {
    if (tutorialAvisoActual) {
      tutorialAvisosMostrados.add(tutorialAvisoActual);
      tutorialAvisoActual = null;
      terminarSiTutorialCompleto();
      continuar();
      mostrarAvisoTutorialPendiente();
      return;
    }
    if (tutorialPaso === ui.t.tutorialPasos.length - 1) {
      tutorialEsperandoAccion = false;
      tutorialConsejoFinalVisto = true;
      terminarSiTutorialCompleto();
    } else {
      tutorialEsperandoAccion = true;
    }
  }
  continuar();
  mostrarAvisoTutorialPendiente();
}
function marcarAccionTutorial(accion) {
  if (
    modoTutorial &&
    tutorialGuiaActiva &&
    tutorialEsperandoAccion &&
    objetivosTutorial[tutorialPaso] === accion &&
    !tutorialAccionPendiente
  ) {
    tutorialAccionPendiente = true;
    tutorialDemoraPausa = accion === 'miniturbo' ? 0.75 : 0;
  }
}
function programarAvisoTutorial(clave, demora = 0) {
  if (
    !modoTutorial ||
    !tutorialGuiaActiva ||
    !avisosTutorial.includes(clave) ||
    tutorialAvisosProgramados.has(clave)
  ) return;
  tutorialAvisosProgramados.add(clave);
  tutorialAvisosPendientes.push({ clave, demora });
}
function mostrarAvisoTutorialPendiente(dt = 0) {
  if (
    partida.fase !== 'corriendo' ||
    !tutorialGuiaActiva ||
    tutorialAvisoActual ||
    tutorialAvisosPendientes.length === 0
  ) return;
  const siguiente = tutorialAvisosPendientes[0];
  siguiente.demora = Math.max(0, siguiente.demora - dt);
  if (siguiente.demora > 0 || tutorialAccionPendiente) return;
  tutorialAvisosPendientes.shift();
  tutorialAvisoActual = siguiente.clave;
  pausar();
}
function terminarSiTutorialCompleto() {
  if (
    tutorialGuiaActiva &&
    tutorialConsejoFinalVisto &&
    tutorialAvisosPendientes.length === 0 &&
    tutorialAvisosMostrados.size === avisosTutorial.length
  ) {
    tutorialGuiaActiva = false;
    if (!modoTest) {
      try {
        localStorage.setItem(CLAVE_ACCESO_TUTORIAL, 'completed');
      } catch (error) {
        console.error(error);
        mensaje(ui.t.tutorialProgresoError);
      }
    }
  }
}
function alternarPausa() {
  if (partida.fase === 'pausa') continuarTutorial();
  else pausar();
}
function volverMenu() {
  if (bloquearSalidaLocal(jugadores, partida.fase)) return;
  if (modoTutorial) {
    const pagina = tutorialGuiaActiva ? './index.html' : './jugar.html';
    const destino = new URL(pagina, location.href);
    destino.searchParams.set('lang', opciones.idioma);
    location.assign(destino);
    return;
  }
  limpiarFantasma();
  salidaPrueba = null;
  partida.fase = 'menu';
  partida.inspeccion = false;
  tutorialPaso = -1;
  tutorialGuiaActiva = false;
  tutorialEsperandoAccion = false;
  tutorialAccionPendiente = false;
  tutorialDemoraPausa = 0;
  tutorialAvisoActual = null;
  tutorialConsejoFinalVisto = false;
  tutorialAvisosPendientes = [];
  tutorialAvisosProgramados = new Set();
  tutorialAvisosMostrados = new Set();
  if (orbit) orbit.enabled = false;
  teclas.clear();
  $('mensaje').textContent = '';
  audio.detener();
  pintarPantallas();
  reproducirRadioMenu();
}
function verCircuito() {
  if (partida.fase !== 'pausa') return;
  partida.inspeccion = true;
  orbit.enabled = true;
  const caja = terreno.caja,
    centro = caja.getCenter(new THREE.Vector3()),
    distancia = Math.max(caja.max.x - caja.min.x, caja.max.z - caja.min.z) * 0.8;
  const vista = pistaActiva.vista;
  inspeccionCamara.fov = vista?.fov ?? 65;
  if (vista) {
    orbit.target.copy(circuito.localToWorld(new THREE.Vector3(...vista.objetivo)));
    inspeccionCamara.position.copy(circuito.localToWorld(new THREE.Vector3(...vista.posicion)));
  } else {
    orbit.target.copy(centro);
    inspeccionCamara.position.set(centro.x, caja.max.y + distancia, centro.z + distancia * 0.6);
  }
  orbit.update();
  if (!bloquearSalidaLocal(jugadores, partida.fase)) mensaje(ui.t.ajustarInicio);
  redimensionar();
  pintarPantallas();
}
function recuperar(id) {
  if (partida.fase !== 'corriendo') return;
  const j = jugadores.find((p) => p.id === id);
  if (!j || j.carrera.fase === 'terminada' || j.aturdimiento > 0 || j.recuperando > 0 || j.penalizacionSalida > 0) return;
  const pose = buscarPosicion(j.ultimoPunto, j, jugadores.length === 2 ? (id === 1 ? -1 : 1) : 0);
  colocar(j, pose);
  if (grabacionFantasma) grabacionFantasma.salto = true;
  j.carrera.controlOmitido = false;
  if (j.carrera.control === 0) j.carrera.salioDeParrilla = false;
  j.recuperando = AJUSTES.recuperacionSegundos;
  j.fantasma = AJUSTES.inmunidadRecuperacion;
  audio.efecto('recuperar');
}

function comprobarSalida(codigo) {
  if (partida.fase !== 'cuenta' || Math.ceil(partida.cuenta) <= 1) return;
  const j = codigo === 'KeyW' ? jugadores[0]
    : codigo === 'ArrowUp' ? jugadores[jugadores.length - 1] : null;
  if (j) j.penalizacionSalida = AJUSTES.penalizacionSalidaSegundos;
}

function entradaJugador(j) {
  const flechas = { ArrowUp: 'KeyW', ArrowDown: 'KeyS', ArrowLeft: 'KeyA', ArrowRight: 'KeyD' };
  const e = new Set(),
    mapa =
      j.id === 1
        ? {
            KeyW: 'KeyW',
            KeyS: 'KeyS',
            KeyA: 'KeyA',
            KeyD: 'KeyD',
            ...(jugadores.length === 1 ? flechas : {}),
          }
        : flechas;
  for (const [fisica, logica] of Object.entries(mapa)) if (teclas.has(fisica)) e.add(logica);
  if (teclas.has(j.id === 1 ? 'ShiftLeft' : 'ShiftRight')) e.add('Derrape');
  if (j.trompo > 0) return new Set();
  if (e.has('KeyS')) e.delete('KeyW');
  else if ((j.nitro.restante > 0 || j.derrape.impulso > 0) && j.estado.velocidad >= 0) e.add('KeyW');
  return e;
}
function guardarControl(j, puerta) {
  const largo = Math.hypot(puerta.nx, puerta.nz);
  const nx = puerta.nx / largo,
    nz = puerta.nz / largo;
  const pose = { x: puerta.x + nx * 2, z: puerta.z + nz * 2, rumbo: Math.atan2(-nx, -nz) };
  j.ultimoPunto = buscarPosicion(pose, j);
  audio.efecto('control');
}
function retirarCocheTerminado(j) {
  j.estado.velocidad = 0;
  j.nitro.restante = 0;
  reiniciarDerrape(j.derrape);
  j.distanciaFrame = 0;
  j.vehiculo.actor.visible = false;
  j.sombra.visible = false;
  fisica.quitarCoche(j);
}

function cambiarMarchaAutomatica(j, velocidadMaxima) {
  const cambio = j.estado.cambio;
  const velocidadKmh = Math.abs(j.estado.velocidad) * 3.6;
  const limiteActual = MARCHAS[cambio.marcha - 1] * velocidadMaxima / 120 * 3.6;
  let salto = 0;
  if (cambio.marcha < MARCHAS.length && velocidadKmh >= limiteActual * 0.9) {
    salto = 1;
  } else if (cambio.marcha > 1) {
    const limiteAnterior = MARCHAS[cambio.marcha - 2] * velocidadMaxima / 120 * 3.6;
    if (velocidadKmh < limiteAnterior * 0.65) salto = -1;
  }
  if (salto && cambiarMarcha(j.estado, salto)) audio.efecto('marcha');
}

function paso(dt) {
  if (partida.fase !== 'corriendo') return;
  compartidas.forEach((z) => (z.recarga = Math.max(0, z.recarga - dt)));
  objetos.actualizar(dt);
  for (const j of jugadores) {
    if (j.carrera.fase === 'terminada') continue;
    j.anterior = { x: j.estado.x, z: j.estado.z, rumbo: j.estado.rumbo };
    j.avance = 0;
    j.golpe = Math.max(0, j.golpe - dt);
    j.fantasma = Math.max(0, j.fantasma - dt);
    j.recuperando = Math.max(0, j.recuperando - dt);
    j.trompo = Math.max(0, j.trompo - dt);
    j.cesped = terreno.porcentajeCesped(j.estado, j.puntos);
    const hieloAnterior = j.hielo,
      suelo = terreno.superficieEn(j.estado.x, j.estado.z, j.estado.y);
    j.hielo = suelo?.hielo ?? false;
    if (modoTutorial && tutorialGuiaActiva && j.id === 1 && j.hielo && !hieloAnterior)
      programarAvisoTutorial('hielo');
    if (
      modoTutorial &&
      tutorialGuiaActiva &&
      j.id === 1 &&
      !tutorialAvisosProgramados.has('obstaculos')
    ) {
      const cercaDeObstaculo = [...objetos.rocas, ...objetos.platanos].some(
        (objeto) => Math.hypot(j.estado.x - objeto.x, j.estado.z - objeto.z) <= 14,
      );
      if (cercaDeObstaculo) programarAvisoTutorial('obstaculos');
    }
    const entrada = entradaJugador(j);
    if (j.id === 1 && tutorialEsperandoAccion) {
      if (Math.abs(j.estado.velocidad) > 0.5 && (entrada.has('KeyA') || entrada.has('KeyD')))
        marcarAccionTutorial('girar');
      if (entrada.has('KeyS')) marcarAccionTutorial('frenar');
    }
    const inmovil = j.recuperando > 0 || j.penalizacionSalida > 0 || j.aturdimiento > 0;
    j.acelerador = !inmovil && entrada.has('KeyW')
      ? 1
      : !inmovil && entrada.has('KeyS') && j.estado.velocidad < 0
        ? 0.55
        : 0;
    const eventoDerrape = actualizarDerrape(j.derrape, entrada, j.estado, dt, {
      bloqueado: inmovil || j.golpe > 0 || j.trompo > 0,
      fueraPista: j.cesped > 0,
    });
    if (eventoDerrape.iniciado) audio.efecto('derrape');
    if (eventoDerrape.miniturbo) {
      audio.efecto('miniturbo');
      if (j.id === 1) marcarAccionTutorial('miniturbo');
    }
    const mejorada = ajustarConduccion(j.definicion.conduccion, j.estado.velocidad, j.nitro);
    const conMiniturbo = ajustarConduccionDerrape(mejorada, j.derrape);
    const ajustes = conduccionEnTerreno(conMiniturbo, j.cespedConfig, j.cesped);
    if (modoTutorial) cambiarMarchaAutomatica(j, ajustes.velocidadMaxima);
    j.limiteHud = j.estado.velocidad < 0
      ? ajustes.velocidadMarchaAtras
      : limiteMarcha(j.estado, ajustes.velocidadMaxima);
    j.aturdimiento = Math.max(0, j.aturdimiento - dt);
    fisica.conducir(j, entrada, ajustes, (suelo?.y ?? 0) + .015, inmovil);
    j.penalizacionSalida = Math.max(0, j.penalizacionSalida - dt);
  }
  fisica.paso((a, b) => {
    if (a) cancelarDerrape(a.derrape);
    if (b) cancelarDerrape(b.derrape);
    if (a?.golpe || b?.golpe) return;
    audio.efecto('golpe');
    if (a) a.golpe = .6;
    if (b) b.golpe = .6;
  }, j => {
    j.aturdimiento = AJUSTES.aturdimientoRocaSegundos;
    j.trompo = 0;
    j.nitro.restante = 0;
    cancelarDerrape(j.derrape);
    audio.efecto('golpe');
  });
  for (const j of jugadores) {
    if (j.carrera.fase === 'terminada') continue;
    j.avance = fisica.leer(j, CONFIG.limites.activo ? limite : null, terreno);
    if (j.id === 1 && tutorialEsperandoAccion && tutorialPaso === 0 && j.estado.velocidad >= 2)
      marcarAccionTutorial('acelerar');
    j.distanciaFrame += j.avance;
    if (j.aturdimiento > 0) continue;
    const nitroActivado = actualizarNitro(
      j.nitro,
      j.anterior,
      { ...j.estado, avance: j.avance },
      dt,
      (x, z) => terreno.tipoEn(x, z, j.estado.y) === 'asfalto',
      compartidas,
    );
    if (nitroActivado) {
      audio.efecto('nitro');
      if (modoTutorial && j.id === 1) programarAvisoTutorial('nitro', 0.75);
    }
    if (opciones.objetos && j.fantasma === 0 && j.trompo === 0) {
      const b = fisica.platanoEn(j);
      if (b) {
        b.recarga = AJUSTES.recargaPlatano;
        b.modelo.visible = false;
        j.trompo = AJUSTES.duracionPlatano;
        j.estado.velocidad *= 0.45;
        j.nitro.restante = 0;
        cancelarDerrape(j.derrape);
        audio.efecto('platano');
      }
    }
  }
  for (const j of jugadores) {
    if (j.carrera.fase === 'terminada') continue;
    const control = j.carrera.control,
      vueltas = j.carrera.vueltasCompletadas;
    const terminado = actualizarCarrera(
      j.carrera,
      j.anterior,
      { ...j.estado, avance: j.avance },
      dt,
      (x, z) => terreno.tipoEn(x, z, j.estado.y) === 'asfalto',
    );
    if (modoTutorial && j.id === 1 && control === 0 && j.carrera.control !== 0)
      programarAvisoTutorial('checkpoint');
    if (grabacionFantasma)
      grabarPose(grabacionFantasma, j.carrera.tiempo, grabacionFantasma.tomarPose, terminado);
    if (terminado) {
      retirarCocheTerminado(j);
      continue;
    }
    if (j.carrera.control !== control || j.carrera.vueltasCompletadas !== vueltas)
      guardarControl(j, puertas[(j.carrera.control + puertas.length - 1) % puertas.length]);
    const siguiente = puertas[j.carrera.control],
      dot = -Math.sin(j.estado.rumbo) * siguiente.nx - Math.cos(j.estado.rumbo) * siguiente.nz;
    const distanciaControl = Math.hypot(j.estado.x - siguiente.x, j.estado.z - siguiente.z);
    const radioAviso = pistaActiva.trazado.radioAvisoSentido ?? Infinity;
    j.malSentido = j.estado.velocidad > 2 && distanciaControl <= radioAviso && dot < -0.55;
  }
  if (tutorialAccionPendiente && tutorialEsperandoAccion) {
    tutorialDemoraPausa = Math.max(0, tutorialDemoraPausa - dt);
    if (tutorialDemoraPausa === 0) {
      tutorialAccionPendiente = false;
      tutorialEsperandoAccion = false;
      tutorialPaso = Math.min(tutorialPaso + 1, ui.t.tutorialPasos.length - 1);
      pausar();
    }
  }
  if (localesFinalizados(jugadores)) {
    const ganador = resolverGanador(jugadores);
    partida.ganador = ganador;
    partida.fase = 'resultado';
    if (jugadores.length === 1 && !salidaPrueba && !modoTest && !modoTutorial) {
      try {
        nuevoRecord = guardarMarca(
          localStorage,
          claveRecord(pistaActiva.trazado, jugadores[0].carrera.vueltas),
          jugadores[0].carrera.tiempo,
        ).mejorado;
      } catch {}
    }
    if (grabacionFantasma) {
      const piloto = jugadores[0];
      try {
        guardarFantasma(localStorage, grabacionFantasma.clave, grabacionFantasma, piloto.coche, piloto.carrera.tiempo);
      } catch {
        // El almacenamiento puede estar desactivado.
      }
    }
    limpiarFantasma();
    audio.efecto('victoria');
    mostrarResultados();
    pintarPantallas();
  } else {
    mostrarAvisoTutorialPendiente(dt);
  }
}

const vertical = new THREE.Vector3(0, 1, 0);
function orientarSobrePista(actor, rumbo, normal) {
  if (normal) {
    actor.quaternion.setFromUnitVectors(vertical, normal);
    actor.rotateY(rumbo);
  } else {
    actor.rotation.set(0, rumbo, 0);
  }
}

function actualizarVisuales(dt) {
  for (const j of jugadores) {
    if (j.carrera.fase === 'terminada') continue;
    const suelo = terreno.superficieEn(j.estado.x, j.estado.z, j.estado.y);
    const y = suelo?.y ?? j.vehiculo.actor.position.y - 0.015;
    j.vehiculo.actor.position.set(j.estado.x, y + 0.015, j.estado.z);
    orientarSobrePista(j.vehiculo.actor, rumboVisible(j), suelo?.normal);
    if (j.definicion.inclinacionMaxima) {
      const volante = j.estado.direccion / THREE.MathUtils.degToRad(j.definicion.conduccion.giroMaximoGrados);
      const velocidad = Math.min(1, Math.abs(j.estado.velocidad) / 8);
      j.vehiculo.actor.rotateZ(volante * velocidad * j.definicion.inclinacionMaxima);
    }
    j.vehiculo.actor.visible = j.fantasma === 0 || Math.floor(performance.now() / 120) % 2 === 0;
    j.vehiculo.actualizarRuedas(j.distanciaFrame, j.estado.direccion);
    j.distanciaFrame = 0;
    j.sombra.position.set(j.estado.x, y + 0.025, j.estado.z);
    j.sombra.scale.set(1, 1.6, 1);
    orientarSobrePista(j.sombra, j.estado.rumbo, suelo?.normal);
    j.sombra.rotateX(-Math.PI / 2);
    const normal = suelo?.normal;
    const pendiente = normal
      ? (normal.x * Math.sin(j.estado.rumbo) + normal.z * Math.cos(j.estado.rumbo)) / normal.y
      : 0;
    const conImpulso = j.nitro.restante > 0 || j.derrape.impulso > 0;
    const extra = conImpulso ? 1.12 : 1;
    const camara = j.definicion.camara ?? CONFIG.camara;
    const destino = new THREE.Vector3(
      j.estado.x + Math.sin(j.estado.rumbo) * camara.distancia * extra,
      y + camara.altura - pendiente * camara.distancia * extra,
      j.estado.z + Math.cos(j.estado.rumbo) * camara.distancia * extra,
    );
    const objetivo = new THREE.Vector3(
      j.estado.x - Math.sin(j.estado.rumbo) * camara.mirarDelante,
      y + 0.8 + pendiente * camara.mirarDelante,
      j.estado.z - Math.cos(j.estado.rumbo) * camara.mirarDelante,
    );
    const t = j.camaraInmediata ? 1 : 1 - Math.exp(-camara.suavidad * dt);
    j.camara.position.lerp(destino, t);
    j.objetivoSuave.lerp(objetivo, t);
    j.camara.lookAt(j.objetivoSuave);
    j.camaraInmediata = false;
    j.camara.fov += ((conImpulso ? 72 : 65) - j.camara.fov) * (1 - Math.exp(-4 * dt));
  }
  pintarFantasma();
  efectosDerrape.actualizar(jugadores, dt, terreno.alturaEn);
  nitroVisual?.actualizar({ zonas: compartidas });
  senales?.actualizar(jugadores.filter((j) => j.carrera.fase !== 'terminada'));
  ui.pintar(jugadores);
  audio.actualizar(jugadores, ['cuenta', 'corriendo'].includes(partida.fase));
}
function cuadro(delta) {
  if (!listo) return;
  if (partida.fase === 'cuenta') {
    const anterior = partida.cuenta;
    partida.cuenta = Math.max(0, partida.cuenta - delta);
    const segundo = Math.ceil(partida.cuenta);
    if (segundo !== segundoCuenta && segundo > 0) {
      segundoCuenta = segundo;
      audio.efecto('cuenta');
    }
    $('cuenta-texto').textContent = String(Math.max(1, segundo));
    if (partida.cuenta === 0) {
      salida();
      delta = Math.max(0, delta - anterior);
    }
  }
  if (partida.fase === 'corriendo') {
    // El crono avanza solo con la física simulada: un tirón de renderizado no penaliza al piloto.
    acumulador += Math.min(delta, 0.25);
    while (acumulador >= AJUSTES.pasoFisica && partida.fase === 'corriendo') {
      paso(AJUSTES.pasoFisica);
      acumulador -= AJUSTES.pasoFisica;
    }
  }
  actualizarVisuales(Math.min(delta, 0.1));
  if (performance.now() > mensajeHasta) $('mensaje').textContent = '';
}

function redimensionar() {
  ancho = Math.max(1, $('escena').clientWidth);
  alto = Math.max(1, $('escena').clientHeight);
  if (renderer) renderer.setSize(ancho, alto, false);
  pantallas = dividirPantallas(ancho, alto, jugadores.length || 1, opciones.division);
  ui.crearHuds(jugadores, pantallas, minimapa);
  document.body.classList.toggle('dos-jugadores', jugadores.length === 2);
  const separador = $('separador');
  document.body.dataset.division = opciones.division;
  if (pantallas.length === 2) {
    const segunda = pantallas[1];
    separador.style.cssText = opciones.division === 'vertical'
      ? `left:${segunda.left - 1}px;top:0;width:2px;height:100%`
      : `left:0;top:${segunda.top - 1}px;width:100%;height:2px`;
  }
  inspeccionCamara.aspect = ancho / alto;
  inspeccionCamara.updateProjectionMatrix();
  ui.pintar(jugadores);
}
function dibujar() {
  if (!renderer) return;
  const neon = pistaActiva?.ambienteFijo === 'neon',
    dividido = jugadores.length === 2 && !partida.inspeccion,
    wNeon = dividido ? Math.max(...pantallas.map((p) => p.w)) : ancho,
    hNeon = dividido ? Math.max(...pantallas.map((p) => p.h)) : alto;
  renderer.toneMapping = neon ? THREE.NeutralToneMapping : THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = neon ? 1 : 0.95;
  function dibujarVista(camara, x, y, w, h) {
    if (neon && renderNeon) {
      renderNeon.dibujar(escena, camara, { x, y, w, h }, wNeon, hNeon);
    } else {
      renderer.setViewport(x, y, w, h);
      renderer.setScissor(x, y, w, h);
      renderer.render(escena, camara);
    }
  }
  renderer.setScissorTest(true);
  if (!jugadores.length || partida.inspeccion) {
    if (partida.inspeccion) orbit.update();
    ambiente?.seguir(orbit.target);
    dibujarVista(inspeccionCamara, 0, 0, ancho, alto);
  } else
    jugadores.forEach((j, i) => {
      const p = pantallas[i];
      j.camara.aspect = p.w / p.h;
      j.camara.updateProjectionMatrix();
      ambiente.seguir(j.vehiculo.actor.position);
      dibujarVista(j.camara, p.x, p.y, p.w, p.h);
    });
  renderer.setScissorTest(false);
}
function pintarPantallas() {
  const menu = partida.fase === 'menu',
    pausa = partida.fase === 'pausa',
    resultado = partida.fase === 'resultado';
  $('pantalla-menu').hidden = !menu;
  document.body.classList.toggle('en-menu', menu);
  $('pantalla-pausa').hidden = !pausa || partida.inspeccion;
  $('pantalla-resultados').hidden = !resultado;
  $('cuenta').hidden = partida.fase !== 'cuenta';
  $('huds').hidden = menu || resultado || partida.inspeccion;
  document.body.classList.toggle('en-pista', !menu && !resultado && !pausa && !partida.inspeccion);
  $('separador').hidden = menu || resultado || partida.inspeccion || jugadores.length !== 2;
  $('ayuda-teclas').hidden = menu || resultado || partida.inspeccion;
  const salidaBloqueada = bloquearSalidaLocal(jugadores, partida.fase);
  $('menu').hidden = salidaBloqueada;
  document.querySelector('.barra .marca').hidden = salidaBloqueada;
  $('reiniciar').hidden = salidaBloqueada;
  $('salir-pausa').hidden = salidaBloqueada;
  $('ayuda-teclas').querySelector('span').textContent = salidaBloqueada ? ui.t.atajosSinReinicio : ui.t.atajos;
  $('pausa').textContent = pausa ? ui.t.continuar : ui.t.pausa;
  const avisoTutorial = tutorialAvisoActual
    ? ui.t.tutorialAvisos[tutorialAvisoActual]
    : null;
  const mostrarTutorial = Boolean(
    pausa &&
    modoTutorial &&
    tutorialGuiaActiva &&
    (avisoTutorial || (tutorialPaso >= 0 && (!tutorialConsejoFinalVisto || tutorialEsperandoAccion))),
  );
  $('tutorial-instruccion').hidden = !mostrarTutorial;
  $('pausa-titulo').hidden = mostrarTutorial;
  $('pausa-ayuda').hidden = mostrarTutorial;
  if (mostrarTutorial) {
    const paso = avisoTutorial ?? ui.t.tutorialPasos[tutorialPaso],
      ultimo = !avisoTutorial && tutorialPaso === ui.t.tutorialPasos.length - 1,
      claveBoton = avisoTutorial
      ? 'tutorialContinuar'
      : ultimo
        ? 'tutorialPracticar'
        : tutorialPaso === 0 && !tutorialEsperandoAccion
          ? 'tutorialEmpezar'
          : 'tutorialContinuar';
    $('tutorial-progreso').textContent = avisoTutorial
      ? ui.t.tutorialConsejo
      : ui.t.tutorialNumero
        .replace('{paso}', String(tutorialPaso + 1))
        .replace('{total}', String(ui.t.tutorialPasos.length));
    $('tutorial-titulo').textContent = paso.titulo;
    $('tutorial-texto').textContent = paso.texto;
    $('continuar').dataset.i18n = claveBoton;
    $('continuar').textContent = ui.t[claveBoton];
  } else {
    $('continuar').dataset.i18n = 'continuar';
    $('continuar').textContent = ui.t.continuar;
  }
  $('audio').setAttribute('aria-pressed', String(opciones.sonido));
  $('estado-global').textContent = menu
    ? nombrePista()
    : pausa
      ? ui.t.enPausa
      : jugadores.length === 2
        ? 'J1 × J2'
        : 'TIME TRIAL';
  pintarMarcaMenu();
}
function nombrePista() {
  return $('pista').querySelector(':checked + .segmento .nombre-circuito').textContent;
}

function mostrarResultados() {
  const t = ui.t;
  const multi = jugadores.length === 2;
  const comparacion = !multi && !salidaPrueba && !modoTest && !modoTutorial;
  const diferencia = comparacion && recordAnterior !== null
    ? Math.floor(jugadores[0].carrera.tiempo * 1000) - Math.floor(recordAnterior * 1000)
    : null;
  const estado = $('subtitulo-resultado');
  const numero = new Intl.NumberFormat(opciones.idioma, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  $('titulo-resultado').textContent = multi
    ? partida.ganador === 'empate' ? t.empate : t.gana + ' J' + partida.ganador
    : t.completada;
  $('pista-resultado').textContent = nombrePista();
  let resumen = multi ? '' : !comparacion ? t.entrenamiento : nuevoRecord ? t.nuevoRecord : '';
  let claveRevancha = 'otraCarrera';
  if (modoTutorial && tutorialGuiaActiva) {
    const pendientes = avisosTutorial
      .filter((clave) => !tutorialAvisosMostrados.has(clave))
      .map((clave) => t.tutorialObjetivos[clave]);
    if (!tutorialConsejoFinalVisto) pendientes.unshift(t.tutorialPasos[tutorialPaso].titulo);
    const lista = new Intl.ListFormat(opciones.idioma).format(pendientes);
    resumen = t.tutorialPendientes.replace('{lista}', lista);
    claveRevancha = 'tutorialRetomar';
  } else if (modoTutorial) {
    resumen = t.tutorialCompletado;
  }
  $('revancha').dataset.i18n = claveRevancha;
  $('revancha').textContent = t[claveRevancha];
  estado.replaceChildren();
  if (resumen) estado.append(resumen);
  if (diferencia !== null) {
    const delta = document.createElement('strong');
    delta.className = 'delta-record';
    delta.dataset.mejora = String(diferencia < 0);
    const signo = diferencia < 0 ? '−' : diferencia > 0 ? '+' : '';
    delta.textContent = signo + numero.format(Math.abs(diferencia) / 1000) + ' s · ' + t.frenteRecord;
    estado.append(delta);
  }
  estado.hidden = !estado.childNodes.length;

  $('mensaje').textContent = '';
  const contenedor = $('resultados');
  contenedor.replaceChildren();
  contenedor.dataset.multi = String(multi);
  // Mostrar primero al ganador, conservando el orden de los pilotos si empatan.
  const clasificados = [...jugadores].sort((a, b) => a.carrera.tiempo - b.carrera.tiempo);
  for (const [posicion, j] of clasificados.entries()) {
    const fila = document.createElement('article');
    const cabecera = document.createElement('div');
    const titulo = document.createElement('h3');
    const total = document.createElement('strong');
    fila.className = 'fila-resultado';
    fila.style.setProperty('--color-piloto', j.color);
    fila.dataset.ganador = String(multi && partida.ganador === j.id);
    cabecera.className = 'resultado-piloto';
    titulo.textContent = (multi ? 'J' + j.id + ' · ' : '') + t[j.coche];
    if (multi) {
      const puesto = document.createElement('span');
      puesto.className = 'puesto-resultado';
      puesto.textContent = partida.ganador === 'empate' ? '=1' : 'P' + (posicion + 1);
      cabecera.append(puesto);
    }
    cabecera.append(titulo);
    total.className = 'tiempo-total';
    total.textContent = formatearTiempo(j.carrera.tiempo);
    const vueltas = document.createElement('ol');
    vueltas.className = 'vueltas-resultado';
    const mejor = j.carrera.tiemposVuelta.indexOf(Math.min(...j.carrera.tiemposVuelta));
    j.carrera.tiemposVuelta.forEach((v, i) => {
      const renglon = document.createElement('li');
      const etiqueta = document.createElement('span');
      const tiempo = document.createElement('strong');
      etiqueta.textContent = t.vuelta + ' ' + (i + 1);
      tiempo.textContent = formatearTiempo(v);
      if (i === mejor && j.carrera.tiemposVuelta.length > 1) {
        const marca = document.createElement('small');
        marca.textContent = t.mejorVuelta;
        etiqueta.append(marca);
        renglon.className = 'vuelta-destacada';
      }
      renglon.append(etiqueta, tiempo);
      vueltas.append(renglon);
    });
    fila.append(cabecera, total, vueltas);
    contenedor.append(fila);
  }
  document.querySelector('.resultado-tarjeta').classList.add('ganador');
}

function enlazar() {
  $('pilotos-expositor').addEventListener('click', (e) => {
    const boton = e.target.closest('[data-expositor-jugador]');
    if (!boton) return;
    pilotoExpositor = boton.dataset.expositorJugador;
    pintarExpositor();
  });
  const controles = $('controles-menu');
  const ajustes = $('ajustes-carrera');
  let aperturaTemporal = false;
  controles.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || controles.open) return;
    aperturaTemporal = controles.open = true;
  });
  controles.addEventListener('pointerleave', () => {
    if (aperturaTemporal) controles.open = false;
    aperturaTemporal = false;
  });
  controles.querySelector('summary').addEventListener('click', (e) => {
    if (!aperturaTemporal || !controles.open) return;
    e.preventDefault();
    aperturaTemporal = false;
  });
  document.addEventListener('pointerdown', (e) => {
    if (!ajustes.contains(e.target)) ajustes.open = false;
    if (!controles.contains(e.target)) {
      controles.open = false;
      aperturaTemporal = false;
    }
  });
  $('empezar').addEventListener('click', () => iniciarPartida());
  $('revancha').addEventListener('click', () => iniciarPartida());
  $('reiniciar').addEventListener('click', () => iniciarPartida());
  $('pausa').addEventListener('click', alternarPausa);
  $('continuar').addEventListener('click', continuarTutorial);
  $('vista').addEventListener('click', verCircuito);
  for (const id of ['menu', 'salir-pausa', 'salir-resultados'])
    $(id).addEventListener('click', volverMenu);
  $('huds').addEventListener('click', (e) => {
    const b = e.target.closest('[data-jugador]');
    if (b) recuperar(Number(b.dataset.jugador));
  });
  $('audio').addEventListener('click', () => {
    opciones.sonido = !opciones.sonido;
    $('sonido').checked = opciones.sonido;
    guardarOpciones();
    prepararSonidoCarrera();
    pintarPantallas();
  });
  $('radio-control').addEventListener('click', async () => {
    const reproductor = $('radio-audio');
    if (!radioActiva) {
      radioSilenciada = false;
      reproductor.muted = false;
      await reproducirRadioMenu();
    } else {
      radioSilenciada = !radioSilenciada;
      reproductor.muted = radioSilenciada;
      pintarRadio();
    }
  });
  document.querySelector('.pasos-vehiculo').addEventListener('click', (e) => {
    const boton = e.target.closest('[data-paso-coche]');
    if (!boton) return;
    const selector = $('coche' + pilotoExpositor);
    const total = selector.options.length;
    selector.selectedIndex = (selector.selectedIndex + Number(boton.dataset.pasoCoche) + total) % total;
    selector.dispatchEvent(new Event('change', { bubbles: true }));
  });
  $('pantalla-menu').addEventListener('change', (e) => {
    if (e.target.name === 'vueltas') {
      vueltasPorPista[opciones.pista] ??= {};
      vueltasPorPista[opciones.pista][opciones.modo] = Number(e.target.value);
    }
    if (e.target.id === 'coche1' || e.target.id === 'coche2')
      pilotoExpositor = e.target.id.slice(-1);
    leerOpciones();
    if (e.target.name === 'idioma') ui.traducir(opciones.idioma);
    pintarOpcionesMenu();
    if (e.target.name === 'idioma') {
      pintarPantallas();
    } else {
      if (e.target.name === 'pista') seleccionarPista();
      pintarMarcaMenu();
    }
  });
  window.addEventListener('keydown', (e) => {
    if (partida.fase === 'menu' && e.code === 'Escape') {
      const desplegable = controles.open ? controles : ajustes.open ? ajustes : null;
      if (desplegable) {
        desplegable.open = false;
        aperturaTemporal = false;
        desplegable.querySelector('summary').focus();
        return;
      }
    }
    if (e.target.matches('input,textarea,select,[contenteditable=true]')) return;
    if (
      e.target.closest('button,a,summary') &&
      ['Space', 'Enter'].includes(e.code)
    ) return;
    if (
      [
        'KeyW',
        'KeyA',
        'KeyS',
        'KeyD',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'ShiftLeft',
        'ShiftRight',
        'Space',
        'Enter',
      ].includes(e.code)
    )
      e.preventDefault();
    teclas.add(e.code);
    comprobarSalida(e.code);
    if (e.repeat) return;
    if (!modoTutorial && partida.fase === 'corriendo') {
      const comando = { KeyQ: [0, -1], KeyE: [0, 1], KeyK: [1, -1], KeyL: [1, 1] }[e.code];
      if (comando && jugadores[comando[0]] && jugadores[comando[0]].carrera.fase !== 'terminada' && cambiarMarcha(jugadores[comando[0]].estado, comando[1])) {
        audio.efecto('marcha');
        if (comando[0] === 0) marcarAccionTutorial('cambio');
      }
    }
    if (e.code === 'KeyP' || e.code === 'Escape') alternarPausa();
    if (e.code === 'Space') {
      if (partida.fase === 'menu' || partida.fase === 'resultado') iniciarPartida();
      else if (partida.fase === 'pausa') continuarTutorial();
    }
    if (e.code === 'KeyR' && listo && partida.fase !== 'menu' && !bloquearSalidaLocal(jugadores, partida.fase)) iniciarPartida();
    if (e.code === 'KeyF') recuperar(1);
    if (e.code === 'Enter') recuperar(2);
  });
  window.addEventListener('keyup', (e) => teclas.delete(e.code));
  window.addEventListener('blur', () => {
    teclas.clear();
    pausar();
  });
  document.addEventListener('visibilitychange', () => {
    teclas.clear();
    ultimoInstante = undefined;
    if (document.hidden) pausar();
  });
  window.addEventListener('resize', redimensionar);
  let pulsacion = null;
  $('escena').addEventListener('pointerdown', (e) => {
    pulsacion = { x: e.clientX, y: e.clientY };
  });
  $('escena').addEventListener('pointerup', (e) => {
    if (
      !partida.inspeccion ||
      !e.shiftKey ||
      !pulsacion ||
      Math.hypot(e.clientX - pulsacion.x, e.clientY - pulsacion.y) > 6
    )
      return;
    const rect = $('escena').getBoundingClientRect(),
      r = new THREE.Raycaster();
    r.setFromCamera(
      new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        (-(e.clientY - rect.top) / rect.height) * 2 + 1,
      ),
      inspeccionCamara,
    );
    const p = r.intersectObject(circuito, true)[0]?.point;
    if (!p || terreno.tipoEn(p.x, p.z) !== 'asfalto' || bloquearSalidaLocal(jugadores, partida.fase)) return;
    salidaPrueba = { x: p.x, z: p.z, rumbo: salidaBase.rumbo };
    iniciarPartida();
    mensaje(ui.t.entrenamiento);
  });
}

async function cargarPista(id) {
  const definicion = PISTAS[id];
  const grupo = new THREE.Group();
  grupo.name = 'Pista_' + id;
  const { scene: circuito } = await loader.loadAsync(definicion.modelo);
  if (definicion.ocultar) {
    for (const objeto of [...circuito.children])
      if (definicion.ocultar.test(objeto.name)) circuito.remove(objeto);
  }
  circuito.scale.multiplyScalar(CONFIG.circuito.escala);
  circuito.rotation.y += (CONFIG.circuito.giroGrados * Math.PI) / 180;
  circuito.position.add(new THREE.Vector3(...CONFIG.circuito.posicion));
  grupo.add(circuito);
  circuito.updateWorldMatrix(true, true);

  if (definicion.coloresMateriales) {
    circuito.traverse((objeto) => {
      if (!objeto.isMesh) return;
      for (const material of Array.isArray(objeto.material) ? objeto.material : [objeto.material]) {
        const color = definicion.coloresMateriales[material.name];
        if (typeof color === 'number' && !material.map && material.color?.getHex() === 0xffffff)
          material.color.setHex(color);
      }
    });
  }
  if (definicion.prefijoArbol)
    agruparDecoracion(circuito, (nombre) => nombre.startsWith(definicion.prefijoArbol));
  if (definicion.agruparDecoracion)
    agruparDecoracion(circuito, (nombre) => definicion.agruparDecoracion.test(nombre));
  const terreno = crearDetectorTerreno(circuito, definicion.cesped);
  if (!terreno.disponible) throw new Error(terreno.avisos.join('\n'));
  const limite = crearLimite(circuito, CONFIG.limites, terreno);
  const { puertas, salidaBase } = configurarTrazado(circuito, definicion.trazado);
  const [nitroVisual, objetos] = await Promise.all([
    crearZonasNitro(loader, circuito, terreno, grupo, definicion.nitro),
    crearObjetos(loader, circuito, terreno, grupo, definicion.obstaculos),
  ]);
  objetos.grupo.traverse((m) => {
    if (m.isMesh && !m.material.transparent) m.castShadow = true;
  });
  const senales = crearSenales(puertas, terreno, grupo);
  senales.grupo.visible = definicion.trazado.mostrarControles;
  const minimapa = crearMinimapa(circuito, puertas, definicion.cesped.nombresAsfalto);
  const ambiente = crearAmbiente(escena, circuito, grupo, definicion.ambientes, definicion.ambienteFijo);
  const iluminarCoche = definicion.ambienteFijo === 'neon'
    ? prepararCiudadNeon(circuito, renderer, definicion.trazado.salida.posicion)
    : null;
  return {
    ...definicion, grupo, circuito, terreno, limite, puertas, salidaBase,
    nitroVisual, objetos, senales, minimapa, ambiente, iluminarCoche,
  };
}

function mostrarEstadoCarga(estado) {
  listo = estado === 'listo';
  const boton = $('empezar');
  boton.disabled = !listo;
  boton.dataset.i18n = estado === 'cargando'
    ? 'cargando'
    : estado === 'listo' && modoTutorial ? 'empezarTutorial' : 'empezar';
  boton.textContent = ui.t[boton.dataset.i18n];
  $('estado-carga').hidden = listo;
  $('diagnostico').hidden = estado !== 'error';
  $('estado-carga').dataset.i18n = estado;
  $('estado-carga').textContent = ui.t[estado];
}

function mostrarErrorCarga(error) {
  console.error(error);
  mostrarEstadoCarga('error');
  $('lista-modelos').textContent = String(error.stack || error);
  $('diagnostico').open = true;
}

async function seleccionarPista() {
  if (!fisica) return;
  const id = opciones.pista;
  const solicitud = ++solicitudPista;
  mostrarEstadoCarga('cargando');
  try {
    if (!pistasCargadas.has(id)) {
      pistasCargadas.set(id, cargarPista(id).catch((error) => {
        pistasCargadas.delete(id);
        throw error;
      }));
    }
    const pista = await pistasCargadas.get(id);
    if (solicitud !== solicitudPista) return;

    pista.ambiente.cambiar();
    if (pistaActiva !== pista) {
      liberarJugadores();
      if (pistaActiva) escena.remove(pistaActiva.grupo);
      pistaActiva = pista;
      ({ circuito, terreno, limite, puertas, salidaBase, nitroVisual, objetos, senales, ambiente, minimapa } = pista);
      salidaPrueba = null;
      escena.add(pista.grupo);
      fisica.instalarObjetos(objetos, terreno);
      objetos.reiniciar();
      objetos.grupo.visible = opciones.objetos;
      fisica.activarObjetos(opciones.objetos);
      compartidas = nitroVisual.zonas.map((p) => ({ ...p, recarga: 0 }));
      diagnosticos = [...nitroVisual.avisos, ...objetos.avisos];
      prepararJugadores();
      actualizarVisuales(0);
    }
    // Precarga los materiales antes de habilitar la salida.
    dibujar();
    mostrarEstadoCarga('listo');
    $('lista-modelos').textContent =
      'Coches:\n' +
      Object.entries(COCHES)
        .map(([id, definicion]) => '  ' + id + ': ' + (definicion.modelos.modelo ?? definicion.modelos.chasis))
        .join('\n') +
      '\nCircuito: ' + pista.modelo +
      '\nNitro: ' + pista.nitro.modelo +
      '\n' +
      (diagnosticos.length ? diagnosticos.join('\n') : 'OK · GLB / ruedas / terreno / controles');
    if (diagnosticos.length) {
      $('diagnostico').hidden = false;
      $('diagnostico').open = true;
    }
    pintarPantallas();
  } catch (error) {
    if (solicitud === solicitudPista) mostrarErrorCarga(error);
  }
}

async function inicializar() {
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: $('escena'),
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    if (renderer.extensions.has('EXT_color_buffer_float')) renderNeon = crearRenderNeon(renderer);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    orbit = new OrbitControls(inspeccionCamara, $('escena'));
    orbit.enabled = false;
    orbit.enableDamping = true;
    orbit.maxPolarAngle = Math.PI * 0.49;
    $('escena').tabIndex = 0;
    try {
      expositor = crearExpositor($('coche-expositor'), $('aviso-expositor'), {
        rotacionInteractiva: true,
        escenarioCircuito: true,
      });
      expositor.ambientar(opciones.pista);
    } catch {
      $('aviso-expositor').dataset.i18n = 'expositorNoDisponible';
      $('aviso-expositor').textContent = ui.t.expositorNoDisponible;
    }
    enlazar();
    reproducirRadioMenu();
    redimensionar();
    renderer.setAnimationLoop((instante) => {
      if (document.hidden) return;
      if (partida.fase === 'menu') {
        expositor?.dibujar(instante);
        return;
      }
      const dt = ultimoInstante === undefined ? 0 : Math.max(0, (instante - ultimoInstante) / 1000);
      ultimoInstante = instante;
      cuadro(dt);
      dibujar();
    });
    mostrarEstadoCarga('cargando');
    loader = new GLTFLoader();
    const [coches, mundoFisico] = await Promise.all([
      Promise.all(
        Object.entries(COCHES).map(async ([id, definicion]) =>
          [id, await cargarConjuntoCoche(loader, definicion.modelos, definicion.ajustes)],
        ),
      ),
      crearFisica(AJUSTES.pasoFisica),
    ]);
    basesCoche = Object.fromEntries(coches);
    pintarExpositor();
    fisica = mundoFisico;
    await seleccionarPista();
    if (modoTutorial) iniciarPartida();
  } catch (error) {
    mostrarErrorCarga(error);
  }
}

if (modoTest)
  globalThis.__raceTest = {
    get listo() {
      return listo;
    },
    get jugadores() {
      return jugadores;
    },
    get partida() {
      return partida;
    },
    get objetos() {
      return objetos;
    },
    get terreno() {
      return terreno;
    },
    get circuito() {
      return circuito;
    },
    get compartidas() {
      return compartidas;
    },
    get renderer() {
      return renderer;
    },
    get escena() {
      return escena;
    },
    get opciones() {
      return opciones;
    },
    teclas,
    iniciar: iniciarPartida,
    pausar,
    continuar,
    recuperar,
    menu: volverMenu,
    sincronizarPrueba() {
      for (const j of jugadores) {
        const p = j.fisica.cuerpo.translation(), q = j.fisica.cuerpo.rotation();
        if (Math.hypot(p.x - j.estado.x, p.z - j.estado.z) > .0001 ||
            Math.abs(Math.sin((2 * Math.atan2(q.y, q.w) - j.estado.rumbo) / 2)) > .0001)
          fisica.colocar(j, j.estado, (terreno.alturaEn(j.estado.x, j.estado.z) ?? 0) + .015);
      }
    },
    detenerRAF() {
      renderer.setAnimationLoop(null);
    },
    avanzar(dt) {
      cuadro(dt);
      dibujar();
    },
    simular(segundos) {
      this.sincronizarPrueba();
      const n = Math.round(segundos * 120);
      for (let i = 0; i < n; i++) cuadro(1 / 120);
      dibujar();
    },
    dibujar,
  };
inicializar();
