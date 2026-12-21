import * as THREE from 'three';
import { formatearTiempo } from './carrera.js';

export const TEXTOS = {
  es: {
    circuitosMenu: "Circuitos",
    nivelFacil: "Fácil",
    nivelMedio: "Media",
    nivelDificil: "Difícil",
    nivelPractica: "Práctica",
    prestacionesMenu: "Prestaciones",
    opcionesMenu: "Opciones",
    vehiculoMenu: "Vehículo",
    cocheAnterior: "Coche anterior",
    cocheSiguiente: "Coche siguiente",
    controlesMenu: "Controles",
    accionControl: "Acción",
    acelerarControl: "Acelerar",
    frenarControl: "Frenar y marcha atrás",
    girarControl: "Girar",
    marchasControl: "Bajar / subir marcha",
    cambiosAutomaticosControl: "Cambios automáticos",
    cajaAutomaticaAyuda: "El coche cambia de marcha automáticamente.",
    tutorialProgresoError: "No se pudo guardar que completaste el tutorial. Revisa el almacenamiento del navegador.",
    derrapeControl: "Derrapar",
    recuperarControl: "Volver al último control",
    shiftIzq: "Mayús izq.",
    shiftDer: "Mayús der.",
    miniturboControl: "Suelta Mayús después de cargar el medidor de derrape para activar el miniturbo.",
    pausaControl: "Pausar o continuar",
    reinicioControl: "Reiniciar carrera",
    espacioControl: "Empezar o continuar",
    espacioTecla: "Espacio",
    puntaExpositor: "Velocidad punta",
    acelExpositor: "Aceleración",
    frenoExpositor: "Frenada",
    rasgoExpositor: "Habilidad especial",
    inspeccionVehiculo: 'PIT LANE · INSPECCIÓN',
    arrastraGirar: 'Arrastra para girar · ← / → con teclado',
    guiaPista: 'GUÍA RÁPIDA',
    detallesPista: 'DETALLES DE PISTA',
    objetosPista: 'OBJETOS Y EFECTOS',
    consejoRapido: 'TRAZADA RÁPIDA',
    controlesPista: 'controles',
    notaObjetos: 'Rocas y plátanos se pueden desactivar en Opciones; el nitro permanece.',
    objetoNitro: 'Zonas de nitro',
    objetoRoca: 'Rocas',
    objetoPlatano: 'Plátanos',
    objetoRocaHelada: 'Rocas heladas',
    objetoPlacaHielo: 'Placas de hielo',
    objetoDesactivado: 'DESACTIVADO',
    efectoNitroPista: 'Al pasar por una zona en movimiento sobre asfalto: +35% de velocidad máxima y ×2,5 de aceleración durante 3 s. Recarga: 6 s.',
    efectoRocaPista: 'El impacto te aturde 1,5 s y cancela el nitro y el derrape.',
    efectoPlatanoPista: 'Reduce la velocidad al 45%, provoca un trompo de 1,2 s y reaparece a los 10 s.',
    efectoHieloPista: 'Reduce el agarre lateral al 32% y el giro al 80% de lo normal.',
    descripcionCosta: 'Recorre la costa entre palmeras, agua y curvas enlazadas. Sus 13 controles premian una trazada limpia.',
    consejoCosta: 'Mantén las ruedas sobre asfalto: el césped penaliza velocidad y aceleración. Carga derrape antes de la curva y suelta Shift al salir; reserva el nitro para las rectas.',
    descripcionCumbre: 'Un trazado alpino de 2,41 km, 17 controles y 34 m de desnivel, con cruces elevados y cinco placas de hielo.',
    consejoCumbre: 'Reduce antes de las placas y entra recto: el hielo baja mucho el agarre lateral. Evita volantazos; corrige la línea antes y acelera al recuperar adherencia.',
    descripcionNeon: 'Un recorrido nocturno de 3,74 km y 17 controles cruza canales y pasos elevados entre neones.',
    consejoNeon: 'Sigue la Calzada en los cruces elevados y pasa los controles en orden. Derrapa para salir rápido de las curvas; usa el nitro en rectas y evita recortar por fuera.',
    descripcionTutorial: 'Circuito de práctica con 18 controles, cuatro rocas, cinco plátanos, cuatro zonas de nitro y siete placas de hielo.',
    consejoTutorial: 'Conduce con los controles habituales. Los cambios son automáticos. Esquiva rocas y plátanos, activa el nitro al cruzar sus zonas y corrige suavemente sobre el hielo.',
    tutorialPasos: [
      { titulo: 'Acelera', texto: 'Mantén W o ↑ para arrancar. Los cambios de marcha son automáticos: tú solo concéntrate en conducir.' },
      { titulo: 'Gira', texto: 'Con el coche en marcha, pulsa A o D; también puedes usar ← y → para tomar las curvas.' },
      { titulo: 'Frena y da marcha atrás', texto: 'Pulsa S o ↓ para frenar. Si sigues pulsando cuando estés detenido, el coche irá marcha atrás.' },
      { titulo: 'Haz un miniturbo', texto: 'Mientras aceleras, mantén Shift y gira para cargar el derrape. Suelta Shift cuando el medidor se cargue para impulsarte.' },
      { titulo: 'Nitro, obstáculos e hielo', texto: 'El nitro se activa al cruzar una zona en movimiento y sobre asfalto. Evita rocas y plátanos; el hielo reduce el agarre. Te daré consejos al llegar a cada zona. Cuando hayas visto todos los consejos, se desbloquearán los demás circuitos y modos en la portada.' },
    ],
    tutorialAvisos: {
      checkpoint: { titulo: 'Sigue los controles', texto: 'Cruza los arcos en orden y por el asfalto. La flecha del HUD indica cuál es el siguiente; si te saltas uno, no podrás completar la vuelta.' },
      nitro: { titulo: '¡Nitro activado!', texto: 'Las zonas de nitro se activan al cruzarlas en movimiento y sobre asfalto. Aprovecha el impulso en una recta y deja que se recarguen.' },
      obstaculos: { titulo: '¡Obstáculos adelante!', texto: 'Esquiva las rocas: te aturden al golpearlas. Los plátanos hacen trompear y reducen la velocidad; rodea ambos.' },
      hielo: { titulo: 'Hielo: suavidad', texto: 'Aquí el coche pierde agarre. Frena antes de la placa, evita volantazos y corrige la trazada suavemente.' },
    },
    tutorialNumero: 'PASO {paso} DE {total}',
    tutorialConsejo: 'CONSEJO DE PISTA',
    tutorialEmpezar: 'Empezar lección',
    tutorialContinuar: 'Continuar',
    tutorialPracticar: 'Seguir practicando',
    empezarTutorial: 'EMPEZAR TUTORIAL →',
    tutorialCompletado: 'Tutorial completado. Vuelve al menú para elegir pista y modo.',
    tutorialPendientes: 'Para desbloquear el resto te falta: {lista}. Puedes seguir practicando desde aquí.',
    tutorialRetomar: 'Seguir practicando',
    tutorialObjetivos: {
      checkpoint: 'pasar un control', nitro: 'pisar una zona de nitro',
      obstaculos: 'acercarte a los obstáculos', hielo: 'pasar sobre el hielo',
    },
    ajustesCarrera: "Opciones de carrera",
    expositorNoDisponible: "Vista 3D no disponible",
    frenteRecord: "frente al récord anterior",
    orientacion: 'Orientación de pantalla',
    horizontal: 'Horizontal',
    lados: 'Izquierda y derecha',
    apiladas: 'Arriba y abajo',
    omitido: 'Te has saltado un checkpoint',
    volverAsfalto: 'Vuelve al asfalto',
    golpeRoca: 'Golpe con una roca',

    unaVuelta: 'UNA VUELTA.',
    dosVueltas: 'DOS VUELTAS.',
    tresVueltas: 'TRES VUELTAS.',
    distanciaCarrera: 'Vueltas',
    aFondo: 'A FONDO.',
    intro: 'Turbos, obstáculos y curvas. Mejora tu marca o reta a alguien a tu lado.',
    local: '1–2 JUGADORES · LOCAL',
    configura: 'CONFIGURA TU CARRERA',
    modo: 'Modo de juego',
    unJugador: '1 jugador',
    dosJugadores: '2 jugadores',
    contrarreloj: 'Contrarreloj',
    pantallaDividida: 'Pantalla dividida',
    cocheJ1: 'Coche J1',
    cocheJ2: 'Coche J2',
    clasico: 'Clásico',
    mustang: 'Mustang',
    monster: 'Monster Truck',
    retro: 'Retro',
    moto: 'Moto',
    deportivo: 'Deportivo',
    clasicoPerfil: 'Equilibrado',
    mustangPerfil: 'Potente y derrapador',
    motoPerfil: 'Ligera y ágil',
    monsterPerfil: 'Agarre en césped',
    retroPerfil: 'Dirección progresiva',
    deportivoPerfil: 'Rápido y preciso',
    pista: 'Pista',
    ciudadNeon: 'Ciudad Neón',
    circuitoTutorial: 'Circuito Tutorial',
    avisoNeon: '3,74 km · 17 controles · 8 zonas de nitro',
    rocasHeladas: 'Rocas heladas',
    obstaculos: 'Rocas y plátanos',
    sonido: 'Sonido',
    radioEtiqueta: 'RADIO DE PISTA',
    radioPista: 'ALEX PRODUCTIONS · ENGINE',
    radioActivar: '▶ ACTIVAR MÚSICA',
    radioSilenciar: '🔇 SILENCIAR',
    radioActivarSonido: '🔊 ACTIVAR SONIDO',
    fantasmaPersonal: 'Fantasma personal',
    fantasmaSprint: 'Compite contra tu mejor sprint grabado.',
    fantasmaCarrera: 'Compite contra tu mejor carrera grabada de esta modalidad.',
    idioma: 'Idioma',
    cargando: 'Cargando modelos…',
    empezar: 'EMPEZAR CARRERA →',
    controlesJ1: 'WASD · Q/E −/+ · Shift izq. derrape · F recoloca',
    controlesJ2: 'Flechas · K/L −/+ · Shift der. derrape · Enter recoloca',
    modelos: 'Modelos y ajustes',
    ajustarInicio:
      'En Ver circuito, Mayús + clic prueba otra salida para J1. Desactiva el récord de esa sesión.',
    pausa: 'Pausa',
    menu: 'Menú',
    recorrido: 'RECORRIDO',
    preparate: 'ACELERA CUANDO VEAS EL 1',
    salidaAnticipada: 'Salida anticipada',
    enPausa: 'CARRERA EN PAUSA',
    pausaAyuda: 'El tiempo, los turbos y los objetos están detenidos.',
    continuar: 'Continuar',
    reiniciar: 'Reiniciar · R',
    verCircuito: 'Ver circuito',
    volverConducir: 'Volver a conducir',
    volverMenu: 'Volver al menú',
    banderaCuadros: 'BANDERA A CUADROS',
    otraCarrera: 'Otra carrera',
    atajos: 'P / Esc pausa · R reinicia · F / Enter recoloca',
    vuelta: 'VUELTA',
    tiempo: 'TIEMPO',
    posicion: 'POSICIÓN',
    mejorVuelta: 'MEJOR VUELTA',
    control: 'CONTROL',
    meta: 'META',
    cumbre: 'Cumbre Helada',
    avisoHielo: 'Menos agarre en las placas azules',
    nieve: 'Nieve',
    hielo: 'Hielo',
    asfalto: 'Asfalto',
    cesped: 'Césped',
    recolocar: 'Recolocar',
    platano: '¡Cuidado con el plátano!',
    derrapeNombre: 'DERRAPE',
    miniturbo: 'MINITURBO',
    recuperando: 'Recolocando…',
    sentido: 'Sentido contrario',
    completada: '¡CARRERA COMPLETADA!',
    finalizado: 'YA HAS FINALIZADO',
    esperaOtros: 'Espera a que terminen los demás',
    atajosSinReinicio: 'P / Esc pausa · F / Enter recoloca',
    empate: '¡EMPATE!',
    gana: 'Gana',
    nuevoRecord: '¡Nuevo récord personal!',
    record: 'Récord personal',
    sinRecord: 'Sin marca anterior',
    pendiente: 'Carrera sin terminar',
    vueltasHechas: 'vueltas completadas',
    listo: 'Modelos listos. Elige modo, coche y empieza.',
    error: 'No se ha podido cargar el juego. Abre Modelos y ajustes.',
    entrenamiento: 'Salida de prueba: récord desactivado.',
    avisoGuardado: 'No se pueden guardar ajustes en este navegador.',
    total: 'Tiempo total',
    juega: '¡SALIDA!',
    noSonido: 'El sonido no está disponible en este navegador.',
  },
  ca: {
    circuitosMenu: "Circuits",
    nivelFacil: "Fàcil",
    nivelMedio: "Mitjana",
    nivelDificil: "Difícil",
    nivelPractica: "Pràctica",
    prestacionesMenu: "Prestacions",
    opcionesMenu: "Opcions",
    vehiculoMenu: "Vehicle",
    cocheAnterior: "Cotxe anterior",
    cocheSiguiente: "Cotxe següent",
    controlesMenu: "Controls",
    accionControl: "Acció",
    acelerarControl: "Accelerar",
    frenarControl: "Frenar i marxa enrere",
    girarControl: "Girar",
    marchasControl: "Baixar / pujar marxa",
    cambiosAutomaticosControl: "Canvis automàtics",
    cajaAutomaticaAyuda: "El cotxe canvia de marxa automàticament.",
    tutorialProgresoError: "No s’ha pogut desar que has completat el tutorial. Revisa l’emmagatzematge del navegador.",
    derrapeControl: "Derrapar",
    recuperarControl: "Tornar al darrer control",
    shiftIzq: "Maj. esq.",
    shiftDer: "Maj. dreta",
    miniturboControl: "Deixa anar Maj. després de carregar el marcador de derrapatge per activar el miniturbo.",
    pausaControl: "Pausar o continuar",
    reinicioControl: "Reiniciar la cursa",
    espacioControl: "Començar o continuar",
    espacioTecla: "Espai",
    puntaExpositor: "Velocitat punta",
    acelExpositor: "Acceleració",
    frenoExpositor: "Frenada",
    rasgoExpositor: "Habilitat especial",
    inspeccionVehiculo: 'PIT LANE · INSPECCIÓ',
    arrastraGirar: 'Arrossega per girar · ← / → amb teclat',
    guiaPista: 'GUIA RÀPIDA',
    detallesPista: 'DETALLS DEL CIRCUIT',
    objetosPista: 'OBJECTES I EFECTES',
    consejoRapido: 'TRAÇADA RÀPIDA',
    controlesPista: 'controls',
    notaObjetos: 'Pots desactivar les roques i els plàtans a Opcions; el nitro continua actiu.',
    objetoNitro: 'Zones de nitro',
    objetoRoca: 'Roques',
    objetoPlatano: 'Plàtans',
    objetoRocaHelada: 'Roques glaçades',
    objetoPlacaHielo: 'Plaques de gel',
    objetoDesactivado: 'DESACTIVAT',
    efectoNitroPista: 'En travessar una zona en moviment sobre asfalt: +35% de velocitat màxima i ×2,5 d’acceleració durant 3 s. Recàrrega: 6 s.',
    efectoRocaPista: 'L’impacte t’atordeix 1,5 s i cancel·la el nitro i el derrapatge.',
    efectoPlatanoPista: 'Redueix la velocitat al 45%, et fa girar durant 1,2 s i reapareix al cap de 10 s.',
    efectoHieloPista: 'Redueix l’adherència lateral al 32% i el gir al 80% del normal.',
    descripcionCosta: 'Ressegueix la costa entre palmeres, aigua i revolts enllaçats. Els 13 controls premien una traçada neta.',
    consejoCosta: 'Mantén les rodes sobre asfalt: la gespa penalitza velocitat i acceleració. Carrega el derrapatge abans del revolt i deixa anar Maj. en sortir; reserva el nitro per a les rectes.',
    descripcionCumbre: 'Un traçat alpí de 2,41 km, 17 controls i 34 m de desnivell, amb passos elevats i cinc plaques de gel.',
    consejoCumbre: 'Redueix abans de les plaques i entra-hi recte: el gel redueix molt l’adherència lateral. Evita volantades; corregeix la traçada abans i accelera quan recuperis adherència.',
    descripcionNeon: 'Un recorregut nocturn de 3,74 km i 17 controls travessa canals i passos elevats entre neons.',
    consejoNeon: 'Segueix la Calçada als passos elevats i travessa els controls en ordre. Derrapa per sortir ràpid dels revolts; usa el nitro a les rectes i no retallis per fora.',
    descripcionTutorial: 'Circuit de pràctica amb 18 controls, quatre roques, cinc plàtans, quatre zones de nitro i set plaques de gel.',
    consejoTutorial: 'Condueix amb els controls habituals. Els canvis són automàtics. Esquiva les roques i els plàtans, activa el nitro en travessar-ne les zones i corregeix suaument sobre el gel.',
    tutorialPasos: [
      { titulo: 'Accelera', texto: 'Mantén W o ↑ per arrencar. Els canvis de marxa són automàtics: tu només concentra’t a conduir.' },
      { titulo: 'Gira', texto: 'Amb el cotxe en marxa, prem A o D; també pots fer servir ← i → per prendre els revolts.' },
      { titulo: 'Frena i fes marxa enrere', texto: 'Prem S o ↓ per frenar. Si continues prement quan estiguis aturat, el cotxe anirà marxa enrere.' },
      { titulo: 'Fes un miniturbo', texto: 'Mentre acceleres, mantén Maj. i gira per carregar el derrapatge. Deixa anar Maj. quan el marcador es carregui per impulsar-te.' },
      { titulo: 'Nitro, obstacles i gel', texto: 'El nitro s’activa en travessar una zona en moviment i sobre asfalt. Evita les roques i els plàtans; el gel redueix l’adherència. T’avisaré quan arribis a cada zona. Quan hagis vist tots els consells, es desbloquejaran els altres circuits i modes a la portada.' },
    ],
    tutorialAvisos: {
      checkpoint: { titulo: 'Segueix els controls', texto: 'Travessa els arcs en ordre i per l’asfalt. La fletxa del HUD indica quin és el següent; si te’n saltes un, no podràs completar la volta.' },
      nitro: { titulo: 'Nitro activat!', texto: 'Les zones de nitro s’activen en travessar-les en moviment i sobre asfalt. Aprofita l’impuls en una recta i deixa que es recarreguin.' },
      obstaculos: { titulo: 'Obstacles al davant!', texto: 'Esquiva les roques: t’aturen quan hi xoques. Els plàtans et fan girar i redueixen la velocitat; evita tots dos.' },
      hielo: { titulo: 'Gel: suavitat', texto: 'Aquí el cotxe perd adherència. Frena abans de la placa, evita girs bruscos i corregeix la traçada suaument.' },
    },
    tutorialNumero: 'PAS {paso} DE {total}',
    tutorialConsejo: 'CONSELL DE CIRCUIT',
    tutorialEmpezar: 'Comença la lliçó',
    tutorialContinuar: 'Continua',
    tutorialPracticar: 'Continua practicant',
    empezarTutorial: 'COMENÇA EL TUTORIAL →',
    tutorialCompletado: 'Tutorial completat. Torna al menú per triar pista i mode.',
    tutorialPendientes: 'Per desbloquejar la resta et falta: {lista}. Pots continuar practicant des d’aquí.',
    tutorialRetomar: 'Continuar practicant',
    tutorialObjetivos: {
      checkpoint: 'passar un control', nitro: 'trepitjar una zona de nitro',
      obstaculos: 'acostar-te als obstacles', hielo: 'passar sobre el gel',
    },
    ajustesCarrera: "Opcions de cursa",
    expositorNoDisponible: "Vista 3D no disponible",
    frenteRecord: "respecte al rècord anterior",
    orientacion: 'Orientació de pantalla',
    horizontal: 'Horitzontal',
    lados: 'Esquerra i dreta',
    apiladas: 'Dalt i baix',
    omitido: 'T’has saltat un control',
    volverAsfalto: 'Torna a l’asfalt',
    golpeRoca: 'Cop amb una roca',

    unaVuelta: 'UNA VOLTA.',
    dosVueltas: 'DUES VOLTES.',
    tresVueltas: 'TRES VOLTES.',
    distanciaCarrera: 'Voltes',
    aFondo: 'A FONS.',
    intro: 'Turbos, obstacles i revolts. Millora la teva marca o desafia algú al teu costat.',
    local: '1–2 JUGADORS · LOCAL',
    configura: 'CONFIGURA LA CURSA',
    modo: 'Mode de joc',
    unJugador: '1 jugador',
    dosJugadores: '2 jugadors',
    contrarreloj: 'Contrarellotge',
    pantallaDividida: 'Pantalla dividida',
    cocheJ1: 'Cotxe J1',
    cocheJ2: 'Cotxe J2',
    clasico: 'Clàssic',
    mustang: 'Mustang',
    monster: 'Monster Truck',
    retro: 'Retro',
    moto: 'Moto',
    deportivo: 'Esportiu',
    clasicoPerfil: 'Equilibrat',
    mustangPerfil: 'Potent i derrapador',
    motoPerfil: 'Lleugera i àgil',
    monsterPerfil: 'Adherència a la gespa',
    retroPerfil: 'Direcció progressiva',
    deportivoPerfil: 'Ràpid i precís',
    pista: 'Circuit',
    ciudadNeon: 'Ciutat Neó',
    circuitoTutorial: 'Circuit d’entrenament',
    avisoNeon: '3,74 km · 17 controls · 8 zones de nitro',
    rocasHeladas: 'Roques glaçades',
    obstaculos: 'Roques i plàtans',
    sonido: 'So',
    radioEtiqueta: 'RÀDIO DE CIRCUIT',
    radioPista: 'ALEX PRODUCTIONS · ENGINE',
    radioActivar: '▶ ACTIVAR MÚSICA',
    radioSilenciar: '🔇 SILENCIAR',
    radioActivarSonido: '🔊 ACTIVAR SO',
    fantasmaPersonal: 'Fantasma personal',
    fantasmaSprint: 'Competeix contra el teu millor esprint enregistrat.',
    fantasmaCarrera: 'Competeix contra la teva millor cursa enregistrada d’aquesta modalitat.',
    idioma: 'Idioma',
    cargando: 'Carregant models…',
    empezar: 'COMENÇAR CURSA →',
    controlesJ1: 'WASD · Q/E −/+ · Maj. esq. derrapatge · F recol·loca',
    controlesJ2: 'Fletxes · K/L −/+ · Maj. dreta derrapatge · Retorn recol·loca',
    modelos: 'Models i ajustos',
    ajustarInicio:
      'A Veure circuit, Majúscules + clic prova una altra sortida per a J1. Desactiva el rècord de la sessió.',
    pausa: 'Pausa',
    menu: 'Menú',
    recorrido: 'RECORREGUT',
    preparate: 'ACCELERA QUAN VEGIS L’1',
    salidaAnticipada: 'Sortida anticipada',
    enPausa: 'CURSA EN PAUSA',
    pausaAyuda: 'El temps, els turbos i els objectes estan aturats.',
    continuar: 'Continuar',
    reiniciar: 'Reiniciar · R',
    verCircuito: 'Veure circuit',
    volverConducir: 'Tornar a conduir',
    volverMenu: 'Tornar al menú',
    banderaCuadros: 'BANDERA DE QUADRES',
    otraCarrera: 'Una altra cursa',
    atajos: 'P / Esc pausa · R reinicia · F / Retorn recol·loca',
    vuelta: 'VOLTA',
    tiempo: 'TEMPS',
    posicion: 'POSICIÓ',
    mejorVuelta: 'MILLOR VOLTA',
    control: 'CONTROL',
    meta: 'META',
    cumbre: 'Cim Gelat',
    avisoHielo: 'Menys adherència a les plaques blaves',
    nieve: 'Neu',
    hielo: 'Gel',
    asfalto: 'Asfalt',
    cesped: 'Gespa',
    recolocar: 'Recol·locar',
    platano: 'Compte amb el plàtan!',
    derrapeNombre: 'DERRAPATGE',
    miniturbo: 'MINITURBO',
    recuperando: 'Recol·locant…',
    sentido: 'Sentit contrari',
    completada: 'CURSA COMPLETADA!',
    finalizado: 'JA HAS ACABAT',
    esperaOtros: 'Espera que acabin els altres',
    atajosSinReinicio: 'P / Esc pausa · F / Retorn recol·loca',
    empate: 'EMPAT!',
    gana: 'Guanya',
    nuevoRecord: 'Nou rècord personal!',
    record: 'Rècord personal',
    sinRecord: 'Sense marca anterior',
    pendiente: 'Cursa sense acabar',
    vueltasHechas: 'voltes completades',
    listo: 'Models a punt. Tria el mode, el cotxe i comença.',
    error: 'No s’ha pogut carregar el joc. Obre Models i ajustos.',
    entrenamiento: 'Sortida de prova: rècord desactivat.',
    avisoGuardado: 'No es poden desar ajustos en aquest navegador.',
    total: 'Temps total',
    juega: 'SORTIDA!',
    noSonido: 'El so no està disponible en aquest navegador.',
  },
  en: {
    circuitosMenu: "Tracks",
    nivelFacil: "Easy",
    nivelMedio: "Medium",
    nivelDificil: "Hard",
    nivelPractica: "Practice",
    prestacionesMenu: "Performance",
    opcionesMenu: "Options",
    vehiculoMenu: "Vehicle",
    cocheAnterior: "Previous car",
    cocheSiguiente: "Next car",
    controlesMenu: "Controls",
    accionControl: "Action",
    acelerarControl: "Accelerate",
    frenarControl: "Brake and reverse",
    girarControl: "Steer",
    marchasControl: "Shift down / up",
    cambiosAutomaticosControl: "Automatic gears",
    cajaAutomaticaAyuda: "The car changes gear automatically.",
    tutorialProgresoError: "Could not save your tutorial completion. Check browser storage.",
    derrapeControl: "Drift",
    recuperarControl: "Return to the last checkpoint",
    shiftIzq: "Left Shift",
    shiftDer: "Right Shift",
    miniturboControl: "Release Shift after charging the drift meter to activate the mini-turbo.",
    pausaControl: "Pause or resume",
    reinicioControl: "Restart race",
    espacioControl: "Start or resume",
    espacioTecla: "Space",
    puntaExpositor: "Top speed",
    acelExpositor: "Acceleration",
    frenoExpositor: "Braking",
    rasgoExpositor: "Special ability",
    inspeccionVehiculo: 'PIT LANE · VEHICLE INSPECTION',
    arrastraGirar: 'Drag to rotate · ← / → arrow keys',
    guiaPista: 'QUICK TRACK GUIDE',
    detallesPista: 'TRACK DETAILS',
    objetosPista: 'ITEMS & EFFECTS',
    consejoRapido: 'FAST-LAP TIP',
    controlesPista: 'checkpoints',
    notaObjetos: 'Rocks and bananas can be disabled in Options; nitro stays active.',
    objetoNitro: 'Nitro pads',
    objetoRoca: 'Rocks',
    objetoPlatano: 'Bananas',
    objetoRocaHelada: 'Icy rocks',
    objetoPlacaHielo: 'Ice patches',
    objetoDesactivado: 'OFF',
    efectoNitroPista: 'Cross while moving on asphalt: +35% top speed and 2.5× acceleration for 3 s. 6 s cooldown.',
    efectoRocaPista: 'An impact stuns you for 1.5 s and cancels nitro and drift.',
    efectoPlatanoPista: 'Cuts speed to 45%, spins you for 1.2 s, and respawns after 10 s.',
    efectoHieloPista: 'Reduces lateral grip to 32% and steering to 80% of normal.',
    descripcionCosta: 'Race along the coast past palms and water through linked turns. Its 13 checkpoints reward a clean racing line.',
    consejoCosta: 'Keep your wheels on asphalt: grass cuts speed and acceleration. Charge a drift before each turn and release Shift on exit; save nitro for straights.',
    descripcionCumbre: 'An alpine 2.41 km course with 17 checkpoints, 34 m of elevation and five ice patches across raised crossings.',
    consejoCumbre: 'Slow before the ice and enter straight: lateral grip drops sharply. Avoid sudden steering; correct your line before the patch and accelerate once grip returns.',
    descripcionNeon: 'A 3.74 km night run with 17 checkpoints through neon-lit canals and elevated crossings.',
    consejoNeon: 'Stay on the roadway at elevated crossings and hit checkpoints in order. Drift out of turns; use nitro on straights and avoid cutting off-road.',
    descripcionTutorial: 'A practice track with 18 checkpoints, four rocks, five bananas, four nitro zones and seven ice patches.',
    consejoTutorial: 'Use the usual controls. Gear changes are automatic. Dodge rocks and bananas, trigger nitro by crossing its zones, and steer gently over ice.',
    tutorialPasos: [
      { titulo: 'Accelerate', texto: 'Hold W or ↑ to start moving. Gear changes are automatic, so you can focus on driving.' },
      { titulo: 'Steer', texto: 'While moving, press A or D; you can also use ← and → to take corners.' },
      { titulo: 'Brake and reverse', texto: 'Press S or ↓ to brake. Keep holding it while stopped to reverse.' },
      { titulo: 'Use a mini-turbo', texto: 'While accelerating, hold Shift and steer to charge a drift. Release Shift when the meter fills to boost.' },
      { titulo: 'Nitro, obstacles and ice', texto: 'Nitro activates when you cross a zone while moving on asphalt. Avoid rocks and bananas; ice reduces grip. I will give you tips as you reach each area. Once you have seen every tip, the other tracks and game modes will unlock on the home page.' },
    ],
    tutorialAvisos: {
      checkpoint: { titulo: 'Follow the checkpoints', texto: 'Cross each gate in order and stay on asphalt. The HUD arrow points to the next one; missing a gate prevents you from completing the lap.' },
      nitro: { titulo: 'Nitro activated!', texto: 'Nitro zones activate when crossed while moving on asphalt. Use the boost on a straight and let the zone recharge.' },
      obstaculos: { titulo: 'Obstacles ahead!', texto: 'Avoid rocks: hitting one stuns you. Bananas make you spin and slow you down; steer around both.' },
      hielo: { titulo: 'Easy on the ice', texto: 'Grip is lower here. Brake before the patch, avoid sudden steering, and correct your line gently.' },
    },
    tutorialNumero: 'STEP {paso} OF {total}',
    tutorialConsejo: 'TRACK TIP',
    tutorialEmpezar: 'Start lesson',
    tutorialContinuar: 'Continue',
    tutorialPracticar: 'Keep practicing',
    empezarTutorial: 'START TUTORIAL →',
    tutorialCompletado: 'Tutorial complete. Return to the menu to choose a track and mode.',
    tutorialPendientes: 'To unlock the rest, you still need to: {lista}. Keep practising from here.',
    tutorialRetomar: 'Keep practising',
    tutorialObjetivos: {
      checkpoint: 'pass a checkpoint', nitro: 'drive over a nitro pad',
      obstaculos: 'approach the obstacles', hielo: 'drive across the ice',
    },
    ajustesCarrera: "Race options",
    expositorNoDisponible: "3D preview unavailable",
    frenteRecord: "vs. previous best",
    orientacion: 'Split orientation',
    horizontal: 'Horizontal',
    lados: 'Left and right',
    apiladas: 'Top and bottom',
    omitido: 'Checkpoint missed',
    volverAsfalto: 'Return to the road',
    golpeRoca: 'Rock hit',

    unaVuelta: 'ONE LAP.',
    dosVueltas: 'TWO LAPS.',
    tresVueltas: 'THREE LAPS.',
    distanciaCarrera: 'Laps',
    aFondo: 'FULL THROTTLE.',
    intro: 'Boost pads, obstacles and corners. Beat your best or challenge someone beside you.',
    local: '1–2 PLAYERS · LOCAL',
    configura: 'SET UP YOUR RACE',
    modo: 'Game mode',
    unJugador: '1 player',
    dosJugadores: '2 players',
    contrarreloj: 'Time trial',
    pantallaDividida: 'Split screen',
    cocheJ1: 'P1 car',
    cocheJ2: 'P2 car',
    clasico: 'Classic',
    mustang: 'Mustang',
    monster: 'Monster Truck',
    retro: 'Retro',
    moto: 'Motorcycle',
    deportivo: 'Sports car',
    clasicoPerfil: 'Balanced',
    mustangPerfil: 'Powerful drifter',
    motoPerfil: 'Light and agile',
    monsterPerfil: 'Grip on grass',
    retroPerfil: 'Progressive steering',
    deportivoPerfil: 'Fast and precise',
    pista: 'Track',
    ciudadNeon: 'Neon City',
    circuitoTutorial: 'Tutorial Circuit',
    avisoNeon: '3.74 km · 17 checkpoints · 8 nitro zones',
    rocasHeladas: 'Icy rocks',
    obstaculos: 'Rocks and bananas',
    sonido: 'Sound',
    radioEtiqueta: 'RACE CIRCUIT RADIO',
    radioPista: 'ALEX PRODUCTIONS · ENGINE',
    radioActivar: '▶ PLAY MUSIC',
    radioSilenciar: '🔇 MUTE',
    radioActivarSonido: '🔊 UNMUTE',
    fantasmaPersonal: 'Personal ghost',
    fantasmaSprint: 'Race against your best recorded sprint.',
    fantasmaCarrera: 'Race against your best recorded race in this format.',
    idioma: 'Language',
    cargando: 'Loading models…',
    empezar: 'START RACE →',
    controlesJ1: 'WASD · Q/E −/+ · Left Shift drift · F recover',
    controlesJ2: 'Arrow keys · K/L −/+ · Right Shift drift · Enter recover',
    modelos: 'Models and settings',
    ajustarInicio:
      'In Track view, Shift + click tests a different start for P1. Personal best saving is disabled for that session.',
    pausa: 'Pause',
    menu: 'Menu',
    recorrido: 'TRACK',
    preparate: 'ACCELERATE WHEN YOU SEE 1',
    salidaAnticipada: 'False start',
    enPausa: 'RACE PAUSED',
    pausaAyuda: 'The clock, boosts and objects are paused.',
    continuar: 'Resume',
    reiniciar: 'Restart · R',
    verCircuito: 'Track view',
    volverConducir: 'Return to driving',
    volverMenu: 'Back to menu',
    banderaCuadros: 'CHEQUERED FLAG',
    otraCarrera: 'Race again',
    atajos: 'P / Esc pause · R restart · F / Enter recover',
    vuelta: 'LAP',
    tiempo: 'TIME',
    posicion: 'POSITION',
    mejorVuelta: 'BEST LAP',
    control: 'CHECKPOINT',
    meta: 'FINISH',
    cumbre: 'Frozen Peak',
    avisoHielo: 'Less grip on blue ice patches',
    nieve: 'Snow',
    hielo: 'Ice',
    asfalto: 'Road',
    cesped: 'Grass',
    recolocar: 'Recover',
    platano: 'Watch out for the banana!',
    derrapeNombre: 'DRIFT',
    miniturbo: 'MINI-TURBO',
    recuperando: 'Recovering…',
    sentido: 'Wrong way',
    completada: 'RACE COMPLETE!',
    finalizado: 'YOU HAVE FINISHED',
    esperaOtros: 'Wait for the others to finish',
    atajosSinReinicio: 'P / Esc pause · F / Enter recover',
    empate: 'DRAW!',
    gana: 'Winner',
    nuevoRecord: 'New personal best!',
    record: 'Personal best',
    sinRecord: 'No previous best',
    pendiente: 'Race unfinished',
    vueltasHechas: 'laps completed',
    listo: 'Models ready. Choose a mode, a car and start.',
    error: 'The game could not load. Open Models and settings.',
    entrenamiento: 'Test starting position: personal best saving disabled.',
    avisoGuardado: 'Settings cannot be saved in this browser.',
    total: 'Total time',
    juega: 'GO!',
    noSonido: 'Sound is unavailable in this browser.',
  },
};

