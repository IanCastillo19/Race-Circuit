# Race Circuit

Juego de carreras arcade 3D para uno o dos jugadores locales, desarrollado por Ian Castillo, Eric Abidal y Wassim Akka. La web de presentación y el prototipo jugable están en `dist/`.

## Estado del proyecto

La base jugable se integra por milestones. `MS2` contiene el prototipo con pantalla dividida; `T15` añade el cambio manual y `T17` reúne correcciones posteriores. El equipo integrará el trabajo en `main` después de MS3.

El juego incluye carreras con checkpoints obligatorios, contrarreloj y récord local, dos jugadores en el mismo teclado, pantalla dividida vertical u horizontal, nitro, rocas, plátanos, penalización de césped, colisiones, recuperación en el último control y seis marchas con RPM y calado.

El selector ofrece seis vehículos. El Clásico es equilibrado, el Mustang derrapa con facilidad, la Moto acelera rápido, el Monster Truck pierde menos velocidad en el césped, el Retro tiene una dirección progresiva y el Deportivo tiene la mayor velocidad punta y la frenada más fuerte.

Cada vehículo tiene su propio sonido de motor. El tono sigue las RPM y el sonido gana presencia al acelerar o usar el turbo. La cuenta atrás, los checkpoints, los derrapes, los impactos y la llegada tienen efectos propios. En pantalla dividida se oyen los dos motores, repartidos entre izquierda y derecha. El sonido está activado de forma predeterminada y se puede silenciar desde el menú.

La portada incluye un garaje 3D tipo box: al elegir un vehículo, entra automáticamente al taller y el portón se cierra. También puedes moverlo con WASD, las flechas o los controles táctiles.

El menú de carrera presenta los circuitos en tarjetas visuales y da protagonismo al vehículo 3D sobre una plataforma iluminada. El fondo, la iluminación y el color de acento cambian con la pista elegida. La guía de pista y sus objetos se pueden desplegar cuando hacen falta; las opciones avanzadas y los controles permanecen agrupados. Permite inspeccionar el vehículo girándolo con el ratón, el tacto o las flechas. Ofrece **Costa Turbo**, **Ciudad Neón**, **Cumbre Helada** y **Circuito Tutorial**, con opciones de modo, vueltas y prestaciones.

La radio del menú reproduce **Engine**, de Alex Productions, en bucle e intenta iniciarla automáticamente al entrar. El control permite silenciarla. La música se detiene al iniciar la carrera y, si el navegador bloquea el autoplay, el botón permite activarla con un toque. El MP3 está en `dist/assets/music/`.

En la sección de controles de la web puedes alternar entre contrarreloj y multijugador local y abrir directamente el modo elegido en el circuito seleccionado.

- **Costa Turbo** tiene 13 controles, 6 rocas, 6 plátanos y 7 zonas de nitro.
- **Cumbre Helada** recorre 2,41 km, con 34 m de desnivel, 17 controles y cinco placas de hielo.
- **Ciudad Neón** recorre 3,74 km entre canales, con 17 controles y 8 zonas de nitro.
- **Circuito Tutorial** comparte la partida normal: 18 controles, 4 rocas, 5 plátanos, 4 zonas de nitro y 7 placas de hielo.

Al seleccionar una pista, el menú muestra su descripción, el recuento de controles y objetos, los efectos de cada obstáculo o zona de nitro y consejos para mejorar la trazada. La guía cambia con el circuito, el idioma y la opción de obstáculos.

Al entrar por primera vez, solo aparece el Circuito Tutorial y los modos de juego quedan bloqueados. «Jugar ahora» abre `dist/tutorial.html`; la carrera empieza automáticamente pausada en la primera instrucción, con un jugador, el coche Clásico y cambios automáticos. Completa las lecciones y los consejos de pista para desbloquear los otros circuitos y modos. También puedes omitir el tutorial desde la portada; una advertencia explica que así no aprenderás los controles. El acceso se guarda en el navegador.

Si acabas la vuelta guiada con algún consejo pendiente, los resultados indican qué falta y permiten seguir practicando con las lecciones ya superadas. La sección «Opiniones y sugerencias» de la portada prepara un borrador de incidencia en el GitHub del proyecto.

## Ejecutar

Sirve la carpeta del proyecto con Live Server y abre `dist/index.html`; también puedes abrir `dist/jugar.html` directamente. Otra opción desde la raíz del repositorio es `py -m http.server 8000` y después `http://localhost:8000/dist/index.html`. El juego carga módulos JavaScript, Three.js, Rapier y recursos locales desde `dist/`; utiliza un servidor HTTP local, no `file://`. No requiere instalar paquetes npm para jugar.

