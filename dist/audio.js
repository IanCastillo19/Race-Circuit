import { COCHES } from './config.js';

const EFECTOS = {
  cuenta: 0.21,
  salida: 0.36,
  control: 0.21,
  marcha: 0.22,
  derrape: 0.40,
  miniturbo: 0.37,
  nitro: 0.45,
  golpe: 0.48,
  platano: 0.38,
  recuperar: 0.28,
  victoria: 0.35,
};
const rutaEfecto = (nombre) => './assets/sounds/race/' + nombre + '.wav';
const RUTAS = [
  ...new Set(Object.values(COCHES).map(({ sonidoMotor }) => sonidoMotor.muestra)),
  ...Object.keys(EFECTOS).map(rutaEfecto),
];
const SUAVIDAD = 0.045;

export function crearAudio() {
  let contexto = null,
    mezcla = null,
    motores = [],
    habilitado = false,
    sesion = 0;
  const muestras = new Map(), cargas = new Map(), reproduciendo = new Set(),
    ultimoEfecto = new Map();

  function crearVozMotor() {
    const filtro = contexto.createBiquadFilter(),
      ganancia = contexto.createGain(),
      panorama = contexto.createStereoPanner();
    filtro.type = 'lowpass';
    filtro.Q.value = 0.48;
    ganancia.gain.value = 0;
    filtro.connect(ganancia).connect(panorama).connect(mezcla);
    return { filtro, ganancia, panorama, ruta: null, fuente: null };
  }

  function cargarMuestra(ruta) {
    if (!cargas.has(ruta)) {
      const carga = fetch(ruta)
        .then((respuesta) => {
          if (!respuesta.ok) throw new Error(`No se pudo cargar ${ruta}: ${respuesta.status}`);
          return respuesta.arrayBuffer();
        })
        .then((datos) => contexto.decodeAudioData(datos))
        .then((muestra) => {
          muestras.set(ruta, muestra);
          return muestra;
        })
        .catch((error) => {
          cargas.delete(ruta);
          console.error(error);
          return null;
        });
      cargas.set(ruta, carga);
    }
    return cargas.get(ruta);
  }

  async function activar(valor) {
    habilitado = valor;
    if (!valor) {
      detener();
      return true;
    }
    try {
      if (!contexto) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return false;
        contexto = new Audio();
        mezcla = contexto.createDynamicsCompressor();
        mezcla.threshold.value = -12;
        mezcla.ratio.value = 4;
        mezcla.connect(contexto.destination);
        motores = Array.from({ length: 2 }, crearVozMotor);
      }
      const reanudar = contexto.state === 'running' ? null : contexto.resume();
      const cargasAudio = Promise.all(RUTAS.map(cargarMuestra));
      await reanudar;
      return (await cargasAudio).some(Boolean);
    } catch (error) {
      console.error('No se pudo preparar el audio de la carrera.', error);
      return false;
    }
  }

  function detenerMotor(motor) {
    if (!motor.fuente) return;
    const ahora = contexto.currentTime;
    motor.ganancia.gain.setTargetAtTime(0, ahora, 0.008);
    motor.fuente.stop(ahora + 0.034);
    motor.fuente = null;
  }

  function detener() {
    sesion++;
    ultimoEfecto.clear();
    for (const motor of motores) detenerMotor(motor);
    for (const fuente of reproduciendo) fuente.stop();
    reproduciendo.clear();
  }

  function actualizar(jugadores, enPista) {
    if (!contexto) return;
    const ahora = contexto.currentTime;
    motores.forEach((motor, i) => {
      const jugador = jugadores[i], perfil = jugador?.definicion?.sonidoMotor;
      if (!habilitado || !enPista || !perfil || jugador.carrera.fase === 'terminada' || jugador.estado.cambio.calado) {
        detenerMotor(motor);
        return;
      }

      if (motor.ruta !== perfil.muestra) {
        detenerMotor(motor);
        motor.ruta = perfil.muestra;
      }
      const muestra = muestras.get(perfil.muestra);
      if (!muestra) return;

      const rpm = Math.max(0, Math.min(1, (jugador.estado.cambio.rpm - 750) / 6750)),
        acelerador = Math.max(0, Math.min(1, jugador.acelerador ?? 0)),
        impulso = Number(jugador.nitro.restante > 0 || jugador.derrape.impulso > 0),
        tasa = perfil.tono * (0.65 + rpm * 1.65 + acelerador * 0.09);
      if (!motor.fuente) {
        const fuente = contexto.createBufferSource();
        fuente.buffer = muestra;
        fuente.loop = true;
        fuente.playbackRate.value = tasa;
        fuente.connect(motor.filtro);
        fuente.onended = () => fuente.disconnect();
        fuente.start();
        motor.fuente = fuente;
      }
      motor.fuente.playbackRate.setTargetAtTime(tasa, ahora, SUAVIDAD);
      motor.filtro.frequency.setTargetAtTime(650 + rpm * 2750 + acelerador * 1400, ahora, SUAVIDAD);
      motor.ganancia.gain.setTargetAtTime(
        perfil.volumen * (0.15 + rpm * 0.12 + acelerador * 0.18 + impulso * 0.045),
        ahora,
        SUAVIDAD,
      );
      motor.panorama.pan.setTargetAtTime(jugadores.length === 2 ? (i === 0 ? -0.32 : 0.32) : 0, ahora, SUAVIDAD);
    });
  }

  function efecto(nombre) {
    const volumen = EFECTOS[nombre];
    if (!habilitado || !contexto || !volumen) return;
    const ahora = performance.now();
    if (ahora - (ultimoEfecto.get(nombre) ?? -Infinity) < 120) return;
    ultimoEfecto.set(nombre, ahora);
    const sesionEfecto = sesion;
    cargarMuestra(rutaEfecto(nombre)).then((muestra) => {
      if (!muestra || !habilitado || contexto.state !== 'running' ||
          sesion !== sesionEfecto || performance.now() - ahora > 200) return;
      const fuente = contexto.createBufferSource(), ganancia = contexto.createGain();
      fuente.buffer = muestra;
      ganancia.gain.value = volumen;
      fuente.connect(ganancia).connect(mezcla);
      reproduciendo.add(fuente);
      fuente.onended = () => {
        reproduciendo.delete(fuente);
        fuente.disconnect();
        ganancia.disconnect();
      };
      fuente.start();
    });
  }

  return { activar, actualizar, detener, efecto };
}
