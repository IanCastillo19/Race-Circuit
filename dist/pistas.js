import { AJUSTES } from './ajustes-juego.js';
import { TRAZADO } from './carrera.js';
import { CONFIG } from './config.js';
import { MEJORAS } from './nitro.js';

export const PISTAS = {
  prototipo: {
    modelo: CONFIG.modelos.circuito,
    trazado: TRAZADO,
    cesped: CONFIG.cesped,
    obstaculos: AJUSTES,
    nitro: MEJORAS,
    ambientes: true,
  },
  'costa-turbo': {
    modelo: './assets/Modelos/Costa_Turbo.glb',
    // El export incluye objetos de la colección de referencia que estaba oculta en Blender.
    ocultar: /^(?:Cylinder\d*|Terreno_Cesped001|Viga_Meta|Bordillo_(?:Derecho|Izquierdo)_Rojo_Blanco)$|^Mar_abierto_/,
    cesped: {
      ...CONFIG.cesped,
      nombresAsfalto: ['Carretera_Dificil'],
      nombresCesped: ['Terreno_Cesped', 'Talud de pista · exterior', 'Talud de pista · interior'],
    },
    trazado: {
      id: 'costa-turbo-v1',
      vueltas: 3,
      vueltasSolo: 1,
      cuentaAtras: 3,
      mostrarControles: true,
      radioAvisoSentido: 70,
      // La meta y las plazas de salida siguen las guías de la parrilla del GLB.
      salida: { posicion: [2.08, 0, 146.35], rumboGrados: -93.8, separacion: 4.75 },
      controles: [
        { x: 342.1, z: 134.4, nx: 0.65965, nz: -0.75158, ancho: 40.6 },
        { x: 412.3, z: 49.2, nx: -0.33112, nz: -0.94359, ancho: 55.1 },
        { x: 220.8, z: 45.5, nx: -0.84355, nz: -0.53704, ancho: 34.4 },
        { x: 194.4, z: -18.5, nx: 0.50046, nz: -0.86576, ancho: 47.3 },
        { x: 377.1, z: -51.1, nx: 0.42409, nz: -0.90562, ancho: 50.8 },
        { x: 313.3, z: -142.9, nx: -0.78409, nz: -0.62065, ancho: 36.2 },
        { x: 57.8, z: -127.5, nx: -0.64346, nz: -0.76548, ancho: 41.3 },
        { x: -184.4, z: -148.6, nx: -0.74725, nz: 0.66455, ancho: 37.5 },
        { x: -325, z: -51.8, nx: 0.27115, nz: 0.96254, ancho: 57.9 },
        { x: -76.9, z: -36.2, nx: 0.66887, nz: 0.74338, ancho: 40.3 },
        { x: -128.3, z: 37.8, nx: -0.99994, nz: -0.01094, ancho: 30.1 },
        { x: -357.8, z: 68.7, nx: -0.2632, nz: 0.96474, ancho: 58.2 },
        { x: -240.4, z: 154.9, nx: 0.95102, nz: 0.30913, ancho: 31.4 },
      ],
      meta: { x: 13.55, z: 147.11, nx: 0.9978, nz: 0.0663, ancho: 29 },
    },
    obstaculos: {
      ...AJUSTES,
      rocas: [
        { x: 434.4, z: 92.1, radio: 1.15 },
        { x: 134.9, z: 20.5, radio: 1 },
        { x: 377.6, z: -131.2, radio: 1.2 },
        { x: -94.4, z: -147.5, radio: 1.05 },
        { x: -29.5, z: -1.2, radio: 1.1 },
        { x: -370.9, z: 99.1, radio: 1.2 },
      ],
      platanos: [
        { x: 384.9, z: 44.3, radio: 0.85 },
        { x: 220.1, z: -19.6, radio: 0.82 },
        { x: 400.5, z: -86.2, radio: 0.85 },
        { x: 26.5, z: -144.4, radio: 0.9 },
        { x: -226.3, z: -18.4, radio: 0.83 },
        { x: -238.7, z: 35.2, radio: 0.86 },
      ],
    },
    nitro: {
      ...MEJORAS,
      diametroMetros: 6,
      posiciones: [
        { x: 200.7, z: 162, rumboGrados: -69 },
        { x: 312.7, z: 46, rumboGrados: 121 },
        { x: 283.1, z: -35.3, rumboGrados: -78 },
        { x: 182.2, z: -147, rumboGrados: 140 },
        { x: -286.9, z: -108.9, rumboGrados: 159 },
        { x: -65.6, z: -27.1, rumboGrados: -146 },
        { x: -334.5, z: 138.7, rumboGrados: -131 },
      ],
    },
    // Los materiales procedurales del .blend no llevan color base en este GLB.
    coloresMateriales: {
      'Asfalto · carbón': 0x343a3d,
      'Hormigón · piedra de costa': 0xcbb99d,
      'Madera · cálida': 0xb4784e,
      'Césped · olivo': 0x648047,
      'Césped · verde costero': 0x6e8e43,
      'Basalto · pizarra': 0x51534d,
      'Basalto · ocre': 0x706258,
      'Basalto · cálido': 0x594f45,
      'Acantilado · basalto, tierra y estratos': 0x76685a,
    },
    instanciarPalmeras: true,
    ambientes: false,
  },
};

