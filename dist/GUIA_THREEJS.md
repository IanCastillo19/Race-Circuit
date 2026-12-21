# Guía técnica de Race Circuit

Esta guía describe las pistas y el prototipo jugable. Para una presentación general, consulta el `README.md` de la raíz.

## Puesta en marcha

1. Abre la raíz del repositorio con VS Code.
2. Inicia Live Server y abre `dist/index.html`, o ejecuta `py -m http.server 8000` desde la raíz y visita `http://localhost:8000/dist/index.html`.
3. La primera visita muestra el Circuito Tutorial; «Jugar ahora» abre el modo guiado. Completa sus lecciones para desbloquear las otras pistas y modos, o usa «Saltar tutorial» en la portada y confirma que quieres continuar sin aprender los controles.
4. El tutorial comienza automáticamente y se detiene en la primera instrucción cuando terminan de cargar los recursos. Si la carga falla, revisa «Modelos y ajustes» y la consola. El acceso se guarda en `localStorage`; las visitas directas a `jugar.html` también redirigen al tutorial hasta desbloquear el juego.

Los módulos, Three.js, Rapier y los recursos del juego se sirven desde `dist/`. No hacen falta paquetes npm. No abras `jugar.html` como `file://`, ya que los módulos y modelos necesitan un servidor HTTP.

## Estructura y configuración

| Archivo | Responsabilidad |
| --- | --- |
| `juego.js` | Estado de partida, entrada, bucle de simulación y renderizado |
| `pistas.js`, `carrera.js` | Configuración por pista, salida, checkpoints, meta, vueltas y tiempos |
| `movimiento.js`, `marchas.js` | Conducción arcade, límites por marcha, calado y RPM |
| `fisica.js`, `colisiones.js` | Cuerpos rígidos, contactos y utilidades de choque |
| `terreno.js`, `limites.js` | Superficies, altura, césped y límites de pista |
| `nitro.js`, `objetos.js`, `ajustes-juego.js` | Recargas, obstáculos y parámetros de objetos |
| `audio.js` | Reproducción en bucle de muestras MP3 por vehículo |
| `fantasma.js` | Registro, persistencia e interpolación del fantasma personal |
| `interfaz.js`, `juego.css` | Traducciones, HUD, minimapa y pantalla dividida |
| `expositor.js` | Box 3D del garaje y vehículo de exhibición |
| `garaje.js` | Garaje 3D de la portada; carga cada vehículo al seleccionarlo y compara sus prestaciones de `config.js` |
| `config.js` | Catálogo, rutas y parámetros generales de coches, pista y cámara |
| `modelos.js`, `vehiculo.js` | Carga, clonación, escala y animación de ruedas de cada coche |
| `iluminacion.js` | Sol, cielo HDR procedural, reflejos, niebla y sombras por vista |
| `materiales.js` | Grano y rugosidad de la calzada, vegetación y barniz de los coches |

En cada vista, el sol sigue al piloto con una dirección constante y una zona de sombras de 90 × 90 unidades. El ambiente neón conserva su fondo oscuro y utiliza solo sombras de contacto. En `ajustes-juego.js`, `pinturas` define las carrocerías y `colores` identifica a los jugadores en la interfaz.

La radio del menú reproduce Engine, de Alex Productions, en bucle mediante un elemento `<audio>` gestionado por `juego.js`. Intenta iniciarse al entrar al menú, permite silenciarse y se detiene al iniciar la carrera. Si el navegador bloquea el autoplay, el botón permite activarla mediante una interacción.

`config.js` asigna a cada perfil `sonidoMotor` una muestra MP3, un tono de reproducción y un volumen. `audio.js` reproduce la muestra asignada en bucle mientras el jugador corre y la detiene al pausar, terminar o silenciar. El tono sigue las RPM y el acelerador; el volumen también responde al nitro. La Moto usa el efecto de motocicleta y ningún sonido de moto se asigna a otro vehículo. Clásico, Retro y Monster Truck comparten el efecto genérico de coche disponible; Mustang y Deportivo usan sus efectos de coche respectivos. No se generan motores sintetizados ni tonos de interfaz. Las muestras están en `assets/sounds/engines/`. El Clásico usa `Chasis.glb`, `RuedasD.glb` y `RuedasT.glb`. Los demás vehículos se cargan desde un GLB por vehículo, con nodos independientes para el chasis y las ruedas animadas. Las rutas de los GLB son relativas a `jugar.html`.

