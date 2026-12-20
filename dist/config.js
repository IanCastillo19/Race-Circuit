// Rutas ajustadas a los cuatro GLB de tu captura.
// Three.js usa metros en esta base. El coche mira hacia -Z; Y es arriba.
export const CONFIG = {
  modelos: {
    chasis: './assets/Modelos/modelos_prototipos/Chasis.glb',
    ruedasDelanteras: './assets/Modelos/modelos_prototipos/RuedasD.glb',
    ruedasTraseras: './assets/Modelos/modelos_prototipos/RuedasT.glb',
    mustang: './assets/Modelos/modelos_prototipos/mustang_texturizado.glb',
    circuito: './assets/Modelos/modelos_prototipos/Circuito.glb',
  },
  coche: {
    longitudMetros: 4.2, // Ajusta el tamaño de todo el coche de forma uniforme.
    giroModeloGrados: -90, // Corrige el avance lateral. Si queda de culo, usa -90.
    radioRuedaMetros: null, // null = calcular a partir de las ruedas del modelo.
    distanciaEjesMetros: null, // null = calcular entre ruedas delanteras y traseras.
    sentidoRodadura: 1, // Mantén 1 para un coche que mira hacia -Z.
    // Si todas las piezas se exportaron desde la misma escena de Blender,
    // conserva estos ajustes. No recentres cada pieza por separado al exportar.
    piezas: {
      chasis: { posicion: [0, 0, 0], giroGrados: 0, escala: 1 },
      ruedasDelanteras: { posicion: [0, 0, 0], giroGrados: 0, escala: 1 },
      ruedasTraseras: { posicion: [0, 0, 0], giroGrados: 0, escala: 1 },
    },
    ruedas: {
      delanteraIzquierda: 'Rueda_DI',
      delanteraDerecha: 'Rueda_DD',
      traseraIzquierda: 'Rueda_TI',
      traseraDerecha: 'Rueda_TD',
    },
  },
  circuito: {
    escala: 1, // Ejemplo: 0.01 si el circuito está 100 veces más grande.
    giroGrados: 0,
    posicion: [0, 0, 0],
    nombreSuelo: null, // Mejor: nombre de la malla de carretera, p. ej. 'Carretera'.
    seguirAlturaSuelo: true, // Sigue la altura, pero todavía no inclina el coche.
  },
  limites: {
    activo: true,
    nombreZona: null, // null = superficie del circuito. O el nombre de la malla/grupo del terreno permitido.
    margen: 0.1, // Separación adicional del borde, en metros.
    pasoMaximo: 0.2, // Comprueba el recorrido en pasos cortos para no saltar un borde.
    normalMinimaY: 0.55, // Ignora paredes verticales al buscar terreno.
  },
  salida: {
    posicion: [0, 0, 0], // X, Y, Z. Puedes elegirla con Mayús + clic en el circuito.
    rumboGrados: 0, // Orientación inicial del jugador, independiente del GLB.
  },
  conduccion: {
    velocidadMaxima: 120 / 3.6, // m/s: 120 km/h en sexta.
    velocidadMarchaAtras: 5,
    aceleracion: 3,
    aceleracionMarchaAtras: 4,
    frenada: 6,
    desaceleracion: 1.5, // Pérdida de velocidad al soltar W/S.
    giroMaximoGrados: 30,
    respuestaDireccion: 9,
  },
  derrape: {
    velocidadMinima: 40 / 3.6,
    cargaMaxima: 1.05,
    seguimientoRumbo: 0.72,
    toleranciaSinGiro: 0.18,
    niveles: [
      { carga: 0.28, duracion: 1.25, factorVelocidad: 1.18, factorAceleracion: 1.85, color: '#45dfff' },
      { carga: 0.58, duracion: 2, factorVelocidad: 1.26, factorAceleracion: 2.2, color: '#ffd84a' },
      { carga: 0.95, duracion: 3, factorVelocidad: 1.34, factorAceleracion: 2.65, color: '#b66cff' },
    ],
  },
  cesped: {
    activo: true,
    nombresCesped: ['Plane002'], // Malla verde del Circuito.glb actual.
    nombresAsfalto: ['Plane', 'Plane001'], // Carretera y zona de meta; excluye decoración.
    factorVelocidad: 0.4, // Con 4 ruedas fuera: 40 % de la velocidad máxima.
    factorAceleracion: 0.45, // Con 4 ruedas fuera: 45 % de la aceleración.
    factorDesaceleracion: 3, // Más resistencia al soltar el acelerador.
    frenadaExceso: 4, // m/s²: reduce progresivamente el exceso de velocidad.
  },
  camara: {
    distancia: 12,
    altura: 6.5,
    mirarDelante: 4,
    suavidad: 7,
  },
};

