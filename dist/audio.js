import { COCHES } from './config.js';

export function crearAudio() {
  let contexto = null,
    maestro = null,
    motores = [],
    habilitado = false,
    promesaMuestras = null;
  const muestrasMotor = new Map(),
    rutasMuestras = [...new Set(Object.values(COCHES).map((coche) => coche.sonidoMotor.muestra))];

  function crearVozMotor() {
    const muestraGain = contexto.createGain();
    muestraGain.gain.value = 0;
    muestraGain.connect(maestro);
    return { muestraGain, muestraRuta: null, muestraFuente: null };
  }

  async function cargarMuestrasMotor() {
    if (!promesaMuestras) {
      const carga = Promise.all(
        rutasMuestras.map(async (ruta) => {
          const respuesta = await fetch(ruta);
          if (!respuesta.ok) throw new Error(`No se pudo cargar ${ruta}: ${respuesta.status}`);
          muestrasMotor.set(ruta, await contexto.decodeAudioData(await respuesta.arrayBuffer()));
        }),
      );
      promesaMuestras = carga.catch((error) => {
        promesaMuestras = null;
        throw error;
      });
    }
    await promesaMuestras;
  }

  function detenerMuestraMotor(motor) {
    if (!motor.muestraFuente) return;
    motor.muestraFuente.stop();
    motor.muestraFuente.disconnect();
    motor.muestraFuente = null;
  }

  async function prepararAudio() {
    if (!contexto) {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Audio) return false;
      contexto = new Audio();
      maestro = contexto.createGain();
      maestro.gain.value = 0.2;
      maestro.connect(contexto.destination);

      motores = Array.from({ length: 2 }, crearVozMotor);
    }
    if (contexto.state === 'suspended') await contexto.resume();
    await cargarMuestrasMotor();
    return true;
  }

  async function activar(valor) {
    habilitado = valor;
    try {
      if (valor && !(await prepararAudio())) {
        habilitado = false;
        return false;
      }
      if (!valor) actualizar([], false);
      return true;
    } catch (error) {
      habilitado = false;
      actualizar([], false);
      console.error('No se pudo preparar el audio de la carrera.', error);
      return false;
    }
  }

  function actualizarMuestraMotor(motor, perfil, activo, subida, acelerador, impulso, tiempo, suavidad) {
    if (!perfil) {
      detenerMuestraMotor(motor);
      motor.muestraRuta = null;
      motor.muestraGain.gain.setTargetAtTime(0, tiempo, suavidad);
      return;
    }

    if (motor.muestraRuta !== perfil.muestra) {
      detenerMuestraMotor(motor);
      motor.muestraRuta = perfil.muestra;
    }

    if (!activo) {
      detenerMuestraMotor(motor);
      motor.muestraGain.gain.setTargetAtTime(0, tiempo, suavidad);
      return;
    }

    const buffer = muestrasMotor.get(perfil.muestra);
    if (!motor.muestraFuente && buffer) {
      motor.muestraFuente = contexto.createBufferSource();
      motor.muestraFuente.buffer = buffer;
      motor.muestraFuente.loop = true;
      motor.muestraFuente.connect(motor.muestraGain);
      motor.muestraFuente.start();
    }
    if (!motor.muestraFuente) return;

    const velocidad = Math.min(
      1.7,
      Math.max(0.7, (0.72 + subida * 0.68 + acelerador * 0.06) * perfil.tono),
    );
    motor.muestraFuente.playbackRate.setTargetAtTime(velocidad, tiempo, suavidad);
    motor.muestraGain.gain.setTargetAtTime(
      perfil.volumen * (0.18 + subida * 0.08 + acelerador * 0.1 + impulso * 0.08),
      tiempo,
      suavidad,
    );
  }

  function actualizar(jugadores, corriendo) {
    if (!contexto) return;
    motores.forEach((motor, i) => {
      const jugador = jugadores[i],
        perfil = jugador?.definicion?.sonidoMotor,
        activo = habilitado
          && corriendo
          && jugador
          && perfil
          && jugador.carrera.fase !== 'terminada'
          && !jugador.estado.cambio.calado,
        rpm = activo ? Math.min(7500, Math.max(700, jugador.estado.cambio.rpm)) : 900,
        acelerador = activo ? Math.min(1, Math.max(0, jugador.acelerador ?? 0)) : 0,
        impulso = activo && (jugador.nitro.restante > 0 || jugador.derrape.impulso > 0) ? 1 : 0,
        subida = rpm / 7500,
        tiempo = contexto.currentTime,
        suavidad = 0.045;
      actualizarMuestraMotor(motor, perfil, activo, subida, acelerador, impulso, tiempo, suavidad);
    });
  }

  function efecto() {}

  return { activar, actualizar, efecto };
}
