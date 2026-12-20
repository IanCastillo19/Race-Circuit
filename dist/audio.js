export function crearAudio() {
  let contexto = null,
    maestro = null,
    motores = [],
    chirridos = [],
    habilitado = false;

  const motorBase = {
    cilindros: 4,
    tono: 1,
    graves: 1,
    brillo: 1,
    volumen: 1,
    resonancia: 1,
    escapeHz: 650,
    ordenPulso: 1,
    pulsacion: 0.1,
    espectro: [1, 0.34, 0.2, 0.24, 0.12, 0.16, 0.08, 0.1, 0.05, 0.07, 0.04, 0.05],
  };
  const ondas = new WeakMap();

  function ondaMotor(perfil) {
    let onda = ondas.get(perfil);
    if (onda) return onda;

    const espectro = perfil.espectro ?? motorBase.espectro,
      real = new Float32Array(espectro.length + 1),
      imaginario = new Float32Array(espectro.length + 1);
    for (let i = 1; i < real.length; i++) imaginario[i] = espectro[i - 1];
    onda = contexto.createPeriodicWave(real, imaginario);
    ondas.set(perfil, onda);
    return onda;
  }

  function crearVozMotor(ruido) {
    const cuerpo = contexto.createOscillator(),
      cuerpoFiltro = contexto.createBiquadFilter(),
      cuerpoGain = contexto.createGain(),
      armonico = contexto.createOscillator(),
      armonicoFiltro = contexto.createBiquadFilter(),
      armonicoGain = contexto.createGain(),
      graves = contexto.createOscillator(),
      gravesFiltro = contexto.createBiquadFilter(),
      gravesGain = contexto.createGain(),
      pulsoMotor = contexto.createOscillator(),
      pulsoGain = contexto.createGain(),
      escape = contexto.createBufferSource(),
      escapeFiltro = contexto.createBiquadFilter(),
      escapeGain = contexto.createGain();

    cuerpo.type = 'sine';
    cuerpoFiltro.type = 'lowpass';
    cuerpoFiltro.Q.value = 1;
    cuerpoGain.gain.value = 0;
    cuerpo.connect(cuerpoFiltro);
    cuerpoFiltro.connect(cuerpoGain);

    armonico.type = 'triangle';
    armonicoFiltro.type = 'bandpass';
    armonicoFiltro.Q.value = 0.75;
    armonicoGain.gain.value = 0;
    armonico.connect(armonicoFiltro);
    armonicoFiltro.connect(armonicoGain);

    graves.type = 'sine';
    gravesFiltro.type = 'lowpass';
    gravesFiltro.frequency.value = 180;
    gravesGain.gain.value = 0;
    graves.connect(gravesFiltro);
    gravesFiltro.connect(gravesGain);

    pulsoMotor.type = 'sine';
    pulsoGain.gain.value = 0;
    pulsoMotor.connect(pulsoGain);
    // Modulate el cuerpo del motor con un pulso de combustión propio de cada vehículo.
    pulsoGain.connect(cuerpoGain.gain);

    escape.buffer = ruido;
    escape.loop = true;
    escapeFiltro.type = 'bandpass';
    escapeFiltro.Q.value = 0.7;
    escapeGain.gain.value = 0;
    escape.connect(escapeFiltro);
    escapeFiltro.connect(escapeGain);

    for (const nodo of [cuerpoGain, armonicoGain, gravesGain, escapeGain]) {
      nodo.connect(maestro);
    }
    cuerpo.start();
    armonico.start();
    graves.start();
    pulsoMotor.start();
    escape.start();

    return {
      cuerpo,
      cuerpoFiltro,
      cuerpoGain,
      armonico,
      armonicoFiltro,
      armonicoGain,
      graves,
      gravesGain,
      pulsoMotor,
      pulsoGain,
      escapeFiltro,
      escapeGain,
      perfil: null,
    };
  }

  async function activar(valor) {
    habilitado = valor;
    try {
      if (valor && !contexto) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return false;
        contexto = new Audio();
        maestro = contexto.createGain();
        maestro.gain.value = 0.2;
        maestro.connect(contexto.destination);

        const ruido = contexto.createBuffer(1, contexto.sampleRate, contexto.sampleRate),
          muestras = ruido.getChannelData(0);
        for (let i = 0; i < muestras.length; i++) muestras[i] = Math.random() * 2 - 1;

        for (let i = 0; i < 2; i++) {
          motores.push(crearVozMotor(ruido));
          const osc = contexto.createOscillator(),
            gain = contexto.createGain();
          osc.type = 'triangle';
          osc.frequency.value = 165;
          gain.gain.value = 0;
          osc.connect(gain);
          gain.connect(maestro);
          osc.start();
          chirridos.push({ osc, gain });
        }
      }
      if (valor && contexto.state === 'suspended') await contexto.resume();
      if (!valor) actualizar([], false);
      return true;
    } catch {
      return false;
    }
  }

  function actualizar(jugadores, corriendo) {
    if (!contexto) return;
    motores.forEach((motor, i) => {
      const jugador = jugadores[i],
        perfil = jugador?.definicion?.sonidoMotor ?? motorBase,
        activo = habilitado
          && corriendo
          && jugador
          && jugador.carrera.fase !== 'terminada'
          && !jugador.estado.cambio.calado,
        rpm = activo ? Math.min(7500, Math.max(700, jugador.estado.cambio.rpm)) : 900,
        acelerador = activo ? Math.min(1, Math.max(0, jugador.acelerador ?? 0)) : 0,
        impulso = activo && (jugador.nitro.restante > 0 || jugador.derrape.impulso > 0) ? 1 : 0,
        volumen = activo ? perfil.volumen : 0,
        subida = rpm / 7500,
        frecuencia = Math.max(24, rpm * perfil.cilindros / 120 * perfil.tono) * (1 + acelerador * 0.08),
        nivelCuerpo = volumen * (0.055 + subida * 0.025 + acelerador * 0.065 + impulso * 0.02),
        tiempo = contexto.currentTime,
        suavidad = 0.045;

      if (motor.perfil !== perfil) {
        motor.cuerpo.setPeriodicWave(ondaMotor(perfil));
        motor.cuerpoFiltro.Q.setTargetAtTime(perfil.resonancia ?? 1, tiempo, 0.1);
        motor.perfil = perfil;
      }

      motor.cuerpo.frequency.setTargetAtTime(frecuencia, tiempo, suavidad);
      motor.armonico.frequency.setTargetAtTime(frecuencia * 2.01, tiempo, suavidad);
      motor.graves.frequency.setTargetAtTime(Math.max(28, frecuencia * 0.5), tiempo, suavidad);
      motor.pulsoMotor.frequency.setTargetAtTime(
        Math.max(4, rpm / 60 * (perfil.ordenPulso ?? 1)),
        tiempo,
        suavidad,
      );
      motor.pulsoGain.gain.setTargetAtTime(
        nivelCuerpo * (perfil.pulsacion ?? 0.1),
        tiempo,
        suavidad,
      );
      motor.cuerpoFiltro.frequency.setTargetAtTime(
        Math.min(contexto.sampleRate * 0.4, (360 + subida * 1900 + acelerador * 850) * perfil.brillo),
        tiempo,
        suavidad,
      );
      motor.armonicoFiltro.frequency.setTargetAtTime(
        Math.min(contexto.sampleRate * 0.45, frecuencia * 2.7),
        tiempo,
        suavidad,
      );
      motor.gravesGain.gain.setTargetAtTime(
        volumen * perfil.graves * (0.03 + subida * 0.014 + acelerador * 0.02 + impulso * 0.012),
        tiempo,
        suavidad,
      );
      motor.cuerpoGain.gain.setTargetAtTime(nivelCuerpo, tiempo, suavidad);
      motor.armonicoGain.gain.setTargetAtTime(
        volumen * perfil.brillo * (0.003 + subida * 0.009 + acelerador * 0.018 + impulso * 0.008),
        tiempo,
        suavidad,
      );
      motor.escapeFiltro.frequency.setTargetAtTime(
        Math.min(contexto.sampleRate * 0.4, perfil.escapeHz * (0.7 + subida * 1.1 + acelerador * 0.55)),
        tiempo,
        suavidad,
      );
      motor.escapeGain.gain.setTargetAtTime(
        volumen * (0.0002 + acelerador * 0.006 + impulso * 0.003),
        tiempo,
        suavidad,
      );
    });

    chirridos.forEach((roce, i) => {
      const jugador = jugadores[i];
      roce.osc.frequency.setTargetAtTime(
        145 + Math.abs(jugador?.estado.velocidad ?? 0) * 3,
        contexto.currentTime,
        0.05,
      );
      roce.gain.gain.setTargetAtTime(
        habilitado && corriendo && jugador?.derrape?.activo ? 0.022 : 0,
        contexto.currentTime,
        0.04,
      );
    });
  }

  function efecto(tipo) {
    if (!contexto || !habilitado) return;
    const frecuencias = {
      marcha: 180,
      cuenta: 500,
      salida: 850,
      control: 740,
      nitro: 1050,
      golpe: 90,
      platano: 230,
      victoria: 990,
      recuperar: 390,
      derrape: 310,
      miniturbo: 1250,
    };
    const osc = contexto.createOscillator(),
      gain = contexto.createGain(),
      ahora = contexto.currentTime;
    osc.type = tipo === 'golpe' || tipo === 'derrape' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(frecuencias[tipo] ?? 440, ahora);
    osc.frequency.exponentialRampToValueAtTime(
      tipo === 'victoria' ? 1480 : Math.max(50, (frecuencias[tipo] ?? 440) * 0.65),
      ahora + 0.2,
    );
    gain.gain.setValueAtTime(0.25, ahora);
    gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.28);
    osc.connect(gain);
    gain.connect(maestro);
    osc.start();
    osc.stop(ahora + 0.3);
  }

  return { activar, actualizar, efecto };
}
