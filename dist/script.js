/* Race Circuit — HTML, CSS y JavaScript sin frameworks. */
(() => {
  'use strict';

  const translations = {
    es: {
      pageTitle: 'Race Circuit — Un mundo en cada curva',
      ribbonLaps: '1–3 VUELTAS',
      ribbonFun: 'BUENOS RATOS',
      metaDescription:
        'Compite en Costa Turbo, Ciudad Neón y Cumbre Helada. Juega a Race Circuit en solitario o a pantalla dividida desde el navegador.',
      skip: 'Saltar al contenido',
      navLabel: 'Navegación principal',
      navGame: 'El juego',
      navGarage: 'Garaje',
      navWorlds: 'Circuitos',
      navTeam: 'El equipo',
      language: 'Idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      heroEyebrow: 'CARRERAS ARCADE EN 3D',
      heroTitle1: 'Un mundo nuevo',
      heroTitle2: 'en cada curva.',
      heroDescription:
        'Acelera junto al mar, cruza los canales de Ciudad Neón o derrapa en la nieve. Bate tu récord o reta a quien tengas al lado.',
      exploreWorlds: 'Elegir circuito',
      laps: 'vueltas',
      players: 'jugadores locales',
      manyWorlds: '3 circuitos',
      madeToHaveFun: 'HECHO PARA DIVERTIRSE',
      heroCaptureLabel: 'CAPTURA DE COSTA TURBO',
      gameEyebrow: 'CÓMO SE JUEGA',
      gameTitle: 'Una carrera sencilla.\nUn montón de posibilidades.',
      gameDescription:
        'Elige el coche y decide si prefieres un sprint de una vuelta o una carrera de dos o tres. Aprovecha el nitro al salir de las curvas.',
      plannedTag: 'Cambio manual · 6 marchas',
      rule1Title: 'Pasa por cada control',
      rule1Text: 'Cruza los controles en orden y en el sentido correcto para que cuente la vuelta.',
      rule2Title: 'Tu mejor tiempo',
      rule2Text:
        'Activa el fantasma personal para competir contra la grabación de tu mejor carrera.',
      rule3Title: 'Un rival en la salida',
      rule3Text:
        'Compartid teclado y jugad a pantalla dividida. Gana quien complete primero las vueltas elegidas.',
      garageEyebrow: 'ELIGE TU MÁQUINA',
      garageTitle: 'Un garaje para probarlos todos.',
      garageIntro:
        'Elige uno de los seis vehículos: entrará automáticamente al garaje y cerrará el portón. Compara sus prestaciones y prueba tu favorito.',
      chooseVehicle: 'Elige un vehículo',
      garageSelectionLabel: 'CONFIGURACIÓN DE VEHÍCULO',
      garageTelemetryLabel: 'DATOS DE RENDIMIENTO',
      garageLiveLabel: 'FICHA TÉCNICA',
      garageStats: 'Prestaciones del vehículo',
      previousVehicle: 'Vehículo anterior',
      nextVehicle: 'Vehículo siguiente',
      garageDriveStart: 'Mover coche',
      garageDriveStop: 'Volver al expositor',
      garageDriveHint: 'W / ↑ acelera · S / ↓ marcha atrás · A D / ← → giran · Esc vuelve',
      garageCanvasLabel: 'Vista 3D del coche. Entra automáticamente al garaje al seleccionarlo. Usa WASD o las flechas para moverlo.',
      garageTouchControls: 'Controles táctiles de conducción',
      driveForward: 'Avanzar',
      driveReverse: 'Marcha atrás',
      driveLeft: 'Girar a la izquierda',
      driveRight: 'Girar a la derecha',
      garageSpeed: 'Velocidad punta',
      garageAcceleration: 'Aceleración',
      garageBraking: 'Frenada',
      garageHandling: 'Giro máximo',
      testVehicle: 'Probar este vehículo',
      loadingVehicle: 'Cargando vehículo…',
      vehicleLoadError: 'No se ha podido cargar este vehículo. Prueba otro o inténtalo de nuevo.',
      garageUnavailable: 'Vista 3D no disponible en este navegador.',
      clasico: 'Clásico',
      mustang: 'Mustang',
      moto: 'Moto',
      monster: 'Monster Truck',
      retro: 'Retro',
      deportivo: 'Deportivo',
      worldEyebrow: 'TRES CIRCUITOS',
      worldTitle: '¿Dónde será la próxima carrera?',
      worldIntro:
        'Elige una pista y pulsa «Correr aquí». En el menú podrás ajustar las vueltas y jugar en solitario o con otra persona.',
      chooseWorld: 'Elige un circuito',
      world1Type: '01 / TROPICAL',
      world1Name: 'Costa Turbo',
      world1Short: 'Sol, palmeras y curvas junto al mar.',
      world1Description:
        'Un circuito costero entre palmeras, agua turquesa y curvas llenas de color.',
      world2Type: '02 / NOCTURNO',
      world2Name: 'Ciudad Neón',
      world2Short: 'Una ciudad que ilumina cada curva.',
      world2Description:
        'Cruza los canales por una pista elevada con 17 controles y 8 zonas de nitro entre torres de neón.',
      world3Type: '03 / MONTAÑA',
      world3Name: 'Cumbre Helada',
      world3Short: 'Aire fresco y carreteras entre montañas.',
      world3Description:
        'Corre entre pinos y telecabinas. Anticipa las cinco placas de hielo para mantener la trazada.',
      coastAlt: 'Un coche en el asfalto de Costa Turbo, entre palmeras y junto al agua',
      neonAlt: 'Curvas elevadas de Ciudad Neón sobre los canales iluminados en rosa y azul.',
      alpineAlt: 'Un coche en Cumbre Helada, entre pinos nevados, montañas y un refugio',
      gameScreenshot: 'Captura del juego',
      raceHere: 'Correr aquí',
      objectsEyebrow: 'MODELOS Y OBJETOS DE PISTA',
      objectsTitle: 'Cada pieza cumple una función.',
      objectsIntro:
        'La zona de nitro usa un modelo GLB. Las rocas y los plátanos se generan con geometría de Three.js y también cambian la carrera.',
      nitroModelType: 'GLB · IMPULSO',
      proceduralType: 'OBJETO 3D · NO GLB',
      nitroName: 'Zona de nitro',
      nitroModelText:
        'Al cruzarla en movimiento sobre asfalto, aumenta durante 3 s la velocidad máxima un 35 % y multiplica por 2,5 la aceleración. Se recarga en 6 s.',
      bananaName: 'Plátano',
      bananaText:
        'Se genera con geometría de Three.js. Reduce la velocidad al 45 %, provoca un trompo de 1,2 s y reaparece tras 10 s.',
      rockText:
        'La normal es de piedra; la variante helada lleva cristales y nieve. Ambas aturden el coche 1,5 s y cancelan el derrape y el nitro.',
      rockVariantsName: 'Dos tipos de roca',
      rockNormalName: 'Normal',
      rockIceName: 'Helada',
      controlsEyebrow: 'CONTROLES',
      controlsTitle: 'Al volante,\nsin complicaciones.',
      controlsDescription:
        'Acelera, frena y mantén pulsado el freno para ir marcha atrás. La dirección se suaviza a alta velocidad.',
      cameraText: 'Cámara de seguimiento para cada jugador, más amplia durante el nitro.',
      chooseMode: 'Elige el número de jugadores',
      soloMode: '1 jugador',
      duoMode: '2 jugadores',
      arrowLabel: 'FLECHAS',
      accelerate: 'Acelerar',
      brake: 'Frenar / marcha atrás',
      turn: 'Girar',
      gears: 'Bajar / subir marcha',
      drift: 'Derrapar',
      soloDescription:
        'Compite contra tu récord con WASD o las flechas. F te recoloca en el último control.',
      duoDescription: 'En pantalla dividida, J1 usa WASD y J2 las flechas.',
      startSoloRace: 'Empezar contrarreloj',
      startDuoRace: 'Jugar a pantalla dividida',
      wasdP1: 'J1 / WASD',
      arrowsP2: 'J2 / FLECHAS',
      controlNote: 'P o Esc pausa. R reinicia la carrera. F recoloca a J1 y Enter a J2.',
      teamEyebrow: 'DETRÁS DE LA LÍNEA DE SALIDA',
      teamTitle: 'Tres compañeros.\nUna idea en marcha.',
      teamIntro:
        'Somos Ian, Eric y Wassim. Hemos creado los coches y los circuitos de Race Circuit en Blender.',
      ianRole: 'Web del proyecto',
      teamRole: 'Equipo del proyecto',
      developmentTitle: 'Del modelado a la carrera',
      developmentText:
        'Three.js dibuja los circuitos en el navegador y Rapier calcula las colisiones. También puedes correr en el Prototipo nostálgico desde el menú.',
      playEyebrow: 'LA PRÓXIMA PARADA',
      playTitle: 'Nos vemos en\nla línea de salida.',
      playDescription:
        'Corre a contrarreloj o comparte el teclado en pantalla dividida. Puedes cambiar de circuito y elegir las vueltas antes de salir.',
      playNow: 'Jugar ahora',
      playNote: '1–2 jugadores locales · Teclado',
      footerText: 'Un proyecto de Ian Castillo, Eric Abidal y Wassim Akka.',
      backTop: 'Volver arriba',
    },
    ca: {
      pageTitle: 'Race Circuit — Un món a cada revolt',
      ribbonLaps: '1–3 VOLTES',
      ribbonFun: 'BONS MOMENTS',
      metaDescription:
        'Competeix a Costa Turbo, Ciutat Neó i Cim Gelat. Juga a Race Circuit tot sol o en pantalla dividida des del navegador.',
      skip: 'Saltar al contingut',
      navLabel: 'Navegació principal',
      navGame: 'El joc',
      navGarage: 'Garatge',
      navWorlds: 'Circuits',
      navTeam: 'L’equip',
      language: 'Idioma',
      openMenu: 'Obrir menú',
      closeMenu: 'Tancar menú',
      heroEyebrow: 'CURSES ARCADE EN 3D',
      heroTitle1: 'Un món nou',
      heroTitle2: 'a cada revolt.',
      heroDescription:
        'Accelera vora el mar, travessa els canals de Ciutat Neó o derrapa a la neu. Bat el teu rècord o desafia qui tinguis al costat.',
      exploreWorlds: 'Tria un circuit',
      laps: 'voltes',
      players: 'jugadors locals',
      manyWorlds: '3 circuits',
      madeToHaveFun: 'FET PER DIVERTIR-SE',
      heroCaptureLabel: 'CAPTURA DE COSTA TURBO',
      gameEyebrow: 'COM S’HI JUGA',
      gameTitle: 'Una cursa senzilla.\nUn munt de possibilitats.',
      gameDescription:
        'Tria el cotxe i decideix si prefereixes un esprint d’una volta o una cursa de dues o tres. Aprofita el nitro en sortir dels revolts.',
      plannedTag: 'Canvi manual · 6 marxes',
      rule1Title: 'Passa per cada control',
      rule1Text: 'Passa pels controls en ordre i en el sentit correcte perquè compti la volta.',
      rule2Title: 'El teu millor temps',
      rule2Text:
        'Activa el fantasma personal per competir contra l’enregistrament de la teva millor cursa.',
      rule3Title: 'Un rival a la sortida',
      rule3Text:
        'Compartiu teclat i jugueu en pantalla dividida. Guanya qui completi primer les voltes triades.',
      garageEyebrow: 'TRIA LA TEVA MÀQUINA',
      garageTitle: 'Un garatge per provar-los tots.',
      garageIntro:
        'Tria un dels sis vehicles: entrarà automàticament al garatge i tancarà el portal. Compara’n les prestacions i prova el teu preferit.',
      chooseVehicle: 'Tria un vehicle',
      garageSelectionLabel: 'CONFIGURACIÓ DEL VEHICLE',
      garageTelemetryLabel: 'DADES DE RENDIMENT',
      garageLiveLabel: 'FITXA TÈCNICA',
      garageStats: 'Prestacions del vehicle',
      previousVehicle: 'Vehicle anterior',
      nextVehicle: 'Vehicle següent',
      garageDriveStart: 'Mou el cotxe',
      garageDriveStop: 'Torna a l’expositor',
      garageDriveHint: 'W / ↑ accelera · S / ↓ marxa enrere · A D / ← → giren · Esc torna',
      garageCanvasLabel: 'Vista 3D del cotxe. Entra automàticament al garatge en seleccionar-lo. Usa WASD o les fletxes per moure’l.',
      garageTouchControls: 'Controls tàctils de conducció',
      driveForward: 'Avançar',
      driveReverse: 'Marxa enrere',
      driveLeft: 'Girar a l’esquerra',
      driveRight: 'Girar a la dreta',
      garageSpeed: 'Velocitat màxima',
      garageAcceleration: 'Acceleració',
      garageBraking: 'Frenada',
      garageHandling: 'Gir màxim',
      testVehicle: 'Prova aquest vehicle',
      loadingVehicle: 'Carregant vehicle…',
      vehicleLoadError: 'No s’ha pogut carregar aquest vehicle. Prova’n un altre o torna-ho a provar.',
      garageUnavailable: 'Vista 3D no disponible en aquest navegador.',
      clasico: 'Clàssic',
      mustang: 'Mustang',
      moto: 'Moto',
      monster: 'Monster Truck',
      retro: 'Retro',
      deportivo: 'Esportiu',
      worldEyebrow: 'TRES CIRCUITS',
      worldTitle: 'On serà la pròxima cursa?',
      worldIntro:
        'Tria un circuit i prem «Corre aquí». Al menú podràs triar les voltes i jugar tot sol o amb una altra persona.',
      chooseWorld: 'Tria un circuit',
      world1Type: '01 / TROPICAL',
      world1Name: 'Costa Turbo',
      world1Short: 'Sol, palmeres i revolts vora el mar.',
      world1Description:
        'Un circuit costaner entre palmeres, aigua turquesa i revolts plens de color.',
      world2Type: '02 / NOCTURN',
      world2Name: 'Ciutat Neó',
      world2Short: 'Una ciutat que il·lumina cada revolt.',
      world2Description:
        'Travessa els canals per una pista elevada amb 17 controls i 8 zones de nitro entre torres de neó.',
      world3Type: '03 / MUNTANYA',
      world3Name: 'Cim Gelat',
      world3Short: 'Aire fresc i carreteres entre muntanyes.',
      world3Description:
        'Corre entre pins i telecabines. Anticipa les cinc plaques de gel per mantenir la traçada.',
      coastAlt: 'Un cotxe a l’asfalt de Costa Turbo, entre palmeres i vora l’aigua',
      neonAlt: 'Revolts elevats de Ciutat Neó sobre els canals il·luminats de rosa i blau.',
      alpineAlt: 'Un cotxe a Cim Gelat, entre pins nevats, muntanyes i un refugi',
      gameScreenshot: 'Captura del joc',
      raceHere: 'Corre aquí',
      objectsEyebrow: 'MODELS I OBJECTES DE PISTA',
      objectsTitle: 'Cada peça té una funció.',
      objectsIntro:
        'La zona de nitro fa servir un model GLB. Les roques i els plàtans es generen amb geometria de Three.js i també canvien la cursa.',
      nitroModelType: 'GLB · IMPULS',
      proceduralType: 'OBJECTE 3D · NO GLB',
      nitroName: 'Zona de nitro',
      nitroModelText:
        'En travessar-la en moviment sobre asfalt, augmenta durant 3 s la velocitat màxima un 35 % i multiplica per 2,5 l’acceleració. Es recarrega en 6 s.',
      bananaName: 'Plàtan',
      bananaText:
        'Es genera amb geometria de Three.js. Redueix la velocitat al 45 %, provoca un trompo d’1,2 s i reapareix al cap de 10 s.',
      rockText:
        'La normal és de pedra; la variant glaçada porta cristalls i neu. Totes dues atordeixen el cotxe 1,5 s i cancel·len el derrapatge i el nitro.',
      rockVariantsName: 'Dos tipus de roca',
      rockNormalName: 'Normal',
      rockIceName: 'Glaçada',
      controlsEyebrow: 'CONTROLS',
      controlsTitle: 'Al volant,\nsense complicacions.',
      controlsDescription:
        'Accelera, frena i mantén premut el fre per anar marxa enrere. La direcció se suavitza a alta velocitat.',
      cameraText: 'Càmera de seguiment per a cada jugador, més àmplia durant el nitro.',
      chooseMode: 'Tria el nombre de jugadors',
      soloMode: '1 jugador',
      duoMode: '2 jugadors',
      arrowLabel: 'FLETXES',
      accelerate: 'Accelerar',
      brake: 'Frenar / marxa enrere',
      turn: 'Girar',
      gears: 'Baixar / pujar de marxa',
      drift: 'Derrapar',
      soloDescription:
        'Competeix contra el teu rècord amb WASD o les fletxes. F et recol·loca a l’últim control.',
      duoDescription: 'En pantalla dividida, J1 fa servir WASD i J2 les fletxes.',
      startSoloRace: 'Començar contrarellotge',
      startDuoRace: 'Jugar en pantalla dividida',
      wasdP1: 'J1 / WASD',
      arrowsP2: 'J2 / FLETXES',
      controlNote: 'P o Esc pausa. R reinicia la cursa. F recol·loca J1 i Retorn J2.',
      teamEyebrow: 'DARRERE DE LA LÍNIA DE SORTIDA',
      teamTitle: 'Tres companys.\nUna idea en marxa.',
      teamIntro:
        'Som l’Ian, l’Eric i el Wassim. Hem creat els cotxes i els circuits de Race Circuit amb Blender.',
      ianRole: 'Web del projecte',
      teamRole: 'Equip del projecte',
      developmentTitle: 'Del modelatge a la cursa',
      developmentText:
        'Three.js dibuixa els circuits al navegador i Rapier calcula les col·lisions. També pots córrer al Prototip nostàlgic des del menú.',
      playEyebrow: 'LA PRÒXIMA PARADA',
      playTitle: 'Ens veiem a\nla línia de sortida.',
      playDescription:
        'Corre a contrarellotge o comparteix el teclat en pantalla dividida. Pots canviar de circuit i triar les voltes abans de sortir.',
      playNow: 'Jugar ara',
      playNote: '1–2 jugadors locals · Teclat',
      footerText: 'Un projecte d’Ian Castillo, Eric Abidal i Wassim Akka.',
      backTop: 'Tornar amunt',
    },
    en: {
      pageTitle: 'Race Circuit — A world around every corner',
      ribbonLaps: '1–3 LAPS',
      ribbonFun: 'GOOD TIMES',
      metaDescription:
        'Race on Costa Turbo, Neon City and Frozen Peak. Play Race Circuit solo or in split screen in your browser.',
      skip: 'Skip to content',
      navLabel: 'Main navigation',
      navGame: 'The game',
      navGarage: 'Garage',
      navWorlds: 'Tracks',
      navTeam: 'The team',
      language: 'Language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      heroEyebrow: '3D ARCADE RACING',
      heroTitle1: 'A new world',
      heroTitle2: 'around every corner.',
      heroDescription:
        'Speed along the coast, cross the canals of Neon City or drift through the snow. Beat your best time or challenge a friend.',
      exploreWorlds: 'Choose a track',
      laps: 'laps',
      players: 'local players',
      manyWorlds: '3 tracks',
      madeToHaveFun: 'BUILT FOR GOOD TIMES',
      heroCaptureLabel: 'COSTA TURBO SCREENSHOT',
      gameEyebrow: 'HOW TO PLAY',
      gameTitle: 'A simple race.\nSo many possibilities.',
      gameDescription:
        'Pick a car and choose a one-lap sprint or a two- or three-lap race. Use nitro as you exit corners.',
      plannedTag: 'Manual transmission · 6 gears',
      rule1Title: 'Hit every checkpoint',
      rule1Text: 'Pass each checkpoint in order and in the right direction for your lap to count.',
      rule2Title: 'Your personal best',
      rule2Text: 'Turn on your personal ghost to race against a recording of your best run.',
      rule3Title: 'A rival on the grid',
      rule3Text:
        'Share a keyboard and race in split screen. The first player to finish the selected laps wins.',
      garageEyebrow: 'PICK YOUR RIDE',
      garageTitle: 'A garage to try them all.',
      garageIntro:
        'Choose one of the six vehicles: it will drive into the garage automatically and close the door. Compare their stats and test your favourite.',
      chooseVehicle: 'Choose a vehicle',
      garageSelectionLabel: 'VEHICLE CONFIGURATION',
      garageTelemetryLabel: 'PERFORMANCE DATA',
      garageLiveLabel: 'TECHNICAL SPEC',
      garageStats: 'Vehicle performance',
      previousVehicle: 'Previous vehicle',
      nextVehicle: 'Next vehicle',
      garageDriveStart: 'Move car',
      garageDriveStop: 'Return to showroom',
      garageDriveHint: 'W / ↑ accelerate · S / ↓ reverse · A D / ← → steer · Esc to exit',
      garageCanvasLabel: '3D car display. The selected car automatically enters the garage. Use WASD or the arrow keys to move it.',
      garageTouchControls: 'Touch driving controls',
      driveForward: 'Accelerate',
      driveReverse: 'Reverse',
      driveLeft: 'Turn left',
      driveRight: 'Turn right',
      garageSpeed: 'Top speed',
      garageAcceleration: 'Acceleration',
      garageBraking: 'Braking',
      garageHandling: 'Steering angle',
      testVehicle: 'Test this vehicle',
      loadingVehicle: 'Loading vehicle…',
      vehicleLoadError: 'Could not load this vehicle. Try another one or try again.',
      garageUnavailable: '3D preview is unavailable in this browser.',
      clasico: 'Classic',
      mustang: 'Mustang',
      moto: 'Motorbike',
      monster: 'Monster Truck',
      retro: 'Retro',
      deportivo: 'Sports car',
      worldEyebrow: 'THREE TRACKS',
      worldTitle: 'Where’s the next race?',
      worldIntro:
        'Pick a track and select “Race here”. In the game menu, choose the lap count and play solo or with a friend.',
      chooseWorld: 'Choose a track',
      world1Type: '01 / TROPICAL',
      world1Name: 'Costa Turbo',
      world1Short: 'Sun, palms and corners by the sea.',
      world1Description:
        'A coastal circuit surrounded by palm trees, turquoise water and colourful corners.',
      world2Type: '02 / NIGHT',
      world2Name: 'Neon City',
      world2Short: 'A city that lights up every corner.',
      world2Description:
        'Race above the canals through 17 checkpoints and 8 nitro zones among neon towers.',
      world3Type: '03 / MOUNTAIN',
      world3Name: 'Frozen Peak',
      world3Short: 'Fresh air and mountain roads.',
      world3Description:
        'Race past pines and cable cars. Plan ahead for five ice patches to hold your line.',
      coastAlt: 'A car on Costa Turbo, between palm trees and beside the water',
      neonAlt: 'Elevated bends in Neon City above canals lit in pink and blue.',
      alpineAlt: 'A car on Frozen Peak, between snowy pines, mountains and a chalet',
      gameScreenshot: 'Game screenshot',
      raceHere: 'Race here',
      objectsEyebrow: 'TRACK MODELS AND OBJECTS',
      objectsTitle: 'Every piece has a purpose.',
      objectsIntro:
        'The nitro pad uses a GLB model. Rocks and bananas are generated with Three.js geometry and also affect the race.',
      nitroModelType: 'GLB · BOOST',
      proceduralType: '3D OBJECT · NOT GLB',
      nitroName: 'Nitro pad',
      nitroModelText:
        'Drive across it on asphalt to gain 3 seconds of nitro: 35% more top speed and 2.5× acceleration. It recharges in 6 seconds.',
      bananaName: 'Banana',
      bananaText:
        'Generated with Three.js geometry, not a GLB. It cuts speed to 45%, spins the car for 1.2 seconds and respawns after 10 seconds.',
      rockText:
        'The standard version is stone; the icy variant has ice crystals and snow. Both stun the car for 1.5 seconds and cancel drift and nitro.',
      rockVariantsName: 'Two rock variants',
      rockNormalName: 'Standard',
      rockIceName: 'Icy',
      controlsEyebrow: 'CONTROLS',
      controlsTitle: 'Behind the wheel.\nKeeping it simple.',
      controlsDescription:
        'Accelerate, brake and hold the brake to reverse. Steering becomes gentler at high speed.',
      cameraText: 'A follow camera for each player, with a wider view during nitro.',
      chooseMode: 'Select the number of players',
      soloMode: '1 player',
      duoMode: '2 players',
      arrowLabel: 'ARROW KEYS',
      accelerate: 'Accelerate',
      brake: 'Brake / reverse',
      turn: 'Steer',
      gears: 'Shift down / up',
      drift: 'Drift',
      soloDescription:
        'Beat your best with WASD or the arrow keys. F returns you to the last checkpoint.',
      duoDescription: 'In split screen, P1 uses WASD and P2 uses the arrow keys.',
      startSoloRace: 'Start time trial',
      startDuoRace: 'Start split-screen race',
      wasdP1: 'P1 / WASD',
      arrowsP2: 'P2 / ARROWS',
      controlNote: 'P or Esc pauses. R restarts. F recovers P1 and Enter recovers P2.',
      teamEyebrow: 'BEHIND THE STARTING LINE',
      teamTitle: 'Three teammates.\nAn idea in motion.',
      teamIntro:
        'We’re Ian, Eric and Wassim. We built the cars and tracks for Race Circuit in Blender.',
      ianRole: 'Project website',
      teamRole: 'Project team',
      developmentTitle: 'From models to racing',
      developmentText:
        'Three.js renders the tracks in your browser and Rapier handles collisions. You can also race the Nostalgic Prototype from the game menu.',
      playEyebrow: 'THE NEXT STOP',
      playTitle: 'See you at\nthe starting line.',
      playDescription:
        'Try a time trial or share a keyboard in split screen. Switch tracks and choose your laps before you start.',
      playNow: 'Play now',
      playNote: '1–2 local players · Keyboard',
      footerText: 'A project by Ian Castillo, Eric Abidal and Wassim Akka.',
      backTop: 'Back to top',
    },
  };

  const worlds = {
    coast: {
      number: '01',
      pista: 'costa-turbo',
      nameKey: 'world1Name',
      descriptionKey: 'world1Description',
      altKey: 'coastAlt',
      image: 'assets/costa-turbo.jpg',
    },
    neon: {
      number: '02',
      pista: 'ciudad-neon',
      nameKey: 'world2Name',
      descriptionKey: 'world2Description',
      altKey: 'neonAlt',
      image: 'assets/ciudad-neon.jpg',
    },
    alpine: {
      number: '03',
      pista: 'cumbre-helada',
      nameKey: 'world3Name',
      descriptionKey: 'world3Description',
      altKey: 'alpineAlt',
      image: 'assets/cumbre-helada.jpg',
    },
  };
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const worldButtons = [...document.querySelectorAll('[data-world]')];
  const modeButtons = [...document.querySelectorAll('[data-mode]')];
  const menuButton = document.getElementById('menu-toggle');
  const navigation = document.getElementById('navigation');
  const controlBoard = document.querySelector('.control-board');
  const ribbon = document.querySelector('.track-ribbon');
  const ribbonTrack = document.querySelector('.ribbon-track');
  const sceneLayers = [...document.querySelectorAll('[data-scene]')];
  const sceneMarkers = [...document.querySelectorAll('[data-background-scene]')];
  // Velocidad constante en píxeles/segundo: baja el valor para ir más despacio.
  const RIBBON_SPEED = 32;
  let ribbonResizeTimer;
  let sceneFramePending = false;
  let activeLanguage = 'es';
  const params = new URLSearchParams(window.location.search);
  let activeWorld = Object.keys(worlds).find((key) => worlds[key].pista === params.get('pista')) || 'coast';
  let activeMode = params.get('modo') === '2' ? 'duo' : 'solo';

  // Storage can be unavailable in private browsing or when opening a local file.
  function storedLanguage() {
    try {
      return window.localStorage.getItem('race-circuit-language');
    } catch {
      return null;
    }
  }
  function saveLanguage(language) {
    try {
      window.localStorage.setItem('race-circuit-language', language);
    } catch {
      /* The page works even without browser storage. */
    }
  }
  function setText(element, value) {
    if (!element) return;
    const lines = value.split('\n');
    const fragment = document.createDocumentFragment();
    lines.forEach((line, index) => {
      if (index) fragment.appendChild(document.createElement('br'));
      fragment.appendChild(document.createTextNode(line));
    });
    element.replaceChildren(fragment);
  }
  function createRibbonUnit() {
    const unit = document.createElement('div');
    unit.className = 'ribbon-unit';
    const copy = translations[activeLanguage];
    const words = [
      ['RACE CIRCUIT', null],
      ['✦', null],
      [copy.ribbonLaps, 'ribbonLaps'],
      ['✦', null],
      [copy.ribbonFun, 'ribbonFun'],
      ['✦', null],
    ];
    words.forEach(([text, key]) => {
      const span = document.createElement('span');
      span.textContent = text;
      if (key) span.dataset.i18n = key;
      unit.appendChild(span);
    });
    return unit;
  }
  function renderRibbon() {
    if (!ribbonTrack || !ribbon) return;
    ribbonTrack.style.animation = 'none';
    const firstGroup = document.createElement('div');
    firstGroup.className = 'ribbon-group';
    const firstUnit = createRibbonUnit();
    firstGroup.appendChild(firstUnit);
    ribbonTrack.replaceChildren(firstGroup);
    const unitWidth = firstUnit.getBoundingClientRect().width;
    if (unitWidth <= 0) return;
    // Cada copia cubre al menos la pantalla y una unidad extra.
    const repetitions = Math.max(2, Math.ceil(ribbon.clientWidth / unitWidth) + 1);
    for (let i = 1; i < repetitions; i++) firstGroup.appendChild(createRibbonUnit());
    ribbonTrack.appendChild(firstGroup.cloneNode(true));
    const groupWidth = firstGroup.getBoundingClientRect().width;
    ribbonTrack.style.setProperty(
      '--ribbon-duration',
      (groupWidth / RIBBON_SPEED).toFixed(2) + 's',
    );
    // Reinicia después de medir: las dos copias siempre tienen la misma longitud.
    void ribbonTrack.offsetWidth;
    ribbonTrack.style.animation = '';
  }
  function updateScene() {
    const activationLine = window.innerHeight * 0.43;
    let scene = 'coast';
    sceneMarkers.forEach((marker) => {
      if (marker.getBoundingClientRect().top <= activationLine)
        scene = marker.dataset.backgroundScene;
    });
    if (document.body.dataset.background === scene) return;
    document.body.dataset.background = scene;
    sceneLayers.forEach((layer) =>
      layer.classList.toggle('is-visible', layer.dataset.scene === scene),
    );
  }
  function queueSceneUpdate() {
    if (sceneFramePending) return;
    sceneFramePending = true;
    window.requestAnimationFrame(() => {
      updateScene();
      sceneFramePending = false;
    });
  }
  function renderWorld() {
    actualizarEnlace();
    const world = worlds[activeWorld];
    const copy = translations[activeLanguage];
    const image = document.getElementById('world-image');
    image.setAttribute('src', world.image);
    image.setAttribute('alt', copy[world.altKey]);
    setText(document.getElementById('world-badge'), copy.gameScreenshot);
    setText(document.getElementById('world-name'), copy[world.nameKey]);
    setText(document.getElementById('world-description'), copy[world.descriptionKey]);
    setText(document.getElementById('world-index'), world.number);
    document.getElementById('world-panel').setAttribute('aria-labelledby', 'tab-' + activeWorld);
    worldButtons.forEach((button) => {
      const selected = button.dataset.world === activeWorld;
      button.setAttribute('aria-selected', String(selected));
      button.setAttribute('tabindex', selected ? '0' : '-1');
      button.classList.toggle('is-active', selected);
    });
  }
  function renderMode() {
    actualizarEnlace();
    const copy = translations[activeLanguage];
    const duo = activeMode === 'duo';
    controlBoard.classList.toggle('is-duo', duo);
    setText(
      document.getElementById('mode-description'),
      copy[duo ? 'duoDescription' : 'soloDescription'],
    );
    setText(document.getElementById('keyboard-label'), duo ? copy.wasdP1 : 'WASD');
    setText(
      document.querySelector('#arrow-group .keyboard-label'),
      duo ? copy.arrowsP2 : copy.arrowLabel,
    );
    setText(
      document.getElementById('mode-play-label'),
      copy[duo ? 'startDuoRace' : 'startSoloRace'],
    );
    modeButtons.forEach((button) => {
      const selected = button.dataset.mode === activeMode;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('is-active', selected);
    });
  }
  function actualizarEnlace() {
    const { pista, nameKey } = worlds[activeWorld];
    const modo = activeMode === 'duo' ? '2' : '1';
    const url = 'jugar.html?' + new URLSearchParams({ lang: activeLanguage, modo, pista });
    const copy = translations[activeLanguage];
    document.querySelectorAll('[data-play]').forEach((link) => {
      link.href = url;
      const action = link.dataset.play === 'modeLaunch'
        ? copy[activeMode === 'duo' ? 'startDuoRace' : 'startSoloRace']
        : copy[link.dataset.play];
      link.setAttribute('aria-label', [action, copy[nameKey], copy[activeMode + 'Mode']].join(' · '));
    });
  }
  function setMenu(open, restoreFocus = false) {
    navigation.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute(
      'aria-label',
      translations[activeLanguage][open ? 'closeMenu' : 'openMenu'],
    );
    if (!open && restoreFocus) menuButton.focus();
  }
  function setLanguage(language) {
    if (!Object.hasOwn(translations, language)) return;
    activeLanguage = language;
    const copy = translations[language];
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
    document
      .querySelector('meta[name="description"]')
      .setAttribute('content', copy.metaDescription);
    document
      .querySelectorAll('[data-i18n]')
      .forEach((element) => setText(element, copy[element.dataset.i18n]));
    document
      .querySelectorAll('[data-i18n-alt]')
      .forEach((element) => element.setAttribute('alt', copy[element.dataset.i18nAlt]));
    document
      .querySelectorAll('[data-i18n-aria]')
      .forEach((element) => element.setAttribute('aria-label', copy[element.dataset.i18nAria]));
    languageButtons.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.language === language)),
    );
    saveLanguage(language);
    renderWorld();
    renderMode();
    setMenu(navigation.classList.contains('is-open'));
    renderRibbon();
    queueSceneUpdate();
  }

  languageButtons.forEach((button) =>
    button.addEventListener('click', () => setLanguage(button.dataset.language)),
  );
  worldButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      activeWorld = button.dataset.world;
      renderWorld();
    });
    button.addEventListener('keydown', (event) => {
      let nextIndex;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
        nextIndex = (index + 1) % worldButtons.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
        nextIndex = (index - 1 + worldButtons.length) % worldButtons.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = worldButtons.length - 1;
      else return;
      event.preventDefault();
      activeWorld = worldButtons[nextIndex].dataset.world;
      renderWorld();
      worldButtons[nextIndex].focus();
    });
  });
  modeButtons.forEach((button) =>
    button.addEventListener('click', () => {
      activeMode = button.dataset.mode;
      renderMode();
    }),
  );
  menuButton.addEventListener('click', () =>
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true'),
  );
  navigation
    .querySelectorAll('a')
    .forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false, navigation.classList.contains('is-open'));
  });
  document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 600) setMenu(false);
    window.clearTimeout(ribbonResizeTimer);
    ribbonResizeTimer = window.setTimeout(renderRibbon, 160);
    queueSceneUpdate();
  });
  window.addEventListener('scroll', queueSceneUpdate, { passive: true });
  window.addEventListener('load', queueSceneUpdate);
  if (document.fonts) {
    document.fonts.ready.then(() => {
      renderRibbon();
      queueSceneUpdate();
    });
  }

  const requestedLanguage = params.get('lang');
  const initialLanguage = requestedLanguage || storedLanguage() || 'es';
  setLanguage(Object.hasOwn(translations, initialLanguage) ? initialLanguage : 'es');
})();
