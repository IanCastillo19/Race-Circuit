# Race Circuit

Juego de carreras arcade 3D para uno o dos jugadores locales, desarrollado por Ian Castillo, Eric Abidal y Wassim Akka. La web de presentación y el prototipo jugable están en `dist/`.

## Estado del proyecto

La base jugable se integra por milestones. `MS2` contiene el prototipo con pantalla dividida; `T15` añade el cambio manual y `T17` reúne correcciones posteriores. El equipo integrará el trabajo en `main` después de MS3.

El juego incluye carreras con checkpoints obligatorios, contrarreloj y récord local, selección entre el coche clásico y el Mustang, dos jugadores en el mismo teclado, pantalla dividida vertical u horizontal, nitro, rocas, plátanos, penalización de césped, colisiones, recuperación en el último control y seis marchas con RPM y calado.

El menú ofrece **Prototipo nostálgico**, **Costa Turbo**, **Cumbre Helada** y **Ciudad Neón**. El primero conserva sus variantes costa, neón y montaña. Costa Turbo usa su ambiente tropical y cuenta con 13 checkpoints, 6 rocas, 6 plátanos y 7 zonas de nitro. En solitario propone un sprint de una vuelta. Cumbre Helada es una pista de dificultad media de 2,41 km con 34 m de desnivel, un puente, 17 controles, 9 rocas heladas, 10 zonas de nitro y cinco placas de hielo que reducen el agarre. Ciudad Neón recorre 3,74 km entre canales y cuenta con 17 controles, 8 zonas de nitro, 7 rocas y 7 plátanos. En Costa Turbo, Cumbre Helada y Ciudad Neón el selector permite elegir 1, 2 o 3 vueltas en cualquier modo. El modo de dos jugadores es local.

## Ejecutar

Sirve la carpeta del proyecto con Live Server y abre `dist/index.html`; también puedes abrir `dist/jugar.html` directamente. Otra opción desde la raíz del repositorio es `py -m http.server 8000` y después `http://localhost:8000/dist/index.html`. El juego carga módulos JavaScript, Three.js, Rapier y recursos locales desde `dist/`; utiliza un servidor HTTP local, no `file://`. No requiere instalar paquetes npm para jugar.

Si el botón «Empezar» permanece desactivado, abre «Modelos y ajustes» en el menú del juego para ver el error de carga. El catálogo de pistas está en `dist/pistas.js`. Las opciones generales y los parámetros del prototipo están en `dist/config.js`, `dist/ajustes-juego.js`, `dist/carrera.js` y `dist/nitro.js`.

Para correr en Ciudad Neón, elige la pista en la portada o abre [Ciudad Neón](dist/jugar.html?pista=ciudad-neon). El menú permite cambiar el modo, elegir entre una y tres vueltas y activar el fantasma en solitario. Durante la carrera usa «Pausa» y «Ver circuito» para inspeccionar la ciudad. Los reflejos y la iluminación dependen de los módulos del juego y del GLB que hay en `dist/assets/Modelos/`.

## Controles

| Acción | Jugador 1 | Jugador 2 |
| --- | --- | --- |
| Acelerar y girar | W, A, D | Flecha arriba, izquierda, derecha |
| Frenar y retroceder | S | Flecha abajo |
| Bajar / subir marcha | Q / E | K / L |
| Volver al último control | F | Enter |

En solitario también funcionan las flechas para conducir. `P` o `Esc` pausa; `R` reinicia. Se sale en primera. Si el motor se cala en una marcha alta, bajar hasta primera lo vuelve a encender. El menú permite elegir 1 o 2 jugadores, pista, coche, orientación de pantalla, obstáculos, sonido e idioma (ES/CA/EN). El selector de ambiente aparece al elegir Prototipo nostálgico. En dos jugadores, J1 y J2 eligen su coche de forma independiente.

## Reglas de carrera y récord

La meta solo cuenta después de cruzar todos los checkpoints en orden y en el sentido correcto. En dos jugadores gana quien complete primero la distancia elegida. Su coche desaparece y deja de colisionar, pero el otro sigue corriendo con su propio cronómetro. La pantalla de resultados y sus acciones de repetir o volver al menú se muestran cuando han terminado ambos jugadores locales. Durante una carrera local de dos jugadores, esas acciones permanecen ocultas para no interrumpir al compañero. En solitario se guarda una mejor marca por pista, número de vueltas y configuración de obstáculos. Las salidas de prueba elegidas desde «Ver circuito» no guardan récord. En solitario, el interruptor «Fantasma personal» permite competir contra una grabación translúcida de tu mejor sprint o carrera completa. Las grabaciones se guardan por pista, vueltas y estado de los obstáculos y se usan desde la siguiente partida.

El cronómetro avanza con los pasos de física mientras la carrera está activa. Pausa y cambio de pestaña lo detienen. Si un fotograma tarda demasiado, se simulan como máximo 0,25 segundos: el tiempo descartado tampoco se añade al cronómetro, de modo que un bloqueo del navegador no penalice una marca sin avance equivalente.

## Archivos de código

- `dist/index.html`, `dist/script.js`, `dist/style.css`, `dist/themes.css`: web e idiomas.
- `dist/jugar.html`, `dist/juego.js`, `dist/juego.css`, `dist/interfaz.js`: partida, menús y HUD.
- `dist/carrera.js`, `dist/movimiento.js`, `dist/marchas.js`, `dist/fisica.js`: reglas, conducción y colisiones.
- `dist/modelos.js`, `dist/vehiculo.js`, `dist/config.js`: catálogo, carga y montaje de los coches.
- `dist/terreno.js`, `dist/limites.js`, `dist/objetos.js`, `dist/nitro.js`: pista y elementos de carrera.
- `dist/vendor/`: bibliotecas usadas por el navegador; `dist/assets/`: recursos locales.

Consulta `dist/GUIA_THREEJS.md` para el flujo técnico y los puntos de configuración. `LEEME.md` y `VALIDACION.md` documentan una entrega anterior (T7) y sus pruebas; no describen la versión actual.

## Próximos desarrollos

Primero: resultados con parciales e historial. Después: bots para carreras en solitario. Con bots y tres circuitos funcionales, un torneo de tres carreras sumará los tiempos de finalización de cada participante; ganará el menor total. Al completar su tercera vuelta, cada coche dejará de ocupar pista y de colisionar, mientras los demás terminan. La puntuación y el resultado del torneo se mostrarán cuando todos hayan acabado.

Cada trazado define sus superficies transitables y las reglas de carrera. El multijugador online y los controles táctiles no forman parte del prototipo actual.