Si el botón «Empezar» permanece desactivado, abre «Modelos y ajustes» en el menú del juego para ver el error de carga. El catálogo de pistas está en `dist/pistas.js`. Las opciones generales y los parámetros del prototipo están en `dist/config.js`, `dist/ajustes-juego.js`, `dist/carrera.js` y `dist/nitro.js`.

Para correr en Ciudad Neón, elige la pista en la portada o abre [Ciudad Neón](dist/jugar.html?pista=ciudad-neon). Para entrar al Circuito Tutorial con la interfaz y reglas habituales, abre [Circuito Tutorial](dist/jugar.html?pista=circuito-tutorial). El menú permite cambiar el modo, elegir entre una y tres vueltas y activar el fantasma en solitario. Durante la carrera usa «Pausa» y «Ver circuito» para inspeccionar la ciudad. Los reflejos y la iluminación dependen de los módulos del juego y del GLB que hay en `dist/assets/Modelos/`.

## Controles

| Acción | Jugador 1 | Jugador 2 |
| --- | --- | --- |
| Acelerar y girar | W, A, D | Flecha arriba, izquierda, derecha |
| Frenar y retroceder | S | Flecha abajo |
| Bajar / subir marcha | Q / E | K / L |
| Volver al último control | F | Enter |

En solitario también funcionan las flechas para conducir. `P` o `Esc` pausa; `R` reinicia. Se sale en primera. Si el motor se cala en una marcha alta, bajar hasta primera lo vuelve a encender. El menú permite elegir 1 o 2 jugadores, pista, coche, orientación de pantalla, obstáculos, sonido e idioma (ES/CA/EN). En dos jugadores, J1 y J2 eligen su coche de forma independiente.

## Reglas de carrera y récord

La meta solo cuenta después de cruzar todos los checkpoints en orden y en el sentido correcto. En dos jugadores gana quien complete primero la distancia elegida. Su coche desaparece y deja de colisionar, pero el otro sigue corriendo con su propio cronómetro. La pantalla de resultados y sus acciones de repetir o volver al menú se muestran cuando han terminado ambos jugadores locales. Durante una carrera local de dos jugadores, esas acciones permanecen ocultas para no interrumpir al compañero. En solitario se guarda una mejor marca por pista, número de vueltas y configuración de obstáculos. Las salidas de prueba elegidas desde «Ver circuito» no guardan récord. En solitario, el interruptor «Fantasma personal» permite competir contra una grabación translúcida de tu mejor sprint o carrera completa. Las grabaciones se guardan por pista, vueltas y estado de los obstáculos y se usan desde la siguiente partida.

El cronómetro avanza con los pasos de física mientras la carrera está activa. Pausa y cambio de pestaña lo detienen. Si un fotograma tarda demasiado, se simulan como máximo 0,25 segundos: el tiempo descartado tampoco se añade al cronómetro, de modo que un bloqueo del navegador no penalice una marca sin avance equivalente.

## Archivos de código

- `dist/index.html`, `dist/script.js`, `dist/garaje.js`, `dist/style.css`, `dist/themes.css`: web, idiomas y garaje 3D.
- `dist/jugar.html`, `dist/juego.js`, `dist/juego.css`, `dist/interfaz.js`, `dist/audio.js`: partida, menús, HUD y sonido.
- `dist/carrera.js`, `dist/movimiento.js`, `dist/marchas.js`, `dist/fisica.js`: reglas, conducción y colisiones.
- `dist/modelos.js`, `dist/vehiculo.js`, `dist/config.js`: catálogo, carga y montaje de los coches.
- `dist/terreno.js`, `dist/limites.js`, `dist/objetos.js`, `dist/nitro.js`: pista y elementos de carrera.
- `dist/vendor/`: bibliotecas usadas por el navegador; `dist/assets/`: recursos locales.

Consulta `dist/GUIA_THREEJS.md` para el flujo técnico y los puntos de configuración. `LEEME.md` y `VALIDACION.md` documentan una entrega anterior (T7) y sus pruebas; no describen la versión actual.

## Próximos desarrollos

Primero: resultados con parciales e historial. Después: bots para carreras en solitario. Con bots y cuatro circuitos funcionales, un torneo de tres carreras sumará los tiempos de finalización de cada participante; ganará el menor total. Al completar su tercera vuelta, cada coche dejará de ocupar pista y de colisionar, mientras los demás terminan. La puntuación y el resultado del torneo se mostrarán cuando todos hayan acabado.

Cada trazado define sus superficies transitables y las reglas de carrera. El multijugador online y los controles táctiles no forman parte del prototipo actual.