const poner = (e, valor) => {
  const s = String(valor);
  if (e.textContent !== s) e.textContent = s;
};
const INICIO = -126;
const BARRIDO = 252;
const angulo = (valor, maximo) => INICIO + BARRIDO * Math.min(1, Math.max(0, valor / maximo));
function puntoDial(grados, radio) {
  const a = grados * Math.PI / 180;
  return [100 + Math.sin(a) * radio, 100 - Math.cos(a) * radio];
}
function arco(desde, hasta, radio) {
  const a = puntoDial(desde, radio), b = puntoDial(hasta, radio);
  return `M ${a} A ${radio} ${radio} 0 ${hasta - desde > 180 ? 1 : 0} 1 ${b}`;
}
function esfera(maximo) {
  const marcas = [];
  for (let kmh = 0; kmh <= maximo; kmh += 5) {
    const grados = angulo(kmh, maximo), mayor = kmh % 20 === 0;
    const [x1, y1] = puntoDial(grados, mayor ? 83 : 88);
    const [x2, y2] = puntoDial(grados, 93);
    marcas.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${mayor ? 'mayor' : ''}"/>`);
    if (mayor) {
      const [x, y] = puntoDial(grados, 72);
      marcas.push(`<text x="${x}" y="${y}">${kmh}</text>`);
    }
  }
  return `<svg viewBox="0 0 200 178" aria-hidden="true" class="dial-esfera">
    <path class="dial-carril" d="${arco(INICIO, INICIO + BARRIDO, 96)}"/>
    <path class="dial-limite" data-ref="zonaRoja"/>
    <path class="dial-carga" d="${arco(INICIO, INICIO + BARRIDO, 96)}" pathLength="100" data-ref="arco"/>
    <g class="dial-marcas">${marcas.join('')}</g>
    <g data-ref="aguja"><path class="dial-aguja" d="M 100 5 L 103 43 L 100 56 L 97 43 Z"/></g>
  </svg>`;
}

