import { crearIluminacion } from './iluminacion.js';
import { prepararSuperficies } from './materiales.js';
import * as THREE from 'three';

function rocaProvisional() {
  const m = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1, 0),
    new THREE.MeshStandardMaterial({ color: 0x697780, roughness: 1 }),
  );
  m.scale.set(1, 0.8, 0.85);
  m.rotation.set(0.2, 0.5, 0.1);
  return m;
}
function rocaHelada() {
  const roca = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1),
    new THREE.MeshStandardMaterial({ color: 0x28517a, flatShading: true }),
  );
  base.scale.set(1, 0.83, 0.95);
  const hielo = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.94),
    new THREE.MeshStandardMaterial({ color: 0x70d9ff, roughness: 0.22, flatShading: true }),
  );
  hielo.position.y = 0.29;
  hielo.scale.y = 0.73;
  const nieve = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.68),
    new THREE.MeshStandardMaterial({ color: 0xf3fcff, flatShading: true }),
  );
  nieve.position.set(-0.09, 0.74, 0.08);
  nieve.scale.y = 0.41;
  roca.add(base, hielo, nieve);
  return roca;
}

function platanoProvisional() {
  const g = new THREE.Group(),
    amarillo = new THREE.MeshStandardMaterial({ color: 0xffda23, roughness: 0.6 });
  for (let i = 0; i < 3; i++) {
    const angulo = (i * Math.PI * 2) / 3;
    const puntos = [
      new THREE.Vector3(0, 0.65, 0),
      new THREE.Vector3(Math.cos(angulo) * 0.18, 0.4, Math.sin(angulo) * 0.18),
      new THREE.Vector3(Math.cos(angulo) * 0.55, 0.12, Math.sin(angulo) * 0.55),
      new THREE.Vector3(Math.cos(angulo) * 0.65, 0.28, Math.sin(angulo) * 0.65),
    ];
    const curva = new THREE.CatmullRomCurve3(puntos);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 8, 0.12, 5, false), amarillo));
  }
  const tallo = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.12, 0.2, 6),
    new THREE.MeshStandardMaterial({ color: 0x735a26 }),
  );
  tallo.position.y = 0.72;
  g.add(tallo);
  return g;
}
function ajustarModelo(modelo, diametro) {
  const caja = new THREE.Box3().setFromObject(modelo, true),
    size = caja.getSize(new THREE.Vector3());
  if (caja.isEmpty()) throw new Error('Modelo vacío');
  const grupo = new THREE.Group();
  grupo.add(modelo);
  grupo.scale.setScalar(diametro / Math.max(size.x, size.z, 0.01));
  grupo.updateWorldMatrix(true, true);
  caja.setFromObject(grupo, true);
  const c = caja.getCenter(new THREE.Vector3());
  const raiz = new THREE.Group();
  raiz.add(grupo);
  grupo.position.sub(new THREE.Vector3(c.x, caja.min.y, c.z));
  return raiz;
}
export async function crearObjetos(loader, circuito, terreno, escena, ajustes) {
  const grupo = new THREE.Group();
  grupo.name = 'Obstaculos';
  escena.add(grupo);
  const avisos = [],
    rocas = [],
    platanos = [];
  const prototipos = {
    roca: ajustes.rocasHeladas ? rocaHelada() : rocaProvisional(),
    platano: ajustes.platanos.length ? platanoProvisional() : null,
  };
  for (const tipo of ['roca', 'platano']) {
    const nombreModelo = ajustes.modelosDesdeCircuito?.[tipo];
    if (nombreModelo) {
      const fuente = circuito.getObjectByName(nombreModelo);
      if (!fuente) throw new Error(`No existe el modelo de ${tipo} '${nombreModelo}' en el circuito.`);
      prototipos[tipo] = fuente.clone(true);
      const patron = tipo === 'roca' ? /^Roca_\d+$/ : /^Platano_\d+$/;
      circuito.traverse((objeto) => {
        if (patron.test(objeto.name)) objeto.visible = false;
      });
    }
    const ruta = ajustes.modelos[tipo];
    if (!ruta) continue;
    try {
      prototipos[tipo] = (await loader.loadAsync(ruta)).scene;
    } catch (e) {
      avisos.push(tipo + ': ' + ruta + ' · ' + e.message);
    }
  }
  for (const [tipo, lista] of [
    ['roca', ajustes.rocas],
    ['platano', ajustes.platanos],
  ]) {
    for (const [i, p] of lista.entries()) {
      const centro = circuito.localToWorld(new THREE.Vector3(p.x, 0, p.z)),
        y = terreno.alturaEn(centro.x, centro.z);
      if (y === null || terreno.tipoEn(centro.x, centro.z) !== 'asfalto') {
        avisos.push(tipo + ' ' + (i + 1) + ': posición fuera del asfalto.');
        continue;
      }
      const modelo = ajustarModelo(prototipos[tipo].clone(true), p.radio * 2);
      modelo.position.set(centro.x, y + 0.02, centro.z);
      modelo.name = tipo + '_' + i;
      grupo.add(modelo);
      const objeto = { x: centro.x, z: centro.z, radio: p.radio, modelo, recarga: 0 };
      (tipo === 'roca' ? rocas : platanos).push(objeto);
    }
  }
  return {
    grupo,
    rocas,
    platanos,
    avisos,
    reiniciar() {
      for (const roca of rocas) roca.modelo.visible = true;
      platanos.forEach((p) => {
        p.recarga = 0;
        p.modelo.visible = true;
      });
    },
    actualizar(dt) {
      platanos.forEach((p) => {
        p.recarga = Math.max(0, p.recarga - dt);
        p.modelo.visible = p.recarga === 0;
      });
    },
  };
}