Cada entrada de `PISTAS` declara los nombres de asfalto y césped. También referencia los parámetros de obstáculos, nitro y carrera que se cargan al seleccionar la pista. La portada usa capturas desde el coche. El menú usa las panorámicas WebP de los tres circuitos originales en `dist/assets/`; Circuito Tutorial tiene un tema propio y no usa una panorámica. El expositor reutiliza los modelos cargados por el juego y detiene su renderizado al empezar la carrera. En el menú, el garaje queda oculto y el expositor transparente muestra el vehículo sobre una plataforma iluminada. Costa Turbo, Cumbre Helada, Ciudad Neón y Circuito Tutorial adaptan el color de acento y la iluminación a su ambiente; la guía detallada queda plegada hasta que se solicita. Las barras de prestaciones se comparan con el valor máximo de cada característica en el catálogo. En la selección previa, el vehículo puede girarse con arrastre del puntero o las flechas izquierda/derecha; las tarjetas de pista y las fichas de rendimiento resaltan al cambiar la configuración.

Las posiciones de Costa Turbo se definen en `pistas.js` siguiendo la parrilla y el asfalto del GLB. Las coordenadas de los trazados se convierten de locales a globales al cargar. Los controles usan dos balizas, una marca de suelo y el número sobre el siguiente control.

La guía previa a la carrera se actualiza al seleccionar pista, idioma u obstáculos. `juego.js` lee de `PISTAS` las cantidades de controles, rocas, plátanos y zonas de nitro; Cumbre Helada tiene cinco placas de hielo y Circuito Tutorial siete. `interfaz.js` contiene las descripciones, consejos de trazada y efectos traducidos a ES/CA/EN. Al desactivar los obstáculos, la guía marca rocas y plátanos como inactivos; las zonas de nitro y las placas de hielo permanecen.

El garaje de `index.html` reutiliza las rutas y el catálogo de `config.js`, además de `modelos.js` y `expositor.js`. Carga el vehículo elegido al acercarse a la sección, lo muestra en un box 3D y compara sus prestaciones. Al seleccionar un vehículo, el portón se abre, el coche entra automáticamente y la puerta se cierra al aparcar. El botón «Mover coche» permite conducirlo manualmente con WASD, las flechas o los controles táctiles; Escape vuelve al expositor. «Probar este vehículo» abre el menú de carrera con ese coche seleccionado.

En la sección de controles de la web, el selector entre contrarreloj y pantalla dividida actualiza el enlace de inicio para conservar el modo e idioma elegidos y el último circuito seleccionado. El menú del juego muestra los subtítulos de ambos modos y permite comprobar la configuración antes de empezar.

En Cumbre Helada, las mallas Calzada y Hielo forman el recorrido válido. El detector usa la altura previa de cada coche para distinguir los dos niveles del cruce. El puente queda 16 m por encima del paso inferior. El coche, la cámara y los turbos siguen la inclinación del terreno. Las cinco placas sustituyen a los plátanos y forman parte del firme incluso al desactivar las rocas heladas. Sobre hielo, la recuperación del agarre lateral usa el 32 % de su coeficiente normal y el factor de giro se multiplica por 0,8. La malla exterior Nieve aplica la penalización de salida de pista. Las dos variantes de pino comparten geometría por sectores.

Ciudad Neón usa `assets/Modelos/Ciudad_Neon.glb` y la guía de su archivo de Blender para situar la meta, la parrilla y los 17 controles. La Calzada es la única superficie transitable. El detector distingue las alturas en los cruces elevados. El GLB de juego conserva los carteles y los neones exportados, y añade una textura emisiva en los bordes de la calzada. `ciudad-neon.js` dibuja el reflejo del canal y el halo de los neones por cámara cuando WebGL admite búferes de punto flotante. Al cargar la pista, `luz-neon.js` aproxima la luz que reciben los edificios, los coches y la calzada con un volumen calculado a partir de los materiales emisivos y la geometría del GLB. Los coches comparten un mapa de reflejos capturado una vez en la parrilla.