function ordenarParrilla(jugadores) {
  // Con los mismos controles validados, va delante quien está más cerca del siguiente.
  const distancia = (j) => {
    const puerta = j.carrera.puertas[j.carrera.control];
    return Math.hypot(puerta.x - j.estado.x, puerta.z - j.estado.z);
  };
  return [...jugadores].sort((a, b) =>
    b.carrera.vueltasCompletadas - a.carrera.vueltasCompletadas ||
    b.carrera.control - a.carrera.control ||
    (a.carrera.fase === 'terminada' ? a.carrera.tiempo - b.carrera.tiempo : distancia(a) - distancia(b)) ||
    a.id - b.id);
}

export function crearInterfaz() {
  let idioma = 'es',
    transmisionAutomatica = false,
    referencias = [];
  function traducir(nuevo) {
    idioma = Object.hasOwn(TEXTOS, nuevo) ? nuevo : 'es';
    document.documentElement.lang = idioma;
    document
      .querySelectorAll('[data-i18n]')
      .forEach((e) => poner(e, TEXTOS[idioma][e.dataset.i18n] ?? e.dataset.i18n));
  }
  const contenedor = document.getElementById('huds');
  let mapa;
  function crearHuds(jugadores, pantallas, trazadoMapa) {
    mapa = trazadoMapa;
    contenedor.replaceChildren();
    referencias = [];
    jugadores.forEach((j, i) => {
      const h = document.createElement('section');
      h.className = 'jugador-hud';
      h.style.setProperty('--jugador', j.color);
      h.dataset.id = j.id;
      const maximo = Math.ceil(
        j.definicion.conduccion.velocidadMaxima * 3.6 * j.nitro.config.factorVelocidad / 20,
      ) * 20;
      h.innerHTML = `
        <div class="hud-crono">
          <div class="hud-cabecera"><strong data-ref="vuelta"></strong><span data-i18n="vuelta"></span></div>
          <dl class="hud-tiempos">
            <div><dt data-i18n="tiempo"></dt><dd data-ref="tiempo"></dd></div>
            <div><dt data-i18n="vuelta"></dt><dd data-ref="parcial"></dd></div>
            <div><dt data-i18n="mejorVuelta"></dt><dd data-ref="mejor"></dd></div>
          </dl>
        </div>
        <div class="hud-puesto"><span data-i18n="posicion"></span><strong data-ref="posicion"></strong>
          ${jugadores.length > 1 ? `<small>J${j.id}</small>` : ''}</div>
        <div class="hud-navegacion">
          <div class="hud-mapa"><canvas width="320" height="320" data-ref="mapa"></canvas></div>
          <div class="hud-control"><i></i><span data-i18n="control"></span> <b data-ref="control"></b></div>
        </div>
        <div class="hud-instrumentos"><div class="dial" data-ref="dial">
          ${esfera(maximo)}
          <div class="dial-lectura"><small>KM/H</small><strong data-ref="velocidad">0</strong>
            <span class="dial-auto">${transmisionAutomatica ? 'AUTO' : 'MAN'} <b data-ref="marcha">N</b></span></div>
        </div>
        <div class="motor-panel"><span data-ref="motor"></span><div class="rpm-barra"><i data-ref="rpm"></i></div></div>
        <div class="hud-efecto"><span data-ref="efecto"></span><div class="barra-nitro"><span data-ref="nitro"></span></div></div>
        <div class="hud-derrape" data-ref="derrapePanel"><span data-ref="derrapeTexto"></span><div class="barra-derrape"><i data-ref="derrapeCarga"></i></div></div></div>
        <button class="recolocar" data-ref="recolocar" data-jugador="${j.id}" type="button"><kbd>${i ? '↵' : 'F'}</kbd> <span data-i18n="recolocar"></span></button>
        <p class="hud-aviso" data-ref="aviso" hidden></p>
        <div class="hud-finalizado" data-ref="finalizado" hidden aria-live="polite">
          <strong data-i18n="finalizado"></strong><span data-ref="tiempoFinal"></span>
          <small data-i18n="esperaOtros"></small>
        </div>`;
      const p = pantallas[i];
      Object.assign(h.style, {
        left: p.left + 'px',
        top: p.top + 'px',
        width: p.w + 'px',
        height: p.h + 'px',
      });
      contenedor.append(h);
      const r = Object.fromEntries([...h.querySelectorAll('[data-ref]')].map(e => [e.dataset.ref, e]));
      referencias.push({ ...r, maximo, ctx: r.mapa.getContext('2d') });
    });
    traducir(idioma);
  }
  function pintar(jugadores) {
    const t = TEXTOS[idioma];
    const parrilla = ordenarParrilla(jugadores);
    jugadores.forEach((j, i) => {
      const r = referencias[i];
      if (!r) return;
      const c = j.carrera;
      const terminado = c.fase === 'terminada';
      r.finalizado.hidden = !terminado;
      r.finalizado.parentElement.classList.toggle('finalizado', terminado);
      if (terminado) poner(r.tiempoFinal, formatearTiempo(c.tiempo));
      poner(r.vuelta, Math.min(c.vueltasCompletadas + 1, c.vueltas) + '/' + c.vueltas);
      poner(r.posicion, (parrilla.indexOf(j) + 1) + '/' + parrilla.length);
      poner(r.tiempo, formatearTiempo(c.tiempo));
      poner(r.parcial, formatearTiempo(c.fase === 'terminada' ? c.tiemposVuelta.at(-1) : c.tiempo - c.inicioVuelta));
      poner(r.mejor, c.tiemposVuelta.length ? formatearTiempo(Math.min(...c.tiemposVuelta)) : '—');
      poner(r.control, c.control === c.puertas.length - 1 ? t.meta : (c.control + 1) + '/' + (c.puertas.length - 1));
      const kmh = Math.abs(j.estado.velocidad) * 3.6;
      const limite = (j.limiteHud ?? j.definicion.conduccion.velocidadMaxima) * 3.6;
      const fraccion = Math.min(1, kmh / r.maximo);
      poner(r.velocidad, Math.round(kmh));
      const cambio = j.estado.cambio;
      r.ultimaMarcha = j.estado.velocidad < -.06 ? 'R' : cambio.marcha;
      r.rpm.style.width = Math.min(100, cambio.rpm / 7000 * 100) + '%';
      r.rpm.style.background = cambio.rpm >= 6200 ? '#ff4242' : 'var(--jugador)';
      const textosMotor = { es: ['MOTOR CALADO · Baja a 1ª', 'SUBE MARCHA'], ca: ['MOTOR CALAT · Baixa a 1a', 'PUJA MARXA'], en: ['ENGINE STALLED · Shift to 1st', 'SHIFT UP'] }[idioma];
      poner(
        r.motor,
        !transmisionAutomatica && cambio.calado
          ? textosMotor[0]
          : !transmisionAutomatica && cambio.rpm >= 6200 && cambio.marcha < 6
            ? textosMotor[1]
            : Math.round(cambio.rpm) + ' RPM',
      );
      poner(r.marcha, r.ultimaMarcha);
      r.aguja.setAttribute('transform', `rotate(${angulo(kmh, r.maximo)} 100 100)`);
      r.arco.setAttribute('stroke-dasharray', `${fraccion * 100} 100`);
      if (r.ultimoLimite !== limite) {
        r.zonaRoja.setAttribute('d', arco(angulo(limite * .90, r.maximo), angulo(limite, r.maximo), 96));
        r.ultimoLimite = limite;
      }
      const calor = Math.min(1, Math.max(0, (kmh / limite - .85) / .15));
      r.dial.style.setProperty('--calor', Math.round(calor * 100) + '%');
      if (!contenedor.hidden) mapa?.pintar(r.ctx, j, jugadores);
      poner(
        r.efecto,
        j.derrape.impulso > 0
          ? t.miniturbo + ' · ' + j.derrape.impulso.toFixed(1) + ' s'
          : j.nitro.restante > 0
            ? 'NITRO · ' + j.nitro.restante.toFixed(1) + ' s'
            : j.cesped > 0
              ? (j.nieve ? t.nieve : t.cesped)
              : (j.hielo ? t.hielo : t.asfalto),
      );
      r.nitro.style.width =
        Math.min(100, (j.nitro.restante / Math.max(0.001, j.nitro.config.duracion)) * 100) + '%';
      const nivelDerrape = j.derrape.nivel || j.derrape.nivelImpulso;
      const colorDerrape = nivelDerrape
        ? j.derrape.config.niveles[nivelDerrape - 1].color
        : '#ffffff66';
      poner(r.derrapeTexto, j.derrape.impulso > 0 ? t.miniturbo : t.derrapeNombre);
      r.derrapeCarga.style.width =
        Math.min(100, (j.derrape.carga / Math.max(0.001, j.derrape.config.cargaMaxima)) * 100) + '%';
      r.derrapePanel.style.setProperty('--color-derrape', colorDerrape);
      r.derrapePanel.dataset.nivel = String(nivelDerrape);
      r.derrapePanel.classList.toggle('activo', j.derrape.activo || j.derrape.impulso > 0);
      r.recolocar.classList.toggle('control-pendiente', c.controlOmitido);
      const aviso = j.aturdimiento > 0
        ? t.golpeRoca + ' · ' + j.aturdimiento.toFixed(1) + ' s'
        : j.penalizacionSalida > 0
        ? t.salidaAnticipada + ' · ' + j.penalizacionSalida.toFixed(1) + ' s'
        : j.recuperando > 0
          ? t.recuperando + ' ' + j.recuperando.toFixed(1) + ' s'
          : c.controlOmitido ? t.omitido
          : j.cesped >= .5 ? t.volverAsfalto
          : j.trompo > 0
            ? t.platano
            : j.malSentido
              ? t.sentido
              : '';
      poner(r.aviso, aviso);
      r.aviso.hidden = !aviso;
    });
  }
  return {
    traducir,
    crearHuds,
    pintar,
    setTransmisionAutomatica(automatica) {
      transmisionAutomatica = automatica;
    },
    get t() {
      return TEXTOS[idioma];
    },
  };
}

