import * as THREE from 'three';

const direccion = new THREE.Vector3(-85, 55, 45);
const cielos = new Map();

// Panorama lineal HDR compartido por el fondo y los reflejos de los materiales PBR.
function cielo(alpino) {
  if (cielos.has(alpino)) return cielos.get(alpino);
  const ancho = 512, alto = 256;
  const datos = new Uint16Array(ancho * alto * 4);
  const horizonte = new THREE.Color(alpino ? 0xc3cfda : 0xc5d1d9);
  const cenit = new THREE.Color(alpino ? 0x426b9b : 0x376ca8);
  const suelo = new THREE.Color(alpino ? 0x929ca6 : 0x645e54);
  const sol = direccion.clone().normalize();
  const nube = new THREE.Color(0xe4e5e3);
  const color = new THREE.Color();
  let i = 0;
  for (let y = 0; y < alto; y++) {
    const latitud = Math.PI * ((y + 0.5) / alto - 0.5);
    const altura = Math.sin(latitud), radio = Math.cos(latitud);
    const base = horizonte.clone().lerp(altura < 0 ? suelo : cenit,
      1 - Math.exp(-Math.abs(altura) * (altura < 0 ? 14 : 10)));
    for (let x = 0; x < ancho; x++) {
      const longitud = Math.PI * 2 * ((x + 0.5) / ancho - 0.5);
      const coseno = altura * sol.y + radio * (Math.cos(longitud) * sol.x + Math.sin(longitud) * sol.z);
      const brillo = 0.34 * Math.exp(12 * (coseno - 1)) + 12 * Math.exp(3500 * (coseno - 1));
      // Bandas de cirros sobre el horizonte. Las frecuencias enteras cierran la panorámica.
      const ondas = Math.sin(longitud * 5 + altura * 14) + 0.5 * Math.sin(longitud * 13);
      const velo = Math.sin(altura * 54 + ondas * 2) + 0.45 * Math.sin(altura * 129 + longitud * 17);
      const nubes = Math.max(0, velo + ondas * 0.6 - 0.65) * Math.exp(-32 * (altura - 0.22) ** 2);
      color.copy(base).lerp(nube, THREE.MathUtils.smoothstep(altura, 0, 0.1) * nubes * 0.23);
      datos[i++] = THREE.DataUtils.toHalfFloat(color.r + brillo);
      datos[i++] = THREE.DataUtils.toHalfFloat(color.g + brillo * 0.88);
      datos[i++] = THREE.DataUtils.toHalfFloat(color.b + brillo * 0.7);
      datos[i++] = THREE.DataUtils.toHalfFloat(1);
    }
  }
  const mapa = new THREE.DataTexture(datos, ancho, alto, THREE.RGBAFormat, THREE.HalfFloatType);
  mapa.mapping = THREE.EquirectangularReflectionMapping;
  mapa.magFilter = mapa.minFilter = THREE.LinearFilter;
  mapa.wrapS = THREE.RepeatWrapping;
  mapa.needsUpdate = true;
  cielos.set(alpino, mapa);
  return mapa;
}

export function crearIluminacion(escena, grupo) {
  const hemisferio = new THREE.HemisphereLight();
  const sol = new THREE.DirectionalLight();
  grupo.add(hemisferio, sol, sol.target);
  sol.position.copy(direccion);
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 220 });
  sol.shadow.camera.updateProjectionMatrix();
  sol.shadow.normalBias = 0.045;
  sol.shadow.bias = -0.00045;
  sol.shadow.radius = 2;

  function cambiar(noche, nieve, ciudadNeon) {
    if (ciudadNeon) {
      escena.background = new THREE.Color(0x363638);
      escena.environment = null;
      escena.fog = null;
      hemisferio.color.setHex(0xaaa6e9);
      hemisferio.groundColor.setHex(0x573765);
      hemisferio.intensity = 0.9;
      sol.color.setHex(0xc9d5ff);
      sol.intensity = 1.15;
      sol.castShadow = false;
      return;
    }
    escena.background = noche ? new THREE.Color(0x11152c) : cielo(nieve);
    escena.environment = noche ? null : escena.background;
    escena.environmentIntensity = nieve ? 0.32 : 0.42;
    escena.fog = new THREE.FogExp2(noche ? 0x11152c : nieve ? 0xc3cfda : 0xc5d1d9,
      noche ? 0.0028 : nieve ? 0.0025 : 0.0022);
    hemisferio.color.setHex(noche ? 0xffffff : 0xd6e4f2);
    hemisferio.groundColor.setHex(noche ? 0x526c47 : nieve ? 0xb7c4d2 : 0x887f73);
    hemisferio.intensity = noche ? 1.8 : 1.05;
    sol.intensity = noche ? 2.6 : nieve ? 2.35 : 3.1;
    sol.color.setHex(noche ? 0xb7d7ff : nieve ? 0xfff6e8 : 0xffebcf);
    sol.castShadow = !noche;
  }

  // Cada vista centra su propio mapa incluso si los pilotos están muy separados.
  function seguir(posicion) {
    sol.target.position.copy(posicion);
    sol.position.copy(posicion).add(direccion);
  }
  return { cambiar, seguir };
}
