// Estado y balance del derrape arcade. No depende del DOM ni de Three.js.
const nivelParaCarga = (carga, niveles) => {
  let nivel = 0;
  for (let i = 0; i < niveles.length; i++) if (carga >= niveles[i].carga) nivel = i + 1;
  return nivel;
};

export function crearDerrape(config, ajustes) {
  return {
    config,
    ajustes,
    activo: false,
    carga: 0,
    nivel: 0,
    impulso: 0,
    nivelImpulso: 0,
    tiempoSinGiro: 0,
  };
}

export function reiniciarDerrape(derrape) {
  Object.assign(derrape, {
    activo: false,
    carga: 0,
    nivel: 0,
    impulso: 0,
    nivelImpulso: 0,
    tiempoSinGiro: 0,
  });
}

export function cancelarDerrape(derrape) {
  const estabaActivo = derrape.activo || derrape.carga > 0 || derrape.impulso > 0;
  reiniciarDerrape(derrape);
  return estabaActivo;
}

export function actualizarDerrape(derrape, entrada, estado, dt, condiciones = {}) {
  const resultado = { iniciado: false, miniturbo: false, cancelado: false };
  derrape.impulso = Math.max(0, derrape.impulso - dt);
  if (derrape.impulso === 0) derrape.nivelImpulso = 0;

  const pulsado = entrada.has('Derrape');
  const giro = Number(entrada.has('KeyA')) - Number(entrada.has('KeyD'));
  const velocidad = Math.max(0, estado.velocidad);
  const sinControl =
    condiciones.bloqueado ||
    condiciones.fueraPista ||
    velocidad < derrape.config.velocidadMinima * 0.75;

  if (sinControl) {
    resultado.cancelado = cancelarDerrape(derrape);
    return resultado;
  }

  const puedeEmpezar =
    pulsado &&
    entrada.has('KeyW') &&
    giro !== 0 &&
    velocidad >= derrape.config.velocidadMinima;

  if (puedeEmpezar) {
    resultado.iniciado = !derrape.activo;
    derrape.activo = true;
    derrape.tiempoSinGiro = 0;
    const factorVelocidad = Math.min(1.45, velocidad / derrape.config.velocidadMinima);
    derrape.carga = Math.min(
      derrape.config.cargaMaxima,
      derrape.carga + dt * derrape.ajustes.factorCarga * (0.55 + factorVelocidad * 0.45),
    );
    derrape.nivel = nivelParaCarga(derrape.carga, derrape.config.niveles);
    return resultado;
  }

  if (!derrape.activo) return resultado;

  if (pulsado && giro === 0 && entrada.has('KeyW')) {
    derrape.tiempoSinGiro += dt;
    if (derrape.tiempoSinGiro < derrape.config.toleranciaSinGiro) return resultado;
  }

  if (!pulsado && derrape.nivel > 0) {
    const mejora = derrape.config.niveles[derrape.nivel - 1];
    derrape.impulso = mejora.duracion * derrape.ajustes.factorImpulso;
    derrape.nivelImpulso = derrape.nivel;
    resultado.miniturbo = true;
  } else {
    resultado.cancelado = true;
  }
  derrape.activo = false;
  derrape.tiempoSinGiro = 0;
  derrape.carga = 0;
  derrape.nivel = 0;
  return resultado;
}

export function ajustarConduccionDerrape(base, derrape) {
  if (derrape.impulso <= 0 || derrape.nivelImpulso <= 0) return base;
  const mejora = derrape.config.niveles[derrape.nivelImpulso - 1];
  return {
    ...base,
    velocidadMaxima: base.velocidadMaxima * mejora.factorVelocidad,
    aceleracion: base.aceleracion * mejora.factorAceleracion,
    aceleracionMarchaAtras: base.aceleracionMarchaAtras,
  };
}

export function cargaDerrape(derrape) {
  return Math.min(1, derrape.carga / Math.max(0.001, derrape.config.cargaMaxima));
}

export function colorDerrape(derrape) {
  const nivel = derrape.nivel || derrape.nivelImpulso;
  return nivel ? derrape.config.niveles[nivel - 1].color : '#ffffff66';
}
