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
      players: 'jugadores',
      manyWorlds: '3 circuitos',
      madeToHaveFun: 'HECHO PARA DIVERTIRSE',
      conceptLabel: 'ARTE CONCEPTUAL DE COSTA TURBO',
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
      coastAlt: 'Concepto de dos coches arcade en un circuito tropical junto al mar',
      neonAlt: 'Curvas elevadas de Ciudad Neón sobre los canales iluminados en rosa y azul.',
      alpineAlt: 'Concepto de dos coches arcade en un circuito entre montañas nevadas',
      conceptShort: 'Concepto visual',
      gameScreenshot: 'Captura del juego',
      raceHere: 'Correr aquí',
      conceptNote:
        'Ciudad Neón se muestra en una captura del juego. Las ilustraciones de Costa Turbo y Cumbre Helada son arte conceptual creado con IA.',
      objectsEyebrow: 'ALGO MÁS QUE ACELERAR',
      objectsTitle: 'La pista también juega.',
      objectsIntro:
        'Activa los obstáculos para esquivar rocas y plátanos. En Cumbre Helada, las placas de hielo reducen el agarre incluso si desactivas las rocas.',
      obstacle: 'OBSTÁCULO',
      boost: 'IMPULSO',
      bananaName: 'Plátano',
      bananaText: 'Te hace perder velocidad y girar brevemente. Después reaparece en la pista.',
      rockName: 'Roca',
      rockText: 'Esquívala para evitar que el coche se detenga.',
      turboName: 'Turbo',
      turboText: 'Aumenta durante tres segundos la velocidad máxima y la aceleración.',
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
      players: 'jugadors',
      manyWorlds: '3 circuits',
      madeToHaveFun: 'FET PER DIVERTIR-SE',
      conceptLabel: 'ART CONCEPTUAL DE COSTA TURBO',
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
      coastAlt: 'Concepte de dos cotxes arcade en un circuit tropical vora el mar',
      neonAlt: 'Revolts elevats de Ciutat Neó sobre els canals il·luminats de rosa i blau.',
      alpineAlt: 'Concepte de dos cotxes arcade en un circuit entre muntanyes nevades',
      conceptShort: 'Concepte visual',
      gameScreenshot: 'Captura del joc',
      raceHere: 'Corre aquí',
      conceptNote:
        'Ciutat Neó es mostra en una captura del joc. Les il·lustracions de Costa Turbo i Cim Gelat són art conceptual creat amb IA.',
      objectsEyebrow: 'ALGUNA COSA MÉS QUE ACCELERAR',
      objectsTitle: 'La pista també juga.',
      objectsIntro:
        'Activa els obstacles per esquivar roques i plàtans. A Cim Gelat, les plaques de gel redueixen l’adherència fins i tot si desactives les roques.',
      obstacle: 'OBSTACLE',
      boost: 'IMPULS',
      bananaName: 'Plàtan',
      bananaText: 'Et fa perdre velocitat i girar breument. Després reapareix al circuit.',
      rockName: 'Roca',
      rockText: 'Esquiva-la per evitar que el cotxe s’aturi.',
      turboName: 'Turbo',
      turboText: 'Augmenta durant tres segons la velocitat màxima i l’acceleració.',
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
      players: 'players',
      manyWorlds: '3 tracks',
      madeToHaveFun: 'BUILT FOR GOOD TIMES',
      conceptLabel: 'COSTA TURBO CONCEPT ART',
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
      coastAlt: 'Concept of two arcade cars on a tropical circuit beside the sea',
      neonAlt: 'Elevated bends in Neon City above canals lit in pink and blue.',
      alpineAlt: 'Concept of two arcade cars racing between snowy mountains',
      conceptShort: 'Visual concept',
      gameScreenshot: 'Game screenshot',
      raceHere: 'Race here',
      conceptNote:
        'Neon City is shown in a game screenshot. The Costa Turbo and Frozen Peak illustrations are AI-generated concept art.',
      objectsEyebrow: 'MORE THAN JUST ACCELERATING',
      objectsTitle: 'The track plays a part, too.',
      objectsIntro:
        'Enable obstacles to dodge rocks and bananas. On Frozen Peak, ice patches reduce grip even if you turn off rocks.',
      obstacle: 'OBSTACLE',
      boost: 'BOOST',
      bananaName: 'Banana',
      bananaText: 'You lose speed and briefly spin. The banana then respawns on the track.',
      rockName: 'Rock',
      rockText: 'Steer around it to keep your car moving.',
      turboName: 'Turbo',
      turboText: 'Raises maximum speed and acceleration for three seconds.',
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
      ambiente: 'costa',
      nameKey: 'world1Name',
      descriptionKey: 'world1Description',
      altKey: 'coastAlt',
      image: 'assets/coast.webp',
    },
    neon: {
      number: '02',
      pista: 'ciudad-neon',
      ambiente: 'neon',
      nameKey: 'world2Name',
      descriptionKey: 'world2Description',
      altKey: 'neonAlt',
      image: 'assets/ciudad-neon.webp',
      screenshot: true,
    },
    alpine: {
      number: '03',
      pista: 'cumbre-helada',
      ambiente: 'alpino',
      nameKey: 'world3Name',
      descriptionKey: 'world3Description',
      altKey: 'alpineAlt',
      image: 'assets/alpine.webp',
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
    setText(document.getElementById('world-badge'), world.screenshot ? copy.gameScreenshot : copy.conceptShort);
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
    modeButtons.forEach((button) => {
      const selected = button.dataset.mode === activeMode;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('is-active', selected);
    });
  }
  function actualizarEnlace() {
    const { pista, ambiente, nameKey } = worlds[activeWorld];
    const modo = activeMode === 'duo' ? '2' : '1';
    const url = 'jugar.html?' + new URLSearchParams({ lang: activeLanguage, modo, ambiente, pista });
    const copy = translations[activeLanguage];
    document.querySelectorAll('[data-play]').forEach((link) => {
      link.href = url;
      link.setAttribute('aria-label', [copy[link.dataset.play], copy[nameKey], copy[activeMode + 'Mode']].join(' · '));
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
