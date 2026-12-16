import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { iluminarCiudadNeon } from './luz-neon.js';

const aguaNeon = {
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
  },
  vertexShader: `
    uniform mat4 textureMatrix;
    varying vec4 reflejo;
    varying vec3 mundo;
    void main() {
      mundo = (modelMatrix * vec4(position, 1.0)).xyz;
      reflejo = textureMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec3 color;
    varying vec4 reflejo;
    varying vec3 mundo;
    void main() {
      vec2 uv = reflejo.xy / reflejo.w;
      float oleaje = 0.0016 / (1.0 + length(fwidth(mundo.xz)));
      uv += oleaje * vec2(sin(mundo.z * 0.31 + mundo.x * 0.06),
                          sin(mundo.x * 0.24 - mundo.z * 0.09));
      vec3 vista = normalize(cameraPosition - mundo);
      float fresnel = 0.34 + 0.41 * pow(1.0 - clamp(vista.y, 0.0, 1.0), 3.0);
      vec2 centro = clamp(uv, 0.003, 0.997);
      vec2 du = vec2(0.002, 0.0), dv = vec2(0.0, 0.003);
      vec3 reflejada = texture2D(tDiffuse, centro).rgb * 0.52;
      reflejada += 0.12 * (texture2D(tDiffuse, centro + du).rgb
                         + texture2D(tDiffuse, centro - du).rgb
                         + texture2D(tDiffuse, centro + dv).rgb
                         + texture2D(tDiffuse, centro - dv).rgb);
      gl_FragColor = vec4(color + reflejada * vec3(0.73, 0.82, 1.0) * fresnel, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
};

export function prepararCiudadNeon(circuito, renderer, salida) {
  const agua = circuito.getObjectByName('Agua_de_los_canales');
  if (!agua?.isMesh) throw new Error('El GLB de Ciudad Neón no contiene el agua de los canales.');
  const iluminarCoche = iluminarCiudadNeon(circuito);
  if (!renderer.extensions.has('EXT_color_buffer_float')) return iluminarCoche;

  // El Reflector mira por su eje Z local. El agua del GLB está en el plano XZ.
  agua.geometry.computeBoundingBox();
  const y = agua.geometry.boundingBox.min.y;
  const geometria = agua.geometry.clone().translate(0, -y, 0).rotateX(Math.PI / 2);
  const superficie = new Reflector(geometria, {
    color: 0x131a29,
    textureWidth: 1024,
    textureHeight: 576,
    multisample: 0,
    shader: aguaNeon,
  });
  superficie.name = agua.name;
  superficie.position.set(0, y, 0).applyMatrix4(agua.matrix);
  superficie.quaternion.copy(agua.quaternion);
  superficie.rotateX(-Math.PI / 2);
  superficie.scale.copy(agua.scale);
  agua.parent.add(superficie);
  agua.removeFromParent();

  // Captura una sola vez los neones de la parrilla antes de añadir los coches.
  // Ambas carrocerías comparten el mapa de reflejos durante toda la carrera.
  let reflejos;
  return function prepararPintura(modelo, escena) {
    if (!reflejos) {
      const cubo = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType });
      const camara = new THREE.CubeCamera(0.2, 550, cubo);
      camara.position.copy(circuito.localToWorld(new THREE.Vector3(...salida)));
      camara.position.y += 1.5;
      superficie.visible = false;
      try {
        camara.update(renderer, escena);
        reflejos = cubo.texture;
      } finally {
        superficie.visible = true;
      }
    }
    iluminarCoche(modelo);
    modelo.traverse((m) => {
      if (!m.isMesh) return;
      for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
        if (!mat.isMeshStandardMaterial) continue;
        mat.envMap = reflejos;
        mat.envMapIntensity = 0.85;
        mat.metalness = Math.min(1, mat.metalness);
      }
    });
  };
}

const pantalla = `
  varying vec2 uvPantalla;
  void main() {
    uvPantalla = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export function crearRenderNeon(renderer) {
  const hdr = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    samples: Math.min(2, renderer.capabilities.maxSamples),
  });
  const a = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
  const b = a.clone();
  const desenfoque = new THREE.ShaderMaterial({
    uniforms: {
      origen: { value: null },
      paso: { value: new THREE.Vector2() },
      extraer: { value: true },
    },
    vertexShader: pantalla,
    fragmentShader: `
      uniform sampler2D origen;
      uniform vec2 paso;
      uniform bool extraer;
      varying vec2 uvPantalla;
      vec3 leer(vec2 uv) {
        vec3 color = texture2D(origen, uv).rgb;
        if (!extraer) return color;
        float brillo = max(max(color.r, color.g), color.b);
        return min(color, vec3(5.0)) * smoothstep(0.7, 2.4, brillo);
      }
      void main() {
        vec3 color = leer(uvPantalla) * 0.227027;
        color += (leer(uvPantalla + paso * 1.384615) + leer(uvPantalla - paso * 1.384615)) * 0.316216;
        color += (leer(uvPantalla + paso * 3.230769) + leer(uvPantalla - paso * 3.230769)) * 0.070270;
        gl_FragColor = vec4(color, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const combinar = new THREE.ShaderMaterial({
    uniforms: { imagen: { value: hdr.texture }, halo: { value: b.texture } },
    vertexShader: pantalla,
    fragmentShader: `
      uniform sampler2D imagen;
      uniform sampler2D halo;
      varying vec2 uvPantalla;
      void main() {
        gl_FragColor = vec4(texture2D(imagen, uvPantalla).rgb
                          + 0.12 * texture2D(halo, uvPantalla).rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    depthTest: false,
    depthWrite: false,
  });
  const camaraPantalla = new THREE.Camera();
  const plano = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), desenfoque);
  plano.frustumCulled = false;

  function dibujar(escena, camara, { x, y, w, h }, maxW, maxH) {
    // Cada cámara completa su propio paso HDR, para que el halo no cruce el separador.
    // Acota la memoria de color, profundidad y antialias en monitores 4K.
    const ratio = Math.min(renderer.getPixelRatio(), Math.sqrt(3200000 / (maxW * maxH)));
    hdr.setSize(Math.ceil(maxW * ratio), Math.ceil(maxH * ratio));
    // Las mitades pueden diferir un píxel. Mantener el mismo tamaño evita realocar al cambiar de cámara.
    a.setSize(Math.ceil(maxW / 3), Math.ceil(maxH / 3));
    b.setSize(a.width, a.height);
    renderer.setRenderTarget(hdr);
    renderer.render(escena, camara);

    plano.material = desenfoque;
    desenfoque.uniforms.origen.value = hdr.texture;
    desenfoque.uniforms.extraer.value = true;
    desenfoque.uniforms.paso.value.set(1 / a.width, 0);
    renderer.setRenderTarget(a);
    renderer.render(plano, camaraPantalla);

    desenfoque.uniforms.origen.value = a.texture;
    desenfoque.uniforms.extraer.value = false;
    desenfoque.uniforms.paso.value.set(0, 1 / a.height);
    renderer.setRenderTarget(b);
    renderer.render(plano, camaraPantalla);

    plano.material = combinar;
    renderer.setRenderTarget(null);
    renderer.setViewport(x, y, w, h);
    renderer.setScissor(x, y, w, h);
    renderer.setScissorTest(true);
    renderer.render(plano, camaraPantalla);
  }
  return { dibujar };
}