const cuatroRuedas = {
  delanteraIzquierda: 'Wheel_FL',
  delanteraDerecha: 'Wheel_FR',
  traseraIzquierda: 'Wheel_RL',
  traseraDerecha: 'Wheel_RR',
};

function vehiculoGLB(archivo, longitudMetros, giroModeloGrados, dosRuedas = false) {
  const ruedas = dosRuedas
    ? { delantera: 'Wheel_F', trasera: 'Wheel_R' }
    : cuatroRuedas;
  return {
    modelos: { modelo: './assets/Modelos/' + archivo + '.glb', objetos: ['Chasis', ...Object.values(ruedas)] },
    ajustes: { ...CONFIG.coche, longitudMetros, giroModeloGrados, piezas: {}, ruedas },
  };
}

// Las velocidades se expresan en m/s en la física y en km/h en el menú.
function prestaciones(kmh, aceleracion, frenada, giroMaximoGrados, respuestaDireccion = 9) {
  return {
    ...CONFIG.conduccion,
    velocidadMaxima: kmh / 3.6,
    aceleracion,
    frenada,
    giroMaximoGrados,
    respuestaDireccion,
  };
}

export const COCHES = {
  clasico: {
    conduccion: CONFIG.conduccion,
    sonidoMotor: {
      cilindros: 4, tono: 1, graves: 0.9, brillo: 0.88, volumen: 0.92, resonancia: 1.2, escapeHz: 640,
      ordenPulso: 1.05, pulsacion: 0.14,
      espectro: [1, 0.42, 0.16, 0.3, 0.11, 0.2, 0.08, 0.12, 0.05, 0.08, 0.035, 0.05],
    },
    masa: 1000,
    modelos: {
      chasis: CONFIG.modelos.chasis,
      ruedasDelanteras: CONFIG.modelos.ruedasDelanteras,
      ruedasTraseras: CONFIG.modelos.ruedasTraseras,
    },
    ajustes: CONFIG.coche,
    derrape: {
      factorGiro: 1.2,
      agarreLateral: 3.2,
      deslizamiento: 0.18,
      factorCarga: 1,
      factorImpulso: 0.96,
    },
  },
  mustang: {
    conduccion: prestaciones(132, 3.35, 5.7, 28),
    sonidoMotor: {
      cilindros: 8, tono: 0.76, graves: 1.42, brillo: 0.72, volumen: 1.1, resonancia: 0.82, escapeHz: 390,
      ordenPulso: 0.72, pulsacion: 0.44,
      espectro: [1, 0.12, 0.58, 0.06, 0.37, 0.04, 0.27, 0.03, 0.19, 0.02, 0.12, 0.01],
    },
    masa: 1500,
    modelos: {
      modelo: CONFIG.modelos.mustang,
      objetos: ['Chasis', 'Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR'],
    },
    ajustes: {
      ...CONFIG.coche,
      giroModeloGrados: 180,
      piezas: {},
      ruedas: {
        delanteraIzquierda: 'Wheel_FL',
        delanteraDerecha: 'Wheel_FR',
        traseraIzquierda: 'Wheel_RL',
        traseraDerecha: 'Wheel_RR',
      },
    },
    derrape: {
      factorGiro: 1.38,
      agarreLateral: 2.15,
      deslizamiento: 0.27,
      factorCarga: 1.18,
      factorImpulso: 1.08,
    },
  },
  moto: {
    ...vehiculoGLB('Moto', 2.45, 0, true),
    conduccion: prestaciones(144, 5.2, 6.6, 15, 12),
    sonidoMotor: {
      cilindros: 2, tono: 1.42, graves: 0.34, brillo: 1.58, volumen: 0.9, resonancia: 1.6, escapeHz: 1250,
      ordenPulso: 2.35, pulsacion: 0.08,
      espectro: [1, 0.58, 0.18, 0.46, 0.12, 0.33, 0.09, 0.26, 0.07, 0.2, 0.05, 0.14],
    },
    masa: 240,
    inclinacionMaxima: 0.30,
    camara: { ...CONFIG.camara, distancia: 9, altura: 4.7 },
    materialPintura: /^Azul deportivo$/,
    derrape: {
      factorGiro: 1.13,
      agarreLateral: 3.8,
      deslizamiento: 0.12,
      factorCarga: 1.08,
      factorImpulso: 0.98,
    },
  },
  monster: {
    ...vehiculoGLB('Monster_Truck', 5.05, 0),
    conduccion: prestaciones(105, 3.9, 5.3, 25, 6),
    sonidoMotor: {
      cilindros: 8, tono: 0.58, graves: 1.72, brillo: 0.52, volumen: 1.14, resonancia: 0.65, escapeHz: 255,
      ordenPulso: 0.48, pulsacion: 0.62,
      espectro: [1, 0.05, 0.62, 0.03, 0.4, 0.02, 0.26, 0.02, 0.16, 0.01, 0.1, 0.01],
    },
    masa: 2400,
    camara: { ...CONFIG.camara, distancia: 14.5, altura: 7.8 },
    materialPintura: /^Pintura Monster$/,
    cesped: { factorVelocidad: 0.72, factorAceleracion: 0.76, factorDesaceleracion: 1.65, frenadaExceso: 2 },
    derrape: {
      factorGiro: 1.08,
      agarreLateral: 2.6,
      deslizamiento: 0.22,
      factorCarga: 0.9,
      factorImpulso: 0.93,
    },
  },
  retro: {
    ...vehiculoGLB('Retro', 4.55, 0),
    conduccion: prestaciones(112, 2.75, 6.3, 32, 8),
    sonidoMotor: {
      cilindros: 4, tono: 1.08, graves: 0.74, brillo: 1.28, volumen: 0.9, resonancia: 1.5, escapeHz: 760,
      ordenPulso: 1.32, pulsacion: 0.32,
      espectro: [1, 0.28, 0.12, 0.5, 0.08, 0.23, 0.42, 0.06, 0.25, 0.32, 0.05, 0.17],
    },
    masa: 1150,
    materialPintura: /^Pintura$/,
    derrape: {
      factorGiro: 1.25,
      agarreLateral: 2.9,
      deslizamiento: 0.21,
      factorCarga: 1.15,
      factorImpulso: 1.07,
    },
  },
  deportivo: {
    ...vehiculoGLB('Deportivo', 4.45, 0),
    conduccion: prestaciones(155, 4.35, 8.2, 26, 10),
    sonidoMotor: {
      cilindros: 6, tono: 1.24, graves: 0.62, brillo: 1.42, volumen: 1.02, resonancia: 1.1, escapeHz: 1050,
      ordenPulso: 2.7, pulsacion: 0.09,
      espectro: [1, 0.32, 0.27, 0.22, 0.18, 0.15, 0.13, 0.11, 0.09, 0.07, 0.055, 0.04],
    },
    masa: 1280,
    materialPintura: /^Pintura_azul$/,
    derrape: {
      factorGiro: 1.15,
      agarreLateral: 4,
      deslizamiento: 0.14,
      factorCarga: 0.9,
      factorImpulso: 1.04,
    },
  },
};