export function crearSenales(puertas, terreno, escena) {
  const grupo = new THREE.Group();
  grupo.name = 'Controles';
  escena.add(grupo);
  const carcasa = new THREE.MeshStandardMaterial({ color: 0x152832, roughness: 0.7 });
  const base = new THREE.CylinderGeometry(0.30, 0.43, 0.16, 8);
  const poste = new THREE.CylinderGeometry(0.15, 0.21, 2.45, 8);
  const bandas = new THREE.CylinderGeometry(0.162, 0.19, 0.19, 8);
  const luminaria = new THREE.IcosahedronGeometry(0.24, 1);
  const controles = [];

  puertas.slice(0, -1).forEach((p, indice) => {
    const y = terreno.alturaEn(p.x, p.z);
    if (y === null) return;
    const luz = new THREE.MeshBasicMaterial({ color: 0x53c6ce, toneMapped: false });
    const pintura = new THREE.MeshBasicMaterial({
      color: 0x53c6ce, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide,
    });
    function sobrePista(lateral, avance = 0) {
      const x = p.x - p.nz * lateral + p.nx * avance;
      const z = p.z + p.nx * lateral + p.nz * avance;
      return [x, (terreno.alturaEn(x, z) ?? y) + 0.055, z];
    }

    for (const lado of [-1, 1]) {
      const baliza = new THREE.Group();
      baliza.position.set(...sobrePista(lado * p.ancho / 2));
      for (const [geometria, material, altura] of [
        [base, carcasa, 0.08],
        [poste, carcasa, 1.27],
        [bandas, luz, 0.57],
        [bandas, luz, 1.94],
        [luminaria, luz, 2.58],
      ]) {
        const pieza = new THREE.Mesh(geometria, material);
        pieza.position.y = altura;
        baliza.add(pieza);
      }
      grupo.add(baliza);
    }

    const puntos = [];
    const cantidad = Math.max(5, Math.round(p.ancho / 2.3));
    const paso = p.ancho / cantidad;
    for (let k = 0; k < cantidad; k++) {
      const centro = -p.ancho / 2 + paso * (k + 0.5);
      const izq = centro - paso * 0.31, der = centro + paso * 0.31;
      const a = sobrePista(izq, -0.22), b = sobrePista(der, -0.22);
      const c = sobrePista(der, 0.22), d = sobrePista(izq, 0.22);
      for (const punto of [a, b, d, b, c, d]) puntos.push(...punto);
    }
    const geometriaPintura = new THREE.BufferGeometry();
    geometriaPintura.setAttribute('position', new THREE.Float32BufferAttribute(puntos, 3));
    grupo.add(new THREE.Mesh(geometriaPintura, pintura));

    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#10212f';
    ctx.strokeStyle = '#ffe27f';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(6, 8, 148, 80, 21);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff9ee';
    ctx.font = '800 56px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(indice + 1).padStart(2, '0'), 80, 47);

    const textura = new THREE.CanvasTexture(canvas);
    textura.colorSpace = THREE.SRGBColorSpace;
    const etiqueta = new THREE.Sprite(new THREE.SpriteMaterial({ map: textura, toneMapped: false }));
    etiqueta.position.set(p.x, y + 3.8, p.z);
    etiqueta.scale.set(2.85, 1.71, 1);
    etiqueta.visible = false;
    grupo.add(etiqueta);
    controles.push({ indice, luz, pintura, etiqueta });
  });
  return {
    grupo,
    actualizar(jugadores) {
      for (const { indice, luz, pintura, etiqueta } of controles) {
        const activo = jugadores.some((j) => j.carrera.control === indice);
        const pasado = jugadores.length > 0 && jugadores.every((j) => j.carrera.control > indice);
        const color = activo ? 0xffd36b : pasado ? 0x396b61 : 0x50c5ce;
        luz.color.setHex(color);
        pintura.color.setHex(color);
        pintura.opacity = activo ? 0.83 : pasado ? 0.22 : 0.43;
        etiqueta.visible = activo;
      }
    },
  };
}

