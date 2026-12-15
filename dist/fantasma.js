
const INTERVALO = 1 / 12;
const CAMPOS = 6;
const MAX_MUESTRAS = 21601; // Media hora a 12 Hz, más la muestra de meta.

export function claveFantasma(claveMarca) {
  return claveMarca.replace('race-circuit-record:', 'race-circuit-fantasma:v1:');
}

export function crearGrabacion() {
  return { muestras: [], salto: false, agotada: false };
}

export function grabarPose(grabacion, tiempo, tomarPose, final = false) {
  if (grabacion.agotada) return;
  const indice = grabacion.muestras.length / CAMPOS;
  if (!final && tiempo + 1e-6 < indice * INTERVALO) return;
  if (indice >= MAX_MUESTRAS) {
    grabacion.agotada = true;
    return;
  }
  const { x, y, z, rumbo, direccion } = tomarPose();
  const angulo = Math.atan2(Math.sin(rumbo), Math.cos(rumbo));
  grabacion.muestras.push(
    Math.round(x * 100), Math.round(y * 100), Math.round(z * 100),
    Math.round(angulo * 1000), Math.round(direccion * 1000), Number(grabacion.salto),
  );
  grabacion.salto = false;
}

export function leerFantasma(storage, clave) {
  try {
    const raw = storage.getItem(clave);
    if (!raw || raw.length > 1500000) return null;
    const dato = JSON.parse(raw);
    const { tiempo, coche, muestras } = dato;
    if (!Number.isFinite(tiempo) || tiempo <= 0 || typeof coche !== 'string' ||
      !Array.isArray(muestras) || muestras.length < CAMPOS * 2 ||
      muestras.length % CAMPOS !== 0 || muestras.length > MAX_MUESTRAS * CAMPOS ||
      !muestras.every(Number.isSafeInteger)) return null;
    return dato;
  } catch {
    return null;
  }
}

export function guardarFantasma(storage, clave, grabacion, coche, tiempo) {
  if (!grabacion || grabacion.agotada || grabacion.muestras.length < CAMPOS * 2 ||
    !Number.isFinite(tiempo) || tiempo <= 0) return false;
  const anterior = leerFantasma(storage, clave);
  if (anterior && anterior.tiempo <= tiempo) return false;
  try {
    storage.setItem(clave, JSON.stringify({ coche, tiempo, muestras: grabacion.muestras }));
    return true;
  } catch {
    return false;
  }
}

export function poseFantasma(datos, tiempo) {
  if (tiempo >= datos.tiempo) return null;
  const { muestras } = datos;
  const ultimo = muestras.length / CAMPOS - 1;
  const indice = Math.max(0, Math.min(ultimo - 1, Math.floor(tiempo / INTERVALO)));
  const inicio = indice * INTERVALO;
  const fin = indice + 1 === ultimo ? datos.tiempo : inicio + INTERVALO;
  const a = indice * CAMPOS;
  const b = a + CAMPOS;
  const t = muestras[b + 5] ? 0 : Math.max(0, Math.min(1, (tiempo - inicio) / (fin - inicio)));
  const mezclar = (i) => muestras[a + i] + (muestras[b + i] - muestras[a + i]) * t;
  const diferencia = (muestras[b + 3] - muestras[a + 3]) / 1000;
  const giro = Math.atan2(Math.sin(diferencia), Math.cos(diferencia));
  return {
    x: mezclar(0) / 100,
    y: mezclar(1) / 100,
    z: mezclar(2) / 100,
    rumbo: muestras[a + 3] / 1000 + giro * t,
    direccion: mezclar(4) / 1000,
  };
}