export function crearMinimapa(circuito, puertas, nombresAsfalto) {
  const base = document.createElement('canvas');
  base.width = base.height = 1024;
  const fondo = base.getContext('2d'),
    triangulos = [],
    caja = new THREE.Box3(),
    v = new THREE.Vector3();
  const nombres = new Set(nombresAsfalto.map((n) => THREE.PropertyBinding.sanitizeNodeName(n)));
  circuito.traverse((m) => {
    if (!m.isMesh) return;
    let apto = false;
    for (let p = m; p; p = p.parent) {
      if (nombres.has(THREE.PropertyBinding.sanitizeNodeName(p.name))) apto = true;
      if (p === circuito) break;
    }
    if (!apto) return;
    const a = m.geometry.attributes.position,
      ind = m.geometry.index,
      n = ind ? ind.count : a.count;
    for (let i = 0; i < n; i += 3) {
      const puntos = [];
      for (let k = 0; k < 3; k++) {
        v.fromBufferAttribute(a, ind ? ind.getX(i + k) : i + k).applyMatrix4(m.matrixWorld);
        caja.expandByPoint(v);
        puntos.push({ x: v.x, z: v.z });
      }
      triangulos.push(puntos);
    }
  });
  // Rasterizar la carretera una sola vez, también para el segundo jugador.
  const centro = caja.getCenter(new THREE.Vector3());
  const escala = 980 / Math.max(1, caja.max.x - caja.min.x, caja.max.z - caja.min.z);
  const px = x => 512 + (x - centro.x) * escala;
  const py = z => 512 + (z - centro.z) * escala;
  fondo.fillStyle = fondo.strokeStyle = '#a7e9ee';
  fondo.lineWidth = 0.65;
  for (const [a, b, c] of triangulos) {
    fondo.beginPath();
    fondo.moveTo(px(a.x), py(a.z));
    fondo.lineTo(px(b.x), py(b.z));
    fondo.lineTo(px(c.x), py(c.z));
    fondo.closePath();
    fondo.fill();
    fondo.stroke();
  }
  return {
    pintar(ctx, piloto, jugadores) {
      const ancho = ctx.canvas.width, mitad = ancho / 2, zoom = ancho / 130;
      ctx.clearRect(0, 0, ancho, ancho);
      ctx.save();
      ctx.translate(mitad, mitad);
      ctx.rotate(piloto.estado.rumbo);
      ctx.scale(zoom, zoom);
      const { x, z } = piloto.estado;
      ctx.drawImage(base, -px(x) / escala, -py(z) / escala, base.width / escala, base.height / escala);
      const puerta = puertas[piloto.carrera.control];
      ctx.beginPath();
      ctx.arc(puerta.x - x, puerta.z - z, 2.6, 0, Math.PI * 2);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = '#ffe244';
      ctx.stroke();
      for (const j of jugadores) {
        if (j === piloto || j.carrera.fase === 'terminada') continue;
        ctx.beginPath();
        ctx.arc(j.estado.x - x, j.estado.z - z, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = j.color;
        ctx.fill();
        ctx.lineWidth = .8;
        ctx.strokeStyle = '#091b29';
        ctx.stroke();
      }
      ctx.restore();
      ctx.save();
      ctx.translate(mitad, mitad);
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(10, 10);
      ctx.lineTo(0, 6);
      ctx.lineTo(-10, 10);
      ctx.closePath();
      ctx.fillStyle = '#fff';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#102335';
      ctx.stroke();
      ctx.fill();
      ctx.restore();
    },
  };
}