export function crearAmbiente(escena, circuito, grupo, ambientes, ambienteFijo) {
  const luz = crearIluminacion(escena, grupo);
  const colores = [],
    bordes = [];
  if (ambientes) circuito.traverse((m) => {
    if (m.isMesh) {
      m.material = Array.isArray(m.material)
        ? m.material.map((x) => x.clone())
        : m.material.clone();
      for (const mat of Array.isArray(m.material) ? m.material : [m.material])
        if (mat.color)
          colores.push({ mat, color: mat.color.clone(), cesped: mat.name === 'Material.012' });
    }
  });
  if (ambientes) circuito.traverse((m) => {
    if (
      m.isMesh &&
      (Array.isArray(m.material) ? m.material : [m.material]).some(
        (mat) => mat.name === 'Material.010',
      )
    ) {
      const linea = new THREE.LineSegments(
        new THREE.EdgesGeometry(m.geometry, 20),
        new THREE.LineBasicMaterial({ color: 0x38d6f2 }),
      );
      linea.position.y = 0.025;
      linea.visible = false;
      m.add(linea);
      bordes.push(linea);
    }
  });
  prepararSuperficies(circuito);
  const fondo = new THREE.Group();
  fondo.name = 'DecoracionExterior';
  grupo.add(fondo);
  for (let i = 0; ambientes && i < 14; i++) {
    const a = (i * Math.PI * 2) / 14;
    const m = new THREE.Mesh(
      new THREE.ConeGeometry(25, 30 + (i % 4) * 8, 6),
      new THREE.MeshStandardMaterial({ color: 0x647d77, roughness: 1 }),
    );
    m.position.set(Math.cos(a) * 205, 8, -35 + Math.sin(a) * 170);
    fondo.add(m);
  }
  function cambiar(tema) {
    const ciudadNeon = ambienteFijo === 'neon',
      noche = ambientes && tema === 'neon',
      nieve = ambienteFijo === 'alpino' || (ambientes && tema === 'alpino');
    luz.cambiar(noche, nieve, ciudadNeon);
    colores.forEach(({ mat, color, cesped }) => {
      mat.color.copy(color);
      if (cesped) mat.color.setHex(noche ? 0x183944 : nieve ? 0xdbedf4 : 0x747c59);
      else if (mat.name === 'Material.010') {
        mat.color.setHex(noche ? 0x2f4666 : nieve ? 0x50545a : 0x65605b);
        if (mat.emissive) mat.emissive.setHex(noche ? 0x071329 : 0x000000);
      }
    });
    bordes.forEach((m) => {
      m.visible = noche;
    });
    fondo.children.forEach((m) =>
      m.material.color.setHex(noche ? 0x242c56 : nieve ? 0xa8becb : 0x697771),
    );
  }
  return { cambiar, seguir: luz.seguir };
}
