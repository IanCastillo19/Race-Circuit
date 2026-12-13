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
      { carga: 0.28, duracion: 0.85, factorVelocidad: 1.18, factorAceleracion: 1.85, color: '#45dfff' },
      { carga: 0.58, duracion: 1.3, factorVelocidad: 1.26, factorAceleracion: 2.2, color: '#ffd84a' },
      { carga: 0.95, duracion: 1.8, factorVelocidad: 1.34, factorAceleracion: 2.65, color: '#b66cff' },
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

// Cada coche puede ajustar su respuesta de derrape sin cambiar la conducción base.
export const COCHES = {
  clasico: {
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
};
