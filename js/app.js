/*
 * HOTEL DE INSECTOS — CONTENIDO EDITABLE
 * =======================================
 * 1) Para cambiar textos definitivos, funciones ecológicas o rutas de imágenes, edita el array MATERIALES.
 * 2) Cada material conserva coordenadas porcentuales separadas para la ilustración y la foto real.
 *    Se miden sobre la imagen completa, sin recorte, para que los marcadores sigan el compartimento correcto.
 * 3) Si todavía no hay una fotografía de un insecto, el modal muestra un respaldo visual
 *    sin solicitar una ruta de archivo inexistente.
 * 4) Los textos de INFORMACION_PROYECTO e INFORMACION_GENERAL quedan listos para editarse.
 * 5) La presentación enlaza la página real de Canva y conserva una salida directa si no se incrusta.
 */

const MATERIALES = [
  {
    nombre: "Cañas de bambú", imagen: "assets/materiales/01-compartimento.jpg", icono: "⌁",
    ilustrada: { top: 20, left: 50 }, real: { top: 22, left: 36 },
    descripcion: "Los tallos huecos pueden servir de nido a abejas albañiles y avispas alfareras solitarias. La idoneidad depende del diámetro, la longitud, el fondo cerrado y un corte limpio; no todas las cañas son adecuadas.",
    funcion: "Aportan cavidades de nidificación para algunas abejas y avispas solitarias. Las abejas adultas visitan flores; sus larvas crecen en celdas con alimento almacenado.",
    taxones: [
      { nombre: "Osmia bicornis", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Osmia cornuta", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Megachile centuncularis", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Heriades truncorum", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Chelostoma spp.", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Hylaeus spp.", orden: "Hymenoptera", familia: "Colletidae" },
      { nombre: "Ancistrocerus spp.", orden: "Hymenoptera", familia: "Vespidae: Eumeninae" },
      { nombre: "Trypoxylon spp.", orden: "Hymenoptera", familia: "Crabronidae" },
      { nombre: "Passaloecus spp.", orden: "Hymenoptera", familia: "Crabronidae" }
    ],
    geometria: "Tallos huecos de bambú, de longitudes y diámetros diversos. En la foto hay una gran mezcla de diámetros: algunos huecos finos de 2–10 mm pueden servir a abejas solitarias; otros superan 15–20 mm y son demasiado anchos para muchas especies.",
    diagnostico: "Un nudo debe cerrar el fondo y la boca debe quedar lisa, sin astillas. Los tapones de entrada pueden ser de barro, hojas, resina o seda. Los tubos muy anchos atraen otros ocupantes, incluidas arañas y avispas cazadoras que rellenan nidos con hierba, como Isodontia mexicana. No se deben abrir las cañas selladas."
  },
  {
    nombre: "Paja", imagen: "assets/materiales/02-compartimento.jpg", icono: "≋",
    ilustrada: { top: 41, left: 34 }, real: { top: 34, left: 30 },
    descripcion: "La paja seca forma huecos y amortigua corrientes de aire. Los animales con patas articuladas y esqueleto externo dependen del calor del entorno: la paja no los calienta, pero ofrece resguardo. Algunas especies pasan el invierno en reposo; la diapausa es una pausa del desarrollo que ayuda a superar condiciones frías o secas.",
    funcion: "Refugio de temporada para pequeños artrópodos, entre ellos crisopas y mariquitas. La presencia de una especie concreta debe comprobarse mediante observación, no darse por supuesta.",
    taxones: [
      { nombre: "Chrysoperla carnea", orden: "Neuroptera", familia: "Chrysopidae" },
      { nombre: "Coccinella septempunctata", orden: "Coleoptera", familia: "Coccinellidae" },
      { nombre: "Adalia bipunctata", orden: "Coleoptera", familia: "Coccinellidae" }
    ],
    geometria: "Paja seca retenida tras una malla metálica de abertura aproximada de 10–12 mm, con una abertura de unos 10–12 mm.",
    diagnostico: "La crisopa verde (Chrysoperla carnea) puede pasar el invierno como adulta en diapausa, una pausa del desarrollo; sus larvas cazan pulgones. No debe confundirse con Harmonia axyridis, especie introducida que requiere identificación y seguimiento. La malla puede limitar el acceso de aves, pero no garantiza exclusión completa."
  },
  {
    nombre: "Corteza, líquenes y ramillas", imagen: "assets/materiales/03-compartimento.jpg", icono: "⌇",
    ilustrada: { top: 42, left: 63 }, real: { top: 34, left: 71 },
    descripcion: "Las cortezas, ramillas y líquenes crean grietas y superficies rugosas. En la foto real destacan los líquenes sobre la corteza y las ramillas, sujetos tras una malla. Las piñas solo aparecen en el esquema ilustrado.",
    funcion: "Puede proporcionar refugio temporal a insectos depredadores. El control de pulgones ocurre principalmente en la vegetación cercana, no dentro del cajón.",
    taxones: [
      { nombre: "Dromius spp.", orden: "Coleoptera", familia: "Carabidae" },
      { nombre: "Anthocoris nemorum", orden: "Hemiptera", familia: "Anthocoridae" },
      { nombre: "Forficula auricularia", orden: "Dermaptera", familia: "Forficulidae" },
      { nombre: "Coccinellidae", orden: "Coleoptera", familia: "Coccinellidae" }
    ],
    geometria: "Cortezas y ramillas leñosas de tamaños irregulares, retenidas tras malla; las piñas aparecen en el esquema, no deben tomarse como un inventario exacto de la foto.",
    diagnostico: "La malla y la compacidad del relleno condicionan el acceso. La presencia de corteza no demuestra ocupación ni control de plagas."
  },
  {
    nombre: "Hojas secas", imagen: "assets/materiales/04-compartimento.jpg", icono: "⌑",
    ilustrada: { top: 64, left: 35 }, real: { top: 59, left: 31 },
    descripcion: "En este hotel las hojas están en una balda elevada de madera seca. No forman mantillo húmedo conectado con el suelo; sirven, como máximo, de refugio seco temporal para fauna pequeña.",
    funcion: "Ofrecen resguardo y estructura a fauna que vive sobre la superficie del suelo durante parte del año. No cabe atribuirles aquí la descomposición propia de una capa de hojarasca del suelo.",
    taxones: [
      { nombre: "Carabidae", orden: "Coleoptera", familia: "Carabidae" },
      { nombre: "Staphylinidae", orden: "Coleoptera", familia: "Staphylinidae" },
      { nombre: "Collembola", orden: "Orden Collembola (colémbolos; clase Entognatha)", familia: "Entomobryidae / Isotomidae" },
      { nombre: "Armadillidium vulgare", orden: "Isopoda", familia: "Armadillidiidae" },
      { nombre: "Oribatida", orden: "Suborden Oribatida (ácaros oribátidos, dentro de Acari)", familia: "varias" }
    ],
    geometria: "Hojas secas en una balda elevada y protegida por malla.",
    diagnostico: "Colémbolos, isópodos y ácaros no son insectos; los isópodos son crustáceos y los ácaros arácnidos. Revisar visualmente tras lluvias para detectar agua retenida y crecimiento fúngico, sin desmontar el compartimento."
  },
  {
    nombre: "Tejas cerámicas", imagen: "assets/materiales/05-compartimento.jpg", icono: "▤",
    ilustrada: { top: 64, left: 68 }, real: { top: 59, left: 70 },
    descripcion: "Los fragmentos cerámicos dejan intersticios oscuros y relativamente amplios. Pueden ser usados por distintos animales, incluidos depredadores generalistas; no son un nido de abeja por sí mismos.",
    funcion: "Aportan refugios mecánicos para fauna que busca rendijas. Algunas especies, como la tijereta, son insectos; las arañas pertenecen a otro grupo de artrópodos.",
    taxones: [
      { nombre: "Forficula auricularia", orden: "Dermaptera", familia: "Forficulidae" },
      { nombre: "Segestria spp.", orden: "Araneae", familia: "Segestriidae" },
      { nombre: "Steatoda spp.", orden: "Araneae", familia: "Theridiidae" },
      { nombre: "Podarcis spp.", orden: "Squamata (lagartijas comunes, reptiles vertebrados)", familia: "Lacertidae" }
    ],
    geometria: "Fragmentos de teja con espacios aproximados de 2–5 cm según el montaje fotografiado.",
    diagnostico: "Las grietas amplias pueden servir a depredadores. Las lagartijas comunes (Podarcis spp.) son reptiles vertebrados, no artrópodos; en el exterior pueden aprovechar grietas anchas."
  },
  {
    nombre: "Piedras", imagen: "assets/materiales/06-compartimento.jpg", icono: "◆",
    ilustrada: { top: 83, left: 34 }, real: { top: 83, left: 32 },
    descripcion: "Sobre una balda de madera seca y tras una malla, las piedras ofrecen grietas y refugio mecánico. No reproducen un suelo húmedo ni refugios en contacto con el suelo.",
    funcion: "Pueden ofrecer un refugio seco entre las piedras a algunos artrópodos, incluidos insectos y otros animales con patas articuladas.",
    taxones: [
      { nombre: "Harpalus spp.", orden: "Coleoptera", familia: "Carabidae" },
      { nombre: "Pterostichus spp.", orden: "Coleoptera", familia: "Carabidae" },
      { nombre: "Formicidae", orden: "Hymenoptera", familia: "Formicidae" },
      { nombre: "Lithobius spp.", orden: "Lithobiomorpha", familia: "Lithobiidae" },
      { nombre: "Isopoda", orden: "Isopoda", familia: "Armadillidiidae y otras" }
    ],
    geometria: "Piedras irregulares apiladas en una balda elevada y retenidas tras malla.",
    diagnostico: "Los escarabajos de suelo y las hormigas son insectos; los ciempiés son miriápodos y las cochinillas de la humedad son crustáceos. Comprobar que no se acumule agua tras la lluvia."
  },
  {
    nombre: "Ladrillos huecos", imagen: "assets/materiales/07-compartimento.jpg", icono: "▦",
    ilustrada: { top: 83, left: 65 }, real: { top: 83, left: 70 },
    descripcion: "Los ladrillos cerámicos de obra del módulo tienen cavidades anchas, de alrededor de 20 mm, y abiertas por ambos extremos. Su geometría no imita una galería estrecha y cerrada de nidificación.",
    funcion: "Pueden ofrecer refugio sombrío a arañas, opiliones o ciempiés; estos son artrópodos, pero no insectos. No deben presentarse como alojamiento adecuado para abejas solitarias.",
    taxones: [
      { nombre: "Steatoda spp.", orden: "Araneae", familia: "Theridiidae" },
      { nombre: "Opiliones", orden: "Opiliones", familia: "varias" },
      { nombre: "Chilopoda", orden: "Clase Chilopoda (ciempiés; órdenes Lithobiomorpha y Geophilomorpha)", familia: "varias; p. ej., Lithobiidae" }
    ],
    geometria: "Ladrillo cerámico de construcción con huecos cercanos a 20 mm, sin fondo sellado y abiertos por ambos extremos.",
    diagnostico: "Por su anchura y ventilación, estos huecos no son adecuados para la mayoría de abejas que anidan en cavidades estrechas."
  },
  {
    nombre: "Tronco perforado del tejado", imagen: "assets/materiales/08-compartimento.jpg", icono: "◉",
    ilustrada: { top: 7, left: 50 }, real: { top: 9, left: 52 },
    descripcion: "La fotografía muestra una rodaja circular de madera taladrada en el vértice del tejado. La ilustración es esquemática y no representa este octavo elemento por separado.",
    funcion: "Los orificios pueden servir de nido a abejas y avispas solitarias que aprovechan cavidades en madera, si su diámetro, profundidad, orientación y acabado son adecuados.",
    taxones: [
      { nombre: "Osmia spp.", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Megachile spp.", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Chelostoma spp.", orden: "Hymenoptera", familia: "Megachilidae" },
      { nombre: "Trypoxylon spp.", orden: "Hymenoptera", familia: "Crabronidae" }
    ],
    geometria: "Rodaja circular con aproximadamente 15 perforaciones visibles en la foto. No se ha medido el diámetro ni la profundidad de cada orificio.",
    diagnostico: "La rodaja muestra una grieta radial visible. Los agujeros cortos en madera fina suelen producir más machos que hembras porque ofrecen poco espacio para las celdas; las cañas y maderas estables suelen necesitar 10–15 cm de profundidad útil. No se deben abrir cavidades cerradas que puedan contener nidos."
  }
];


const SCIENTIFIC_NAMES = new Set([
  ...MATERIALES.flatMap((material) => material.taxones.map((taxon) => taxon.nombre)),
  "Harmonia axyridis", "Isodontia mexicana", "Cacoxenus indagator", "Otiorhynchus spp.",
  "Chaetodactylus spp.", "Ascosphaera spp.", "Megachile sculpturalis"
].map((name) => name.toLocaleLowerCase("es")));

const COMMON_NAMES = { "Osmia bicornis":"abeja albañil roja","Osmia cornuta":"abeja albañil cornuda","Osmia spp.":"abejas albañiles","Megachile centuncularis":"abeja cortahojas","Megachile spp.":"abejas cortahojas","Heriades truncorum":"abeja resinera","Chelostoma spp.":"abejas albañiles","Hylaeus spp.":"abejas enmascaradas","Ancistrocerus spp.":"avispas alfareras","Trypoxylon spp.":"avispas cazadoras","Passaloecus spp.":"avispas cazadoras","Chrysoperla carnea":"crisopa verde","Coccinella septempunctata":"mariquita de siete puntos","Adalia bipunctata":"mariquita de dos puntos","Forficula auricularia":"tijereta europea","Collembola":"colémbolos","Armadillidium vulgare":"cochinilla de la humedad","Oribatida":"ácaros oribátidos","Podarcis spp.":"lagartijas comunes (reptiles vertebrados)","Steatoda spp.":"falsas viudas","Segestria spp.":"arañas de tubo","Lithobius spp.":"ciempiés de piedra","Chilopoda":"ciempiés (miriápodos)","Opiliones":"opiliones (arácnidos)","Isopoda":"cochinillas de la humedad (crustáceos)","Coccinellidae":"mariquitas","Carabidae":"escarabajos de suelo","Staphylinidae":"escarabajos estafilínidos","Harpalus spp.":"escarabajos de suelo","Pterostichus spp.":"escarabajos de suelo","Formicidae":"hormigas","Dromius spp.":"escarabajos de suelo","Anthocoris nemorum":"chinche depredadora" };
function appendTaxonName(container, name) {
  const genusSpp = name.match(/^([A-Z][a-z]+)( spp\.)$/);
  if (genusSpp) {
    const genus = document.createElement("em");
    genus.textContent = genusSpp[1];
    container.append(genus, document.createTextNode(genusSpp[2]));
    return;
  }
  if (/^[A-Z][a-z]+ [a-z]+$/.test(name)) {
    const italic = document.createElement("em");
    italic.textContent = name;
    container.append(italic);
  } else {
    container.append(document.createTextNode(name));
  }
}

/*
 * INFORMACIÓN EDITABLE
 * Mantiene separados los datos del proyecto y la información complementaria externa.
 */
const INFORMACION_PROYECTO = {
  objetivos: [
    { titulo: "Investigar y construir", texto: "El documento del equipo presenta la construcción de un hotel de insectos con materiales reutilizados, después de investigar qué refugios y materiales podían utilizarse." },
    { titulo: "Objetivo de observación", texto: "El PDF plantea comprobar si los insectos usan el hotel y propone un censo de biodiversidad de 15 días, con al menos cinco días de observación. El documento no incluye registros ni resultados de ese censo." },
    { titulo: "Compartir lo aprendido", texto: "El trabajo busca explicar la utilidad de los insectos y el valor educativo del hotel, diferenciando los objetivos del proyecto de los resultados que sí se han documentado." }
  ],
  materiales: ["Cañas de bambú", "Paja", "Corteza", "Piedras", "Ladrillos", "Tejas", "Hojas secas", "Un trozo de tronco", "Piñas", "Ramas"],
  notas: [
    { titulo: "Qué queda documentado", texto: "El PDF describe la preparación de materiales y el montaje de la estructura compartimentada. Las fotografías disponibles muestran el trabajo de construcción y el hotel terminado." },
    { titulo: "Qué no podemos afirmar", texto: "El PDF no comunica especies observadas, ocupación de los compartimentos ni resultados de un recuento. Tampoco concreta el emplazamiento final: el espacio aparece sin completar en el documento." },
    { titulo: "Estado del proyecto", texto: "El hotel físico ya está construido. Esta web presenta el trabajo realizado y la información disponible; no anuncia revisiones futuras ni un seguimiento anual." }
  ],
  galeria: [
    { src: "assets/proyecto-hotel/01-estructura-de-madera.jpg", alt: "Estructura de madera del hotel antes de llenarla", pie: "La estructura de madera y sus primeros compartimentos." },
    { src: "assets/proyecto-hotel/02-panel-trasero.jpg", alt: "Panel trasero de madera del hotel de insectos", pie: "El panel trasero prepara el soporte del refugio." },
    { src: "assets/proyecto-hotel/03-montaje-de-compartimentos.jpg", alt: "Manos ajustando los compartimentos de madera", pie: "Ajuste y montaje de los espacios interiores." },
    { src: "assets/proyecto-hotel/04-trabajo-en-equipo.jpg", alt: "Varias personas trabajan juntas en el armazón", pie: "El equipo trabaja en el ensamblaje del hotel." },
    { src: "assets/proyecto-hotel/05-herramientas-y-materiales.jpg", alt: "Herramientas, maderas y materiales sobre una mesa de trabajo", pie: "Herramientas y piezas preparadas para la construcción." },
    { src: "assets/proyecto-hotel/06-construccion-en-taller.jpg", alt: "Construcción del hotel en el taller del aula", pie: "Una sesión de construcción compartida en el taller." },
    { src: "assets/proyecto-hotel/07-relleno-con-paja-y-malla.jpg", alt: "Un compartimento se rellena con paja y se asegura con malla", pie: "La paja y la malla completan uno de los refugios." },
    { src: "assets/proyecto-hotel/08-hotel-terminado.jpg", alt: "Hotel de insectos terminado, con materiales y compartimentos visibles", pie: "El hotel terminado durante la fase de documentación." }
  ]
};

const INFORMACION_GENERAL = {
  insectos: {
    texto: "Insecta es una clase de artrópodos —animales con esqueleto externo y patas articuladas— cuyo cuerpo se divide en cabeza, tórax y abdomen. Tiene un par de antenas y tres pares de patas en el tórax. La mayoría de los adultos presentan alas, aunque hay excepciones. Se han descrito más de un millón de especies. Las estimaciones del número de órdenes varían con la clasificación; suele reconocerse un intervalo aproximado de 28–30.",
    partes: ["Cabeza", "Tórax", "Abdomen"],
    otros: [
      { titulo: "Arácnidos", texto: "Arañas, opiliones y ácaros pertenecen a Arachnida. No tienen antenas ni tres pares de patas: los adultos suelen tener cuatro pares." },
      { titulo: "Miriápodos", texto: "Ciempiés y milpiés tienen numerosos segmentos y pares de patas; no son insectos." },
      { titulo: "Isópodos", texto: "Las cochinillas de la humedad son crustáceos terrestres, no insectos." },
      { titulo: "Colémbolos", texto: "Son pequeños animales de seis patas del grupo Entognatha; sus piezas bucales quedan dentro de la cabeza. Se clasifican fuera de Insecta." }
    ]
  },
  importancia: {
    texto: "Ollerton et al. (2011) estimaron que cerca del 87,5 % de las especies de plantas con flor son polinizadas por animales. Klein et al. (2007) hallaron que 87 de los 115 cultivos principales se benefician de la polinización y que los cultivos dependientes representan alrededor del 35 % del volumen mundial. Para el análisis europeo, Klein et al. (2007) citan a Williams (1994). Estas cifras miden cosas distintas y no significan que toda la producción dependa de polinizadores. IPBES (2016) también revisó su valor y las amenazas que afrontan.",
    funciones: ["Polinización de plantas silvestres y cultivadas", "Regulación natural de algunas poblaciones de plagas", "Descomposición y reciclaje de nutrientes en ecosistemas donde hay suelo y materia orgánica", "Alimento para otros animales y soporte de redes tróficas"],
    polinizacion: [
      { valor: "≈87,5 %", etiqueta: "de las plantas con flor estimadas son polinizadas por animales" },
      { valor: "≈75 %", etiqueta: "de los principales cultivos se benefician en algún grado" },
      { valor: "≈35 %", etiqueta: "del volumen agrícola mundial procede de cultivos que dependen en algún grado de polinizadores" },
      { valor: "≈84 %", etiqueta: "de las especies de cultivo europeas evaluadas se benefician de polinización animal" }
    ],
    amenaza: "Hallmann et al. registraron una caída del 76 % en la biomasa (masa total) de insectos voladores capturados en 63 áreas protegidas de Alemania entre 1989 y 2016; es un resultado de esos lugares y ese periodo, no una tasa universal de extinción. Sánchez-Bayo y Wyckhuys (2019) sintetizaron señales de declive, pero el alcance global de sus estimaciones fue discutido por sesgo de selección de estudios y cobertura geográfica. Wagner et al. (2021) revisaron la evidencia y sus causas. Thomas, Jones y Hartley (2019) pidieron cautela metodológica ante algunas afirmaciones de declive global. Müller et al. (2023) estudiaron cómo la meteorología explica cambios en la biomasa de insectos de una serie alemana. Las tendencias dependen del grupo de animales, el lugar, el método y el periodo.",
    cierre: "Por eso conviene medir y describir lo observado, sin convertir un resultado local en una ley global."
  },
  queEs: {
    texto: "Un hotel de insectos es una estructura artificial con materiales y cavidades que pueden servir de refugio o lugar de nidificación para algunos animales invertebrados. No atrae a todos los insectos ni sustituye los hábitats naturales; MacIvor y Packer (2015) explican que su utilidad y sus límites dependen del diseño, el emplazamiento, el mantenimiento y la fauna local.",
    cierre: "La observación cuidadosa ayuda a averiguar quién lo usa y qué limitaciones presenta."
  },
  ubicacion: {
    introduccion: "Estas son recomendaciones generales de fuentes divulgativas y técnicas para planificar un hotel de insectos; no describen el emplazamiento real de este proyecto.",
    factores: [
      { titulo: "Orientación", texto: "Se recomienda una orientación soleada, a menudo sur o sureste, ajustada al clima local y evitando sobrecalentamiento." },
      { titulo: "Altura", texto: "Como referencia práctica, instalarlo aproximadamente entre 0,5 y 1,5 m sobre una estructura estable." },
      { titulo: "Protección", texto: "Reducir la exposición directa a lluvia y viento y evitar que el módulo quede encharcado." },
      { titulo: "Recursos cercanos", texto: "Inventariar las plantas con flores que aportan néctar y polen durante la época de actividad." },
      { titulo: "Sin pesticidas", texto: "Evitar tratamientos químicos perjudiciales en el entorno inmediato." },
      { titulo: "Medición local", texto: "La orientación, la altura y las plantas próximas se observan o miden directamente en el emplazamiento." }
    ],
    proyecto: "Son criterios generales de consulta. El documento del equipo no concreta el emplazamiento definitivo del hotel."
  },
  beneficios: [
    { titulo: "Valor educativo", texto: "Permite aprender sobre materiales, ciclos vitales, identificación y diseño de observaciones." },
    { titulo: "Refugio localizado", texto: "Puede ofrecer cavidades a algunas abejas y avispas solitarias y rendijas a otros artrópodos." },
    { titulo: "Observación de polinizadores", texto: "Las abejas solitarias que anidan cerca pueden visitar flores; el hotel por sí solo no garantiza más polinización." },
    { titulo: "Reutilización crítica", texto: "El uso de materiales recuperados permite evaluar tanto sus ventajas como sus límites constructivos." }
  ],
  riesgos: [
    { titulo: "Concentración de nidos", texto: "La agregación artificial puede concentrar parásitos y animales que aprovechan las provisiones de nidos ajenos: avispas cuco, moscas bombílidas y moscas del género Cacoxenus (Cacoxenus indagator). También pueden aparecer ácaros del polen (Chaetodactylus spp.) y hongos que enferman a las larvas (Ascosphaera spp.)." },
    { titulo: "Depredación", texto: "Arañas y aves pueden depredar sobre ocupantes; la malla reduce algunos accesos, pero no elimina el riesgo." },
    { titulo: "Especies introducidas", texto: "Conviene registrar, sin manipular ni destruir nidos, especies introducidas como Megachile sculpturalis o Isodontia mexicana cuando su identificación sea fiable." },
    { titulo: "Higiene y conservación", texto: "La madera puede agrietarse y retener humedad. Si se hace mantenimiento, debe evitarse abrir cavidades cerradas que puedan estar ocupadas." }
  ],
  referencias: [
    { etiqueta: "Klein et al. (2007), polinizadores y cultivos", href: "https://doi.org/10.1098/rspb.2006.3721" },
    { etiqueta: "Ollerton, Winfree y Tarrant (2011), polinización de plantas con flor", href: "https://doi.org/10.1111/j.1600-0706.2010.18644.x" },
    { etiqueta: "MacIvor y Packer (2015), límites de los hoteles de abejas", href: "https://doi.org/10.1371/journal.pone.0122126" },
    { etiqueta: "Hallmann et al. (2017), biomasa de insectos voladores en Alemania", href: "https://doi.org/10.1371/journal.pone.0185809" },
    { etiqueta: "Sánchez-Bayo y Wyckhuys (2019), revisión mundial de declives", href: "https://doi.org/10.1016/j.biocon.2019.01.020" },
    { etiqueta: "Thomas, Jones y Hartley (2019), cautela metodológica sobre datos de declive", href: "https://doi.org/10.1111/gcb.14608" },
    { etiqueta: "IPBES (2016), evaluación mundial sobre polinizadores", href: "https://www.ipbes.net/ppa" },
    { etiqueta: "Wagner et al. (2021), Insect decline in the Anthropocene", href: "https://doi.org/10.1073/pnas.2023989118" },
    { etiqueta: "Müller et al. (2023), meteorología y biomasa de insectos en Alemania", href: "https://doi.org/10.1038/s41586-023-06402-z" },
    { etiqueta: "Williams (1994), citado dentro de Klein et al. (2007); cultivos europeos", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1702377/" }
  ],
};


/* CONTEXTO DEL EQUIPO Y EL PROYECTO */
const SOBRE_NOSOTROS = {
  intro: "Un proyecto de aula que convierte una construcción real en una oportunidad para investigar, revisar evidencias y comunicar ciencia con honestidad.",
  bloques: [
    { titulo: "El equipo y el centro", texto: "Somos alumnado de 2.º de Bachillerato de Ciencias del IES Alonso de Ercilla, en Ocaña. Desarrollamos este trabajo en la asignatura de Investigación y Desarrollo Científico." },
    { titulo: "Cómo nació el proyecto", texto: "Diseñamos y construimos un hotel de insectos para estudiar qué refugios ofrecen distintos materiales y qué límites tiene un módulo escolar hecho con recursos reutilizados." },
    { titulo: "Qué queremos compartir", texto: "Documentamos el proceso y distinguimos los insectos de otros artrópodos. El PDF plantea observar si el hotel se usa, pero no aporta resultados de observación." }
  ]
};


/* CONTENIDO EDUCATIVO DEL PROGRAMA ECOESCUELAS */
const ECOESCUELAS = {
  intro: "Ecoescuelas es un programa internacional de educación ambiental y gestión sostenible coordinado por la Foundation for Environmental Education (FEE) y gestionado en España por ADEAC. A continuación se resume su metodología como información general; no describe un calendario de acciones futuras para este hotel.",
  secciones: [
    { titulo: "1. Comité ambiental", texto: "El programa propone que un equipo de alumnado, docentes y personal del centro participe en las decisiones ambientales." },
    { titulo: "2. Ecoauditoría", texto: "El centro identifica su situación ambiental y recoge información útil para elegir prioridades." },
    { titulo: "3. Plan de acción", texto: "A partir de esa revisión, se acuerdan medidas y formas de valorar si se han llevado a cabo." },
    { titulo: "4. Seguimiento y evaluación", texto: "La metodología incluye evaluar las medidas elegidas. La forma y el calendario dependen de cada centro y no constituyen un plan de seguimiento de este hotel." },
    { titulo: "5. Integración curricular", texto: "El trabajo ambiental puede conectarse con Ciencias, Matemáticas y otras materias mediante datos, representaciones y comunicación." },
    { titulo: "6. Información y comunicación", texto: "El programa anima a comunicar el proceso, los resultados y las decisiones a la comunidad educativa." },
    { titulo: "7. Código de conducta", texto: "Acordar reglas para cuidar a los animales: no abrir nidos, no tocar cañas selladas y consultar antes de aplicar productos en el jardín." }
  ]
};

const PREGUNTAS_FRECUENTES = [
  { pregunta: "¿Qué animales pueden usar un hotel de insectos?", respuesta: "Depende de cada cavidad. Algunas abejas y avispas solitarias nidifican en tubos estrechos; otros artrópodos usan grietas como refugio. Hay que observar y, para identificar especies, reunir evidencias suficientes." },
  { pregunta: "¿Las abejas solitarias pican?", respuesta: "Las hembras pueden picar si se manipulan o quedan atrapadas, pero no defienden una colonia como una abeja social y suelen ser poco agresivas. Observa los nidos sin tocarlos." },
  { pregunta: "¿Cómo sé si una caña está ocupada?", respuesta: "Un tapón de barro suele verse liso; uno hecho con hojas puede mostrar bordes recortados. La forma del cierre no permite confirmar qué especie lo hizo ni si la caña sigue ocupada. Observa sin abrir ni retirar cañas selladas." },
  { pregunta: "¿Qué muestran las fotografías del proyecto?", respuesta: "Documentan el trabajo de construcción y el hotel terminado. No son un registro de animales ocupándolo ni permiten conocer su emplazamiento definitivo." },
  { pregunta: "¿Las arañas son insectos?", respuesta: "No. Las arañas son arácnidos y tienen cuatro pares de patas en los adultos; los insectos tienen tres pares y un par de antenas. Arañas y otros depredadores pueden usar las rendijas de ladrillos y tejas." },
  { pregunta: "¿Los ladrillos huecos son buenos nidos para abejas?", respuesta: "Los huecos anchos, abiertos por ambos extremos y de unos 20 mm del módulo no son adecuados para la mayoría de abejas que anidan en cavidades: suelen necesitar galerías más estrechas, con fondo cerrado y dimensiones apropiadas." },
  { pregunta: "¿Qué hago con las cañas selladas?", respuesta: "Déjalas en su sitio. No las abras, limpies ni retires mientras puedan contener cría en desarrollo. Revisa solo visualmente y documenta los cambios exteriores." },
  { pregunta: "¿Qué especies introducidas se citan como ejemplos externos?", respuesta: "Algunas fuentes sobre hoteles de insectos citan Megachile sculpturalis y Isodontia mexicana como ejemplos de especies introducidas en ciertos lugares. El PDF del proyecto no registra estas especies; cualquier identificación necesita evidencias y contexto local." },
  { pregunta: "¿Qué resultados de observación recoge el PDF?", respuesta: "El documento propone comprobar si los insectos usan el hotel y hacer un censo de biodiversidad de 15 días, con al menos cinco días de observación. No incluye registros, especies identificadas ni resultados del censo." },
  { pregunta: "¿Qué propone el programa Ecoescuelas?", respuesta: "Una metodología participativa de siete pasos: comité ambiental, ecoauditoría, plan de acción, seguimiento, integración curricular, comunicación y código de conducta. Es una explicación general del programa, no un compromiso de seguimiento futuro del hotel." },
  { pregunta: "¿El hotel garantiza más polinización o menos plagas?", respuesta: "No. Puede ofrecer refugio a ciertos invertebrados, pero los efectos dependen de la ocupación, las flores cercanas, el contexto y el mantenimiento. El proyecto debe medir resultados antes de atribuirlos al hotel." },
  { pregunta: "¿Cómo se guardan las puntuaciones del juego?", respuesta: "Los diez mejores resultados se guardan en este navegador, bajo el apodo que elija la persona que juega." }
];


/* Enlace público de la presentación de Canva; se ofrece también una apertura directa. */
const CONFIG_CANVA_EMBED_URL = "https://canva.link/hq916v7lk90rvum";
// Al añadirlo, guarda el horizontal 16:9 como assets/video-entrada-horizontal-16x9.mp4 y pon aquí esa ruta.
const INTRO_VIDEO_DESKTOP_SRC = "assets/video-entrada-horizontal-16x9.mp4";
// Al añadirlo, guarda el vertical 9:16 como assets/video-entrada-vertical-9x16.mp4 y pon aquí esa ruta.
const INTRO_VIDEO_MOBILE_SRC = "assets/video-entrada-vertical-9x16.mp4";
// Conserva el clip actual como respaldo hasta que se añadan los dos formatos nuevos.
const INTRO_VIDEO_FALLBACK_SRC = "assets/video-entrada.mp4";
const INTRO_VIDEO_MOBILE_QUERY = "(max-width: 420px), (orientation: portrait) and (max-width: 1024px)";
/* Activa estos medios después de guardar los archivos en assets/. */
const VIDEO_INFORMATIVO_SRC = ""; // Por ejemplo: "assets/video-informativo.mp4"
const PODCAST_SRC = ""; // Por ejemplo: "assets/podcast.mp3"

const $ = (selector) => document.querySelector(selector);
const views = [...document.querySelectorAll(".view")];
let currentView = "bienvenida";
let hotelIlustrado = true;
let currentInfoTab = "desarrollada";
let introLoadTimer = 0;
let introStallTimer = 0;
let introFallbackTimer = 0;
let introSession = 0;
let introVideoRefresh = null;
let modalReturnFocus = null;

function pushAppState(viewName, modal = null, data = {}, mode = "push") {
  const state = { hotelApp: true, view: viewName, modal, ...data };
  const subroute = modal || data.infoTab || "";
  const hash = `#${viewName}${subroute ? `/${subroute}` : ""}`;
  if (mode === "replace") window.history.replaceState(state, "", hash);
  else window.history.pushState(state, "", hash);
}

function renderView(viewName, { scrollToTop = true } = {}) {
  document.body.classList.toggle("is-game-view", viewName === "juego");
  document.body.classList.toggle("is-welcome-view", viewName === "bienvenida");
  document.body.classList.toggle("is-hub-view", viewName === "hub");
  document.body.classList.toggle("is-info-view", viewName === "info");
  views.forEach((view) => {
    const shouldShow = view.id === viewName;
    view.hidden = !shouldShow;
    view.classList.toggle("is-active", shouldShow);
  });
  currentView = viewName;
  window.dispatchEvent(new CustomEvent("hotel:viewchange", { detail: { view: viewName, infoTab: currentInfoTab } }));
  document.body.classList.toggle("is-intro", viewName === "intro");
  syncActiveNavigation(viewName);
  window.requestAnimationFrame(fitHotelImage);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (scrollToTop) window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
}

function showView(viewName, { historyMode = "push" } = {}) {
  if (viewName === currentView && !document.querySelector(".modal:not([hidden])")) return;
  if (currentView === "intro" && viewName !== "intro") cancelIntroPlayback();
  leaveCanvaFullscreen();
  hideAllModals();
  $(".section-nav").open = false;
  renderView(viewName);
  const stateData = viewName === "info" ? { infoTab: currentInfoTab } : {};
  pushAppState(viewName, null, stateData, historyMode);
}

function syncActiveNavigation(viewName) {
  document.querySelectorAll("[data-go]").forEach((button) => {
    const selected = button.dataset.go === viewName;
    button.classList.toggle("is-current", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const menuButton = $("#volverMenu");
  const coverButton = $("#volverPortada");
  const guideButton = $("#abrirGuia");
  const quickActions = $(".quick-actions");
  const isHub = viewName === "hub";
  const canShowActions = viewName !== "intro";
  quickActions.hidden = !canShowActions;
  menuButton.hidden = viewName === "bienvenida" || viewName === "intro";
  coverButton.hidden = viewName === "bienvenida" || viewName === "intro";
  guideButton.hidden = !isHub;
  menuButton.classList.toggle("is-current", isHub);
  if (isHub) menuButton.setAttribute("aria-current", "page");
  else menuButton.removeAttribute("aria-current");
}


function setInfoTab(tabName, { history = true, focus = false } = {}) {
  const tabs = [...document.querySelectorAll(".info-tabs [role=tab][data-info-tab]")];
  const selectedTab = tabs.find((candidate) => candidate.dataset.infoTab === tabName);
  const validTab = selectedTab ? tabName : "desarrollada";
  currentInfoTab = validTab;
  tabs.forEach((button) => {
    const selected = button.dataset.infoTab === validTab;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll(".info-panel").forEach((panel) => {
    panel.hidden = panel.id !== `infoPanel${validTab[0].toUpperCase()}${validTab.slice(1)}`;
  });
  if (validTab !== "canva") $(".canva-layout").classList.remove("is-expanded");
  updateCanvaFullscreenButton();
  window.dispatchEvent(new CustomEvent("hotel:viewchange", { detail: { view: currentView, infoTab: validTab } }));
  if (history && currentView === "info") pushAppState("info", null, { infoTab: validTab });
  if (focus) selectedTab?.focus();
}


function notifyModalChange(open, modal = null) {
  window.dispatchEvent(new CustomEvent("hotel:modalchange", { detail: { open, modal } }));
}

function hideAllModals() {
  const active = document.querySelector(".modal:not([hidden])");
  document.querySelectorAll(".modal").forEach((modal) => { modal.hidden = true; });
  document.body.style.overflow = "";
  if (active) {
    notifyModalChange(false, active.id);
    if (modalReturnFocus?.isConnected) modalReturnFocus.focus({ preventScroll: true });
    modalReturnFocus = null;
  }
}


function showUtilityModal(kind, { history = true } = {}) {
  if (kind !== "guia") return;
  const modal = $("#modalGuia");
  if (history && modal.hidden) modalReturnFocus = document.activeElement;
  modal.hidden = false; document.body.style.overflow = "hidden"; notifyModalChange(true, modal.id);
  if (history) pushAppState(currentView, "guia", currentView === "info" ? { infoTab: currentInfoTab } : {});
  modal.querySelector(".modal-close").focus();
}

function restoreHistoryState(state) {
  leaveCanvaFullscreen();
  const validView = state?.hotelApp && views.some((view) => view.id === state.view) ? state.view : "bienvenida";
  if (validView !== "intro") cancelIntroPlayback();
  renderView(validView, { scrollToTop: false });
  if (validView === "info") setInfoTab(state.infoTab || "desarrollada", { history: false });
  hideAllModals();
  if (!state?.hotelApp || !state.modal) return;
  if (state.modal === "material") renderMaterialModal(state.materialIndex ?? 0, { history: false });
  else if (state.modal === "guia") showUtilityModal(state.modal, { history: false });
  else if (state.modal === "gallery") showGalleryModal(state.galleryIndex ?? 0, { history: false });
}


function markImageFallback(image, container) {
  // No se usa { once: true }: el visitante puede abrir varios materiales con fotos aún pendientes.
  image.addEventListener("error", () => container.classList.add("is-missing"));
  image.addEventListener("load", () => container.classList.remove("is-missing"));
  // La imagen puede haber fallado antes de que se registre el listener (por ejemplo, desde la caché).
  if (image.complete && !image.naturalWidth) container.classList.add("is-missing");
}

// Mantiene las coordenadas del marcador sincronizadas con la vista activa.
function updateHotspotPositions() {
  const coordinateKey = hotelIlustrado ? "ilustrada" : "real";
  document.querySelectorAll("#puntosHotel .hotspot").forEach((point, index) => {
    const coordinates = MATERIALES[index][coordinateKey];
    const missingFromIllustration = hotelIlustrado && index === 7;
    point.hidden = missingFromIllustration;
    point.disabled = missingFromIllustration;
    point.style.top = `${coordinates.top}%`;
    point.style.left = `${coordinates.left}%`;
  });
}

function buildHotspots() {
  const container = $("#puntosHotel");
  container.replaceChildren();
  MATERIALES.forEach((material, index) => {
    const point = document.createElement("button");
    point.type = "button";
    point.className = "hotspot";
    point.textContent = String(index + 1);
    point.setAttribute("aria-label", `Abrir información: ${material.nombre}`);
    point.addEventListener("click", () => openMaterial(index));
    container.append(point);
  });
  updateHotspotPositions();
}


function renderScientificText(element, text) {
  const pattern = /\b[A-Z][a-z]+\s+(?:[a-z][a-z]+|spp\.)/g;
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > cursor) element.append(document.createTextNode(text.slice(cursor, match.index)));
    if (SCIENTIFIC_NAMES.has(match[0].toLocaleLowerCase("es"))) {
      appendTaxonName(element, match[0]);
    } else {
      element.append(document.createTextNode(match[0]));
    }
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) element.append(document.createTextNode(text.slice(cursor)));
}

function renderGeneralInfo() {
  const container = $("#infoStory");
  const make = (tag, className = "", text = "") => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const rich = (tag, className, text) => {
    const element = make(tag, className);
    renderScientificText(element, text);
    return element;
  };
  const makeSection = (className, eyebrow, title, intro = "") => {
    const section = make("section", `info-block ${className}`);
    const heading = make("header", "info-block-heading");
    if (eyebrow) heading.append(make("p", "eyebrow", eyebrow));
    heading.append(make("h4", "info-block-title", title));
    if (intro) heading.append(make("p", "info-block-intro", intro));
    section.append(heading);
    return section;
  };
  const makeCards = (items, className, cardClass = "info-card") => {
    const grid = make("div", className);
    items.forEach((item, index) => {
      const card = make("article", cardClass);
      card.append(make("span", "info-card-index", String(index + 1).padStart(2, "0")));
      card.append(make("h5", "info-card-title", item.titulo));
      card.append(rich("p", "info-card-copy", item.texto));
      grid.append(card);
    });
    return grid;
  };
  const makeList = (items, className) => {
    const list = make("ul", className);
    items.forEach((item) => list.append(rich("li", "", item)));
    return list;
  };
  container.replaceChildren();

  const hero = make("section", "info-story-hero");
  const heroCopy = make("div", "info-story-hero-copy");
  heroCopy.append(
    make("p", "info-hero-kicker", "Proyecto construido y documentado"),
    make("h4", "info-story-title", "Lo que sabemos y lo que cuenta la ciencia"),
    make("p", "info-story-summary", "Primero presentamos el trabajo descrito por el equipo. Después, en un bloque separado, reunimos información general y fuentes externas.")
  );
  hero.append(heroCopy);
  container.append(hero);

  const project = makeSection("info-project-results", "Información del equipo y del PDF del proyecto", "Lo que hemos hecho y encontrado nosotros", "Este bloque recoge únicamente el proceso, los materiales y los objetivos que aparecen en el documento y en las fotografías del equipo.");
  project.append(makeCards(INFORMACION_PROYECTO.objetivos, "info-cards-grid info-cards-three", "info-card info-objective-card"));
  project.append(make("h5", "info-subheading", "Materiales descritos en el PDF"));
  project.append(makeList(INFORMACION_PROYECTO.materiales, "info-material-chips"));
  project.append(makeCards(INFORMACION_PROYECTO.notas, "info-cards-grid info-cards-three", "info-card info-project-note-card"));
  const gallery = make("section", "info-project-gallery");
  gallery.append(make("p", "eyebrow", "Registro visual del equipo"), make("h4", "info-feature-title", "Del montaje al hotel construido"), make("p", "info-feature-copy", "Las fotografías disponibles documentan el proceso de construcción y el módulo terminado; no son un registro de animales ocupándolo."));
  const galleryGrid = make("div", "project-gallery-grid");
  INFORMACION_PROYECTO.galeria.forEach((photo, index) => {
    const figure = make("figure", "project-photo-card");
    const button = make("button", "project-photo-link");
    button.type = "button";
    button.dataset.galleryIndex = String(index);
    button.setAttribute("aria-label", `Ampliar fotografía ${index + 1}: ${photo.pie}`);
    const image = make("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    image.decoding = "async";
    button.append(image);
    figure.append(button, make("figcaption", "", photo.pie));
    galleryGrid.append(figure);
  });
  gallery.append(galleryGrid);
  project.append(gallery);
  container.append(project);

  const external = makeSection("info-external", "Información general y documentación consultada", "Información complementaria / búsquedas externas", "Esta parte resume conocimientos generales publicados en las fuentes que se indican. Sus recomendaciones no son observaciones realizadas en nuestro hotel.");
  const insecto = make("article", "info-topic-card info-insects-card");
  insecto.append(make("p", "eyebrow", "Quiénes son los insectos"), make("h4", "info-topic-title", "Un grupo dentro de los artrópodos"), rich("p", "info-topic-copy", INFORMACION_GENERAL.insectos.texto));
  insecto.append(make("p", "info-anatomy-label", "Rasgos diagnósticos habituales"), makeList(["Cabeza, tórax y abdomen", "Un par de antenas", "Tres pares de patas articuladas en el tórax", "Alas habituales en adultos, con excepciones"], "info-check-list"));
  const comparisons = make("div", "info-comparison-grid");
  INFORMACION_GENERAL.insectos.otros.forEach((item) => {
    const card = make("article", "info-comparison-card");
    card.append(make("h5", "", item.titulo), rich("p", "", item.texto));
    comparisons.append(card);
  });
  insecto.append(comparisons);

  const importance = make("article", "info-topic-card info-importance-card");
  importance.append(make("p", "eyebrow", "Por qué importan"), make("h4", "info-topic-title", "Funciones ecológicas y cifras con contexto"), rich("p", "info-topic-copy", INFORMACION_GENERAL.importancia.texto));
  const pollinationStats = make("div", "info-pollination-stats");
  INFORMACION_GENERAL.importancia.polinizacion.forEach((stat) => {
    const item = make("div", "info-pollination-stat");
    item.append(make("strong", "", stat.valor), make("span", "", stat.etiqueta));
    pollinationStats.append(item);
  });
  importance.append(pollinationStats, makeList(INFORMACION_GENERAL.importancia.funciones, "info-check-list"));
  importance.append(rich("p", "info-threat-note", INFORMACION_GENERAL.importancia.amenaza));
  importance.append(make("p", "info-reflection", INFORMACION_GENERAL.importancia.cierre));
  const ecosystem = make("section", "info-block info-insects-importance");
  ecosystem.append(insecto, importance);
  external.append(ecosystem);

  const whatIs = make("section", "info-what-is");
  whatIs.append(make("p", "eyebrow", "¿Qué es un hotel de insectos?"), make("h4", "info-feature-title", "Un refugio artificial con límites"), rich("p", "info-feature-copy", INFORMACION_GENERAL.queEs.texto), make("p", "info-feature-quote", INFORMACION_GENERAL.queEs.cierre));
  external.append(whatIs);

  const risks = makeSection("info-risks", "Ecología y precauciones generales", "Posibles límites de estos refugios", "La ocupación, si se produce, no demuestra por sí sola un beneficio de conservación.");
  risks.append(makeCards(INFORMACION_GENERAL.riesgos, "info-cards-grid info-cards-benefits", "info-card info-risk-card"));
  external.append(risks);

  const location = makeSection("info-location", "Criterios externos", "Qué se suele tener en cuenta al instalar un hotel", INFORMACION_GENERAL.ubicacion.introduccion);
  location.append(makeCards(INFORMACION_GENERAL.ubicacion.factores, "info-cards-grid info-location-grid", "info-card info-location-card"));
  location.append(make("p", "info-location-note", INFORMACION_GENERAL.ubicacion.proyecto));
  external.append(location);

  const benefits = makeSection("info-benefits", "Posibles usos", "Qué puede aportar un hotel de insectos");
  benefits.append(makeCards(INFORMACION_GENERAL.beneficios, "info-cards-grid info-cards-benefits", "info-card info-benefit-card"));
  external.append(benefits);

  const refs = makeSection("info-references", "Fuentes externas", "Referencias bibliográficas");
  const refList = make("ul", "info-reference-list");
  INFORMACION_GENERAL.referencias.forEach((reference) => {
    const item = make("li");
    const link = make("a", "", reference.etiqueta);
    link.href = reference.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    refList.append(item);
  });
  refs.append(refList);
  external.append(refs);
  container.append(external);
}



function renderAbout() {
  $("#aboutIntro").textContent = SOBRE_NOSOTROS.intro;
  const container = $("#aboutCards");
  SOBRE_NOSOTROS.bloques.forEach((item, index) => {
    const card = document.createElement("article");
    const number = document.createElement("span");
    const title = document.createElement("h3");
    const text = document.createElement("p");
    number.textContent = String(index + 1).padStart(2, "0");
    title.textContent = item.titulo;
    text.textContent = item.texto;
    card.append(number, title, text);
    container.append(card);
  });
}

function renderEcoescuelas() {
  $("#ecoIntro").textContent = ECOESCUELAS.intro;
  const container = $("#ecoCards");
  container.replaceChildren();
  ECOESCUELAS.secciones.forEach((item, index) => {
    const card = document.createElement("article");
    const number = document.createElement("span");
    const title = document.createElement("h3");
    const text = document.createElement("p");
    number.textContent = String(index + 1).padStart(2, "0");
    title.textContent = item.titulo;
    text.textContent = item.texto;
    card.append(number, title, text);
    container.append(card);
  });
}


function renderFaq() {
  const container = $("#faqList");
  PREGUNTAS_FRECUENTES.forEach((item, index) => {
    const details = document.createElement("details");
    details.className = "faq-item";
    if (index === 0) details.open = true;
    const summary = document.createElement("summary");
    const answer = document.createElement("p");
    summary.textContent = item.pregunta;
    renderScientificText(answer, item.respuesta);
    details.append(summary, answer);
    container.append(details);
  });
}

function configureCanvaEmbed() {
  const placeholder = $("#canvaPlaceholder");
  const iframe = $("#canvaPresentation");
  const openLink = $("#canvaOpenNewTab");
  const embedUrl = CONFIG_CANVA_EMBED_URL.trim();
  const fullscreenButton = $("#canvaFullscreen");
  fullscreenButton.hidden = true;
  if (!embedUrl) return;
  try {
    const url = new URL(embedUrl);
    const isCanva = url.hostname === "canva.link" || url.hostname === "canva.com" || url.hostname.endsWith(".canva.com");
    if (url.protocol !== "https:" || !isCanva) {
      throw new Error("Usa el enlace seguro de inserción de Canva.");
    }
    openLink.href = url.href;
    openLink.hidden = false;
    iframe.src = url.href;
    iframe.hidden = false;
    placeholder.hidden = true;
    fullscreenButton.hidden = false;
  } catch {
    placeholder.querySelector("strong").textContent = "Revisa el enlace de Canva";
    placeholder.querySelector("p").textContent = "La presentación no se ha podido abrir desde aquí. Puedes consultar la información del proyecto en esta web.";
  }
}

function updateCanvaFullscreenButton() {
  const viewer = $(".canva-layout");
  const button = $("#canvaFullscreen");
  const expanded = viewer.classList.contains("is-expanded") || document.fullscreenElement === viewer;
  button.setAttribute("aria-pressed", String(expanded));
  button.textContent = expanded ? "Cerrar pantalla completa" : "Ver a pantalla completa";
}

async function toggleCanvaFullscreen() {
  const viewer = $(".canva-layout");
  if (viewer.classList.contains("is-expanded") || document.fullscreenElement === viewer) {
    leaveCanvaFullscreen();
    return;
  }
  try {
    if (typeof viewer.requestFullscreen !== "function") throw new Error("Fullscreen API no disponible");
    await viewer.requestFullscreen();
  } catch {
    viewer.classList.add("is-expanded");
  }
  updateCanvaFullscreenButton();
}

function leaveCanvaFullscreen() {
  const viewer = $(".canva-layout");
  viewer.classList.remove("is-expanded");
  if (document.fullscreenElement === viewer && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  updateCanvaFullscreenButton();
}

document.addEventListener("fullscreenchange", updateCanvaFullscreenButton);

function openCanvaMaterial(index) {
  const viewer = $(".canva-layout");
  viewer.classList.remove("is-expanded");
  updateCanvaFullscreenButton();
  renderMaterialModal(index);
}

// Ajusta el contenedor de puntos al rectángulo visible de la imagen completa.
// Así object-fit: contain nunca deja los puntos desplazados en las bandas laterales/superiores.
function fitHotelImage() {
  const scene = $("#hotelScene");
  const stage = $("#hotelStage");
  const image = $("#imagenHotel");
  if (!image.naturalWidth || !image.naturalHeight || !scene.clientWidth || !scene.clientHeight) return;
  const scale = Math.min(scene.clientWidth / image.naturalWidth, scene.clientHeight / image.naturalHeight);
  stage.style.width = `${Math.round(image.naturalWidth * scale)}px`;
  stage.style.height = `${Math.round(image.naturalHeight * scale)}px`;
}

function renderMaterialModal(index, { history = true } = {}) {
  const material = MATERIALES[index];
  if (!material) return;
  const modal = $("#modalMaterial");
  if (history && modal.hidden) modalReturnFocus = document.activeElement;
  const image = $("#imagenInsecto");
  const imageBox = $("#modalImage");
  $("#modalNumber").textContent = `Compartimento ${String(index + 1).padStart(2, "0")} de 08`;
  $("#modalTitle").textContent = material.nombre;
  $("#modalDescription").replaceChildren(); renderScientificText($("#modalDescription"), material.descripcion);
  $("#modalFunction").replaceChildren(); renderScientificText($("#modalFunction"), material.funcion);
  $("#modalGeometry").replaceChildren(); renderScientificText($("#modalGeometry"), material.geometria);
  $("#modalDiagnosis").replaceChildren(); renderScientificText($("#modalDiagnosis"), material.diagnostico);
  image.alt = material.imagen ? `Imagen de referencia para ${material.nombre}` : "";
  image.removeAttribute("src");
  $("#fallbackSymbol").textContent = material.icono;
  const orders = [...new Set(material.taxones.map((taxon) => taxon.orden))].join(", ");
  const families = [...new Set(material.taxones.map((taxon) => taxon.familia))].join(", ");
  $("#fallbackOrder").textContent = `Orden/grupo: ${orders}`;
  $("#fallbackFamily").textContent = `Familia: ${families}`;
  $("#fallbackGeometry").textContent = material.geometria;
  const taxonList = $("#modalTaxa");
  taxonList.replaceChildren();
  material.taxones.forEach((taxon) => {
    const item = document.createElement("li");
    appendTaxonName(item, taxon.nombre);
    const details = document.createElement("span");
    details.textContent = " · " + (COMMON_NAMES[taxon.nombre] || "grupo posible") + " · " + taxon.orden + " · " + taxon.familia;
    item.append(details);
    taxonList.append(item);
  });
  imageBox.classList.toggle("is-missing", !material.imagen);
  if (material.imagen) image.src = material.imagen;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  notifyModalChange(true, modal.id);
  if (history) pushAppState(currentView, "material", {
    materialIndex: index,
    ...(currentView === "info" ? { infoTab: currentInfoTab } : {})
  });
  modal.querySelector(".modal-close").focus();
}

function showGalleryModal(index, { history = true } = {}) {
  const photos = INFORMACION_PROYECTO.galeria;
  const safeIndex = ((Number(index) % photos.length) + photos.length) % photos.length;
  const photo = photos[safeIndex];
  const modal = $("#galleryModal");
  if (history && modal.hidden) modalReturnFocus = document.activeElement;
  $("#galleryImage").src = photo.src;
  $("#galleryImage").alt = photo.alt;
  $("#galleryCaption").textContent = photo.pie;
  $("#galleryPosition").textContent = `Fotografía ${safeIndex + 1} de ${photos.length}`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  notifyModalChange(true, modal.id);
  if (history) pushAppState(currentView, "gallery", { galleryIndex: safeIndex, ...(currentView === "info" ? { infoTab: currentInfoTab } : {}) });
  $("#galleryNext").dataset.index = String(safeIndex);
  $("#galleryPrevious").dataset.index = String(safeIndex);
  modal.querySelector(".modal-close").focus();
}

function moveGallery(delta) {
  const current = Number($("#galleryPosition").textContent.match(/\d+/)?.[0] || 1) - 1;
  showGalleryModal(current + delta, { history: false });
  const index = Number($("#galleryPosition").textContent.match(/\d+/)?.[0] || 1) - 1;
  const state = window.history.state;
  if (state?.hotelApp && state.modal === "gallery") pushAppState(currentView, "gallery", { galleryIndex: index, ...(currentView === "info" ? { infoTab: currentInfoTab } : {}) }, "replace");
}


function openMaterial(index) {
  renderMaterialModal(index);
}

function closeModal() {
  if (document.querySelector(".modal:not([hidden])")) {
    if (window.history.state?.hotelApp && window.history.state.modal) window.history.back();
    else hideAllModals();
  }
}

function cancelIntroPlayback() {
  window.clearTimeout(introLoadTimer);
  window.clearTimeout(introStallTimer);
  window.clearTimeout(introFallbackTimer);
  introLoadTimer = 0;
  introStallTimer = 0;
  introFallbackTimer = 0;
  introSession += 1;
  introVideoRefresh = null;

  const welcome = $("#bienvenida");
  const button = $("#empezar");
  const video = $("#videoEntrada");
  button.disabled = false;
  video.pause();
  video.onended = null;
  video.onerror = null;
  video.onplaying = null;
  video.onwaiting = null;
  video.onstalled = null;
  video.ontimeupdate = null;
  video.style.display = "";
  $("#introFallback").hidden = true;
}

function goHub() {
  showView("hub", { historyMode: "replace" });
}

function toggleHotelImage() {
  hotelIlustrado = !hotelIlustrado;
  const image = $("#imagenHotel");
  image.src = hotelIlustrado ? "assets/hotel-animado.jpg" : "assets/hotel-real.jpg";
  image.alt = hotelIlustrado
    ? "Esquema ilustrado del hotel; el tronco perforado del tejado no aparece como pieza independiente"
    : "Fotografía del hotel construido durante la fase de taller en interior, con el tronco perforado visible en el tejado";
  $("#alternarHotel").textContent = hotelIlustrado ? "Ver foto real" : "Ver versión ilustrada";
  updateHotspotPositions();
}

function playIntroVideo() {
  showView("intro");
  const video = $("#videoEntrada");
  const fallback = $("#introFallback");
  const session = ++introSession;
  let movedOn = false;
  let fallbackStarted = false;
  let playbackRequested = false;
  const failedSources = new Set();
  const isCurrentSession = () => session === introSession;
  const finish = () => {
    if (!isCurrentSession() || movedOn) return;
    movedOn = true;
    introVideoRefresh = null;
    goHub();
  };
  const clearStallTimer = () => {
    window.clearTimeout(introStallTimer);
    introStallTimer = 0;
  };
  const armStallTimer = () => {
    clearStallTimer();
    introStallTimer = window.setTimeout(useFallback, 8000);
  };
  const useFallback = () => {
    if (!isCurrentSession() || movedOn || fallbackStarted) return;
    fallbackStarted = true;
    introVideoRefresh = null;
    window.clearTimeout(introLoadTimer);
    introLoadTimer = 0;
    clearStallTimer();
    video.pause();
    video.onended = null;
    video.onerror = null;
    video.onplaying = null;
    video.onwaiting = null;
    video.onstalled = null;
    video.ontimeupdate = null;
    video.style.display = "none";
    fallback.hidden = false;
    // La animación visual tiene una duración finita y el temporizador garantiza la salida.
    introFallbackTimer = window.setTimeout(finish, 4200);
  };
  const armLoadTimer = () => {
    window.clearTimeout(introLoadTimer);
    introLoadTimer = window.setTimeout(useFallback, 12000);
  };
  const switchToNextAvailableSource = () => {
    const activeSource = video.dataset.activeIntroSrc;
    if (activeSource) failedSources.add(activeSource);
    const nextChoice = chooseIntroVideo(failedSources);
    if (!nextChoice) return false;
    const changed = setIntroVideoSource(video, nextChoice, {
      resumePlayback: playbackRequested,
      onPlaybackError: useFallback
    });
    if (changed) armLoadTimer();
    return changed;
  };
  fallback.hidden = true;
  video.style.display = "block";
  video.onended = finish;
  video.onerror = () => {
    if (!switchToNextAvailableSource()) useFallback();
  };
  video.onplaying = () => {
    window.clearTimeout(introLoadTimer);
    introLoadTimer = 0;
    clearStallTimer();
  };
  video.onwaiting = armStallTimer;
  video.onstalled = armStallTimer;
  video.ontimeupdate = clearStallTimer;

  introVideoRefresh = () => {
    if (!isCurrentSession() || movedOn || fallbackStarted) return;
    const choice = chooseIntroVideo(failedSources);
    if (!choice) { useFallback(); return; }
    if (setIntroVideoSource(video, choice, {
      resumePlayback: playbackRequested,
      onPlaybackError: useFallback
    })) armLoadTimer();
  };

  // Si la descarga o el inicio de reproducción se quedan pendientes, la entrada no se bloquea.
  armLoadTimer();
  try {
    video.pause();
    const initialChoice = chooseIntroVideo(failedSources);
    if (!initialChoice) { useFallback(); return; }
    const sourceChanged = setIntroVideoSource(video, initialChoice);
    if (!sourceChanged) {
      try { video.currentTime = 0; } catch { /* Algunos navegadores aún no tienen metadatos. */ }
      video.load();
    }
    playbackRequested = true;
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(useFallback);
  } catch {
    useFallback();
  }
}

// La entrada empieza en el mismo gesto del usuario para iniciar el vídeo sin espera.
function startIntro() {
  const button = $("#empezar");
  if (button.disabled) return;
  cancelIntroPlayback();
  button.disabled = true;
  playIntroVideo();
}

function chooseIntroVideo(failedSources = new Set()) {
  const isMobileLayout = window.matchMedia
    ? window.matchMedia(INTRO_VIDEO_MOBILE_QUERY).matches
    : window.innerWidth <= 700;
  const preferred = isMobileLayout
    ? { src: INTRO_VIDEO_MOBILE_SRC.trim(), variant: "mobile" }
    : { src: INTRO_VIDEO_DESKTOP_SRC.trim(), variant: "desktop" };
  const alternate = isMobileLayout
    ? { src: INTRO_VIDEO_DESKTOP_SRC.trim(), variant: "desktop" }
    : { src: INTRO_VIDEO_MOBILE_SRC.trim(), variant: "mobile" };
  const fallback = { src: INTRO_VIDEO_FALLBACK_SRC.trim(), variant: "fallback" };
  return [preferred, alternate, fallback].find((choice) => {
    if (!choice.src) return false;
    try { return !failedSources.has(new URL(choice.src, document.baseURI).href); }
    catch { return false; }
  }) || null;
}

function setIntroVideoSource(video, choice, { resumePlayback = false, onPlaybackError = null } = {}) {
  if (!choice) return false;
  const resolvedSrc = new URL(choice.src, document.baseURI).href;
  video.classList.toggle("intro-video--portrait", choice.variant === "mobile");
  if (video.dataset.activeIntroSrc === resolvedSrc) return false;
  const resumeAt = Number.isFinite(video.currentTime) ? video.currentTime : 0;
  video.dataset.activeIntroSrc = resolvedSrc;
  video.src = choice.src;
  video.load();

  if (resumePlayback) {
    video.addEventListener("loadedmetadata", () => {
      if (video.dataset.activeIntroSrc !== resolvedSrc) return;
      if (resumeAt > 0 && Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = Math.min(resumeAt, Math.max(0, video.duration - 0.1));
      }
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => onPlaybackError?.());
    }, { once: true });
  }
  return true;
}

function refreshIntroVideoForViewport() {
  if (currentView === "intro" && introVideoRefresh) introVideoRefresh();
}

function setupMediaFallbacks() {
  const videoInfo = $("#videoInformativo");
  const podcast = $("#audioPodcast");
  const videoEmpty = videoInfo.parentElement.querySelector(".media-empty");
  const videoTitle = videoEmpty.querySelector("h3");
  const videoMessage = videoEmpty.querySelector("p");
  let videoLoadTimer = 0;

  videoInfo.addEventListener("loadstart", () => {
    videoTitle.textContent = "Cargando vídeo";
    videoMessage.textContent = "El archivo está tardando en prepararse; puedes continuar explorando la web mientras se carga.";
  });
  videoInfo.addEventListener("canplay", () => {
    window.clearTimeout(videoLoadTimer);
    videoLoadTimer = 0;
    videoInfo.classList.remove("is-unavailable");
    videoEmpty.hidden = true;
  });
  videoInfo.addEventListener("error", () => {
    window.clearTimeout(videoLoadTimer);
    videoLoadTimer = 0;
    videoInfo.classList.add("is-unavailable");
    videoEmpty.hidden = false;
    videoTitle.textContent = "Resumen del recorrido";
    videoMessage.textContent = "El archivo audiovisual no está disponible en esta versión. La galería y la información desarrollada conservan el relato del montaje.";
  });
  if (VIDEO_INFORMATIVO_SRC.trim()) {
    videoInfo.src = VIDEO_INFORMATIVO_SRC.trim();
    videoInfo.load();
    videoLoadTimer = window.setTimeout(() => {
      if (videoInfo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
        videoInfo.classList.add("is-unavailable");
        videoEmpty.hidden = false;
        videoTitle.textContent = "El vídeo está tardando en cargar";
        videoMessage.textContent = "Puedes continuar por el resto de la web. El reproductor aparecerá cuando el archivo esté listo.";
      }
    }, 12000);
  }

  podcast.addEventListener("loadstart", () => {
    $("#podcastHeading").textContent = "Cargando pódcast";
    $("#podcastDescription").textContent = "El audio está tardando en prepararse. Puedes continuar explorando la web mientras se carga.";
  });
  podcast.addEventListener("canplay", () => {
    podcast.closest(".audio-panel").querySelector("h3").textContent = "Pódcast disponible";
    podcast.closest(".audio-panel").querySelector("p").textContent = "Pulsa reproducir para escuchar el relato del proyecto.";
    $("#podcastPending").hidden = true;
    podcast.hidden = false;
  });
  podcast.addEventListener("error", () => {
    podcast.hidden = true;
    $("#podcastPending").hidden = false;
    $("#podcastHeading").textContent = "Sinopsis del pódcast";
    $("#podcastDescription").textContent = "El audio no está disponible en esta versión. El resumen textual sigue accesible en esta sección.";
  });
  if (PODCAST_SRC.trim()) {
    podcast.src = PODCAST_SRC.trim();
    podcast.load();
  }
}

function init() {
  document.body.classList.add("is-welcome-view");
  syncActiveNavigation("bienvenida");
  buildHotspots();
  renderGeneralInfo();
  renderAbout();
  renderEcoescuelas();
  renderFaq();
  configureCanvaEmbed();
  updateCanvaFullscreenButton();
  markImageFallback($("#imagenHotel"), $("#hotelScene"));
  document.querySelectorAll(".zoom-frame img").forEach((image) => markImageFallback(image, image.parentElement));
  markImageFallback($("#imagenInsecto"), $("#modalImage"));
  setupMediaFallbacks();

  $("#imagenHotel").addEventListener("load", () => window.requestAnimationFrame(fitHotelImage));
  window.addEventListener("resize", fitHotelImage);
  window.addEventListener("resize", refreshIntroVideoForViewport, { passive: true });
  window.addEventListener("orientationchange", refreshIntroVideoForViewport, { passive: true });
  if (window.matchMedia) {
    const introMobileQuery = window.matchMedia(INTRO_VIDEO_MOBILE_QUERY);
    if (introMobileQuery.addEventListener) introMobileQuery.addEventListener("change", refreshIntroVideoForViewport);
    else if (introMobileQuery.addListener) introMobileQuery.addListener(refreshIntroVideoForViewport);
  }
  if (window.ResizeObserver) new ResizeObserver(fitHotelImage).observe($("#hotelScene"));
  if ($("#imagenHotel").complete) window.requestAnimationFrame(fitHotelImage);

  $("#empezar").addEventListener("click", startIntro);
  $("#saltarIntro").addEventListener("click", goHub);
  $("#volverMenu").addEventListener("click", () => showView("hub"));
  $("#volverPortada").addEventListener("click", () => showView("bienvenida"));
  $("#abrirGuia").addEventListener("click", () => showUtilityModal("guia"));
  document.querySelectorAll("[data-guide-go]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.guideGo, { historyMode: "replace" }));
  });
  $("#guiaAbrirAsistente").addEventListener("click", () => {
    hideAllModals();
    const assistantOpen = $("#assistantToggle").getAttribute("aria-pressed") === "true";
    const guideState = {
      ...(currentView === "info" ? { infoTab: currentInfoTab } : {}),
      ...(assistantOpen ? { assistantOpen: true } : {})
    };
    pushAppState(currentView, null, guideState, "replace");
    if (!assistantOpen) $("#assistantToggle").click();
  });
  $("#alternarHotel").addEventListener("click", toggleHotelImage);
  document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => {
    showView(button.dataset.go);
    $(".section-nav").open = false;
  }));
  document.querySelectorAll(".info-tabs [role=tab][data-info-tab]").forEach((button) => {
    button.addEventListener("click", () => setInfoTab(button.dataset.infoTab));
  });
  $(".info-tabs").addEventListener("keydown", (event) => {
    const tabs = [...document.querySelectorAll(".info-tabs [role=tab][data-info-tab]")];
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) return;
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    setInfoTab(tabs[nextIndex].dataset.infoTab, { focus: true });
  });
  document.querySelectorAll(".info-related [data-info-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      const jump = button.dataset.infoJump;
      if (jump === "hotel") {
        showView("hotel");
        return;
      }
      if (currentView !== "info") showView("info");
      setInfoTab(jump);
    });
  });
  $("#infoStory").addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-index]");
    if (button) showGalleryModal(Number(button.dataset.galleryIndex));
  });
  $("#galleryPrevious").addEventListener("click", () => moveGallery(-1));
  $("#galleryNext").addEventListener("click", () => moveGallery(1));
  $("#galleryModal").addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); moveGallery(-1); }
    else if (event.key === "ArrowRight") { event.preventDefault(); moveGallery(1); }
  });
  document.querySelectorAll("[data-material-index]").forEach((button) => {
    button.addEventListener("click", () => openCanvaMaterial(Number(button.dataset.materialIndex)));
  });
  $("#canvaFullscreen").addEventListener("click", toggleCanvaFullscreen);
  document.querySelectorAll("[data-close-modal]").forEach((node) => node.addEventListener("click", closeModal));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { if ($(".canva-layout.is-expanded")) leaveCanvaFullscreen(); closeModal(); return; }
    if (event.key !== "Tab") return;
    const modal = document.querySelector(".modal:not([hidden])");
    if (!modal) return;
    const focusable = [...modal.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])')]
      .filter((element) => !element.hidden && element.getAttribute("aria-hidden") !== "true");
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  });
  window.addEventListener("hotel:voicecommand", (event) => {
    if (event.detail?.action === "navigate" && views.some((view) => view.id === event.detail.target)) showView(event.detail.target);
    else if (event.detail?.action === "infoTab") {
      if (currentView !== "info") showView("info");
      setInfoTab(event.detail.tab, { history: false });
      pushAppState("info", null, { infoTab: currentInfoTab }, "replace");
    } else if (event.detail?.action === "guide") showUtilityModal("guia");
  });
  window.addEventListener("popstate", (event) => restoreHistoryState(event.state));
  const path = decodeURIComponent(window.location.hash.slice(1)).split("/");
  const hashView = path[0], validViews = new Set(views.map((view) => view.id));
  const initialView = validViews.has(hashView) ? hashView : "bienvenida";
  renderView(initialView, { scrollToTop: false });
  if (initialView === "info" && path[1]) setInfoTab(path[1], { history: false });
  const initialState = { hotelApp: true, view: initialView, modal: null, ...(initialView === "info" ? { infoTab: currentInfoTab } : {}) };
  window.history.replaceState(initialState, "", "#" + initialView + (initialView === "info" && currentInfoTab !== "desarrollada" ? "/" + currentInfoTab : ""));
}

init();