Circuito Tutorial usa `Circuito_Tutorial.glb` dentro de `dist/` y se juega desde el menú normal de `jugar.html`. `tutorial.html` inicia automáticamente la carrera con un jugador, el coche Clásico y transmisión automática; sin cuenta atrás, se detiene en la primera instrucción. Las pausas siguientes enseñan aceleración, dirección, frenado y miniturbo; también se detiene automáticamente en el primer control, al acercarse a obstáculos, activar nitro y entrar en hielo para mostrar consejos contextuales. Tras completar las lecciones y ver los cuatro consejos contextuales, guarda el acceso como `completed` en `localStorage`; la opción de omitirlo guarda `skipped` y advierte que no se aprenderán los controles. Ese modo no guarda récords. `Carretera`, `Placas_hielo` y `Suelo` alimentan el detector de terreno; las mallas `Roca_01` y `Platano_00` sirven como modelos para los obstáculos interactivos. Los puntos de aparición, controles, salida, meta y zonas de nitro siguen los nodos marcadores del GLB. El hielo usa la misma física de agarre de Cumbre Helada y el nitro, los mismos módulos y ajustes que las demás pistas.

## Flujo de una partida

1. El menú carga la pista elegida y lee modo, coche de cada jugador, orientación, obstáculos, sonido e idioma para crear uno o dos jugadores.
2. La cuenta atrás inicia la carrera. Una salida anticipada impone una inmovilización breve.
3. La física avanza en pasos fijos de 1/120 s; cada coche actualiza conducción, colisiones, superficies, nitro y progreso.
4. Solo cuentan los cruces de checkpoints en orden, hacia delante y sobre asfalto. Al completar la distancia elegida se muestran los tiempos y resultados. Las cuatro pistas ofrecen de una a tres vueltas y proponen un sprint de una vuelta en solitario.
5. `F` o `Enter` devuelve al último control validado con una penalización e inmunidad breve. `R` reinicia toda la carrera.

El cronómetro usa únicamente tiempo simulado durante la fase de carrera. En un fotograma lento se simulan hasta 0,25 s y se descarta el resto tanto para movimiento como para el crono; pausa y pestaña oculta detienen ambos. En dos jugadores, el primero que completa la última vuelta queda clasificado, desaparece de la pista y deja de colisionar. El otro continúa conduciendo y mantiene su propio cronómetro. La pantalla de resultados se abre después de que ambos jugadores locales terminen; hasta entonces, reiniciar y volver al menú no aparecen en la interfaz. Esta regla prepara la incorporación futura de bots y torneos.

El fantasma es opcional en solitario. La mejor grabación de cada modalidad queda guardada en el navegador, incluso cuando se juega con el interruptor apagado. El coche se reproduce por el cronómetro simulado de la partida siguiente y carece de cuerpo físico. El récord numérico y la grabación se guardan por separado, así que las marcas antiguas se conservan.

## Cambio manual y controles

J1 conduce con WASD y cambia con Q/E; J2 conduce con flechas y cambia con K/L. `P` o `Esc` pausa, `R` reinicia y `F`/`Enter` recupera J1/J2. Hay seis marchas de 27, 47, 67, 87, 104 y 120 km/h. El nitro puede llevar la sexta hasta 162 km/h. En marchas altas, circular demasiado lento durante un segundo cala el motor; bajar a primera lo enciende. La zona roja del dial refleja el límite de la marcha actual, con las modificaciones de nitro y césped. En asfalto, el derrape acompaña el giro para conservar mejor el avance. Al soltar Shift con carga, el miniturbo dura 1,25, 2 o 3 s de base según el nivel, ajustado por coche. Si coincide con el nitro de pista, se acumulan ambos impulsos mientras duran.

## Diagnóstico y validación

Para problemas de carga, comprueba las rutas de `config.js` y el panel «Modelos y ajustes». Para una salida personalizada, pausa, elige «Ver circuito» y usa Mayús + clic sobre el asfalto: esa sesión no guarda récord. Al volver al menú se restablecen la parrilla y las partidas con récord. Prueba también un recorrido completo de tres vueltas, ambos jugadores con el teclado real, recuperación, nitro, objetos y un fotograma lento. `VALIDACION.md` recoge pruebas de T7 y no certifica esta rama.
