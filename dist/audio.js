export function crearAudio() {
  let contexto = null,
    maestro = null,
    motores = [],
    chirridos = [],
    habilitado = false;
  async function activar(valor) {
    habilitado = valor;
    try {
      if (valor && !contexto) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return false;
        contexto = new Audio();
        maestro = contexto.createGain();
        maestro.gain.value = 0.15;
        maestro.connect(contexto.destination);
        for (let i = 0; i < 2; i++) {
          const osc = contexto.createOscillator(),
            gain = contexto.createGain();
          osc.type = 'sawtooth';
          gain.gain.value = 0;
          osc.connect(gain);
          gain.connect(maestro);
          osc.start();
          motores.push({ osc, gain });
          const roce = contexto.createOscillator(),
            roceGain = contexto.createGain();
          roce.type = 'triangle';
          roce.frequency.value = 165;
          roceGain.gain.value = 0;
          roce.connect(roceGain);
          roceGain.connect(maestro);
          roce.start();
          chirridos.push({ osc: roce, gain: roceGain });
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
    jugadores.forEach((j, i) =>
      motores[i]?.osc.frequency.setTargetAtTime(
        35 + j.estado.cambio.rpm * .025,
        contexto.currentTime,
        0.08,
      ),
    );
    motores.forEach((m, i) =>
      m.gain.gain.setTargetAtTime(
        habilitado && corriendo && jugadores[i] && jugadores[i].carrera.fase !== 'terminada' && !jugadores[i].estado.cambio.calado ? 0.035 : 0,
        contexto.currentTime,
        0.06,
      ),
    );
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
