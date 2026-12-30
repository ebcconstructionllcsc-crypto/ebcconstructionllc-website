// Used in both publishing paths. Only enhance existing routes with real portfolio links.
const featuredCities = {
  'greer-sc':'Greer', 'greenville-sc':'Greenville', 'spartanburg-sc':'Spartanburg', 'anderson-sc':'Anderson'
};
const cities = {
  'simpsonville-sc':'Simpsonville', 'mauldin-sc':'Mauldin', 'lyman-sc':'Lyman', 'woodruff-sc':'Woodruff', 'gaffney-sc':'Gaffney', 'pickens-sc':'Pickens', 'seneca-sc':'Seneca', 'clemson-sc':'Clemson',
  ...featuredCities, 'duncan-sc':'Duncan', 'easley-sc':'Easley', 'fountain-inn-sc':'Fountain Inn',
  'inman-sc':'Inman', 'travelers-rest-sc':'Travelers Rest'
};
const services = {
  'story-anderson-cali':["Watch the Anderson pour","Ver el colado en Anderson"],
  'story-diamond':["See diagonal joints","Ver las juntas diagonales"],
  'story-sod':["Backyard sod installation","Césped en un patio trasero"],
  'story-welding':["See a welding project","Ver una obra de soldadura"],
  'story-walls':["View a block wall project","Ver un muro de bloques"],
  'story-backyard-slab-20261108':["See a backyard slab","Ver una losa de patio"],
  'story-extension':["See a driveway extension","Ver una ampliación de entrada"],
  'story-walkway':["View a walkway project","Ver un camino de concreto"],
  'anderson-cali':["Anderson driveway","Entrada en Anderson"],
  'grading-excavation':["Grading and excavation","Nivelación y excavación"],
  'pavers':["Paver patios","Patios de adoquines"],
  'california-style':["California Style concrete","Concreto estilo California"],
  'california-style-patios':["Diamond joint patios","Patios con juntas en diamante"],
  'concrete-steps':["Concrete steps","Escalones de concreto"],
  'retaining-walls':["Retaining walls","Muros de contención"],
  'landscaping':["Landscaping","Jardinería"],
  'services':["All services","Todos los servicios"],
  'concrete-driveways':['Concrete driveways','Entradas de concreto'],
  'driveway-extensions':['Driveway extensions','Ampliaciones de entradas'],
  'concrete-patios':['Concrete patios','Patios de concreto'],
  'concrete-slabs':['Concrete slabs','Losas de concreto'],
  'concrete-walkways':['Walkways','Banquetas'],
  'story-large-diamond-driveway':['See the diamond-joint driveway','Ver entrada con cortes en diamante'],
  'story-patio':['See a patio project','Ver un proyecto de patio'],
  'story-driveway':['Explore a driveway project','Ver una obra de entrada']
};
const areas = {
  'Greenville County':['Simpsonville','Mauldin','Fountain Inn','Travelers Rest'],
  'Spartanburg County':['Duncan','Lyman','Inman','Woodruff'],
  'Anderson County':['Anderson'], 'Pickens County':['Easley','Pickens','Clemson'],
  'Oconee County':['Seneca'], 'Cherokee County':['Gaffney'],
  'Laurens County':[], 'Union County':[], 'Abbeville County':[], 'Greenwood County':[]
};
const counties = Object.fromEntries(Object.keys(areas).map(name=>[name.toLowerCase().replaceAll(' ','-')+'-sc',name]));
const extraTowns = {"greenville-county-sc": ["Greer", "Greenville"], "spartanburg-county-sc": ["Greer", "Spartanburg"], "anderson-county-sc": ["Clemson"], "laurens-county-sc": ["Fountain Inn"]};
const config = {
  "greenville-county-sc": [
    "Concrete Contractor in Greenville County, SC",
    "Contratista de concreto en el condado de Greenville, SC",
    "Compare a parking pad and a full driveway extension for your home in Greenville County, SC. See EBC’s concrete work and request a free estimate.",
    "Can a second car fit beside the driveway?",
    "¿Cabe otro auto junto a la entrada?",
    "For a driveway extension in Taylors or Five Forks, park where you normally would and open the doors. Measure from the edge of the concrete to the nearest obstacle at both ends. Show us the walkway, mailbox and any area where water collects so we can compare a full extension with a shorter parking pad.",
    "Para ampliar una entrada en Taylors o Five Forks, estaciona el auto como de costumbre y abre las puertas. Mide desde el borde del concreto hasta el obstáculo más cercano en ambos extremos. Muéstranos el camino peatonal, el buzón y los charcos para comparar una ampliación completa con un espacio corto de estacionamiento.",
    [
        "driveway-extensions",
        "story-extension",
        "concrete-driveways"
    ]
],
  "spartanburg-county-sc": [
    "Concrete Driveways & Slabs in Spartanburg County, SC",
    "Entradas y losas de concreto en el condado de Spartanburg, SC",
    "Need more room to turn into your garage in Spartanburg County, SC? Explore concrete driveways and slabs with EBC and get a free estimate.",
    "Plan the turn into your garage",
    "Planea el giro hacia la cochera",
    "If backing out takes several turns, a wider apron near the garage may help more than widening the whole drive. For a project in Boiling Springs or nearby, send a photo looking out from the garage and mark where the rear tires leave the pavement.",
    "Si necesitas varias maniobras para salir, quizá baste con ampliar la entrada frente a la cochera. Para una obra en Boiling Springs o sus alrededores, envíanos una foto desde la cochera hacia afuera y marca dónde se salen las llantas traseras del pavimento.",
    [
        "concrete-driveways",
        "story-driveway",
        "concrete-slabs"
    ]
],
  "anderson-county-sc": [
    "Decorative Concrete Driveways in Anderson County, SC",
    "Entradas de concreto decorativo en el condado de Anderson, SC",
    "Watch EBC pour an Anderson driveway and compare straight and diamond joint layouts for your concrete driveway in Anderson County, SC.",
    "Compare two layouts on the same driveway",
    "Compara dos diseños para la misma entrada",
    "Watch the Anderson driveway pour below. To compare a straight grid with a diamond pattern, send a photo facing the garage and the widths at the street and garage. Point out any section that will stay so we can plan how the new lines meet the existing concrete.",
    "Mira el colado de una entrada en Anderson. Para comparar una cuadrícula recta con un diseño en diamante, envía una foto hacia la cochera y el ancho de la entrada en la calle y en la cochera. Indica qué parte se conserva para planear cómo unir ambos diseños.",
    [
        "story-anderson-cali",
        "california-style",
        "concrete-driveways"
    ]
],
  "pickens-county-sc": [
    "Concrete Patios & Steps in Pickens County, SC",
    "Patios y escalones de concreto en el condado de Pickens, SC",
    "Plan a concrete patio on sloping ground in Pickens County, SC. Explore patio and step options and request a free estimate from EBC.",
    "Where will you step off the patio?",
    "¿Por dónde bajarás del patio?",
    "Mark the patio corners and the route to the yard. Take a side photo that shows the back door, the ground at the far edge and any existing steps. If one corner drops away, that view helps us compare a smaller level patio with a larger layout that includes steps.",
    "Marca las esquinas del patio y la salida al jardín. Toma una foto lateral que muestre la puerta trasera, el terreno al fondo y los escalones existentes. Si hay un desnivel en una esquina, podremos comparar un patio pequeño a un solo nivel con uno más amplio con escalones.",
    [
        "concrete-patios",
        "story-patio",
        "concrete-steps"
    ]
],
  "oconee-county-sc": [
    "Concrete Walkways & Steps in Oconee County, SC",
    "Caminos y escalones de concreto en el condado de Oconee, SC",
    "Connect your parking area to the porch in Oconee County, SC. See a concrete walkway project and plan steps and landings with EBC.",
    "Connect the parking area to the porch",
    "Conecta el estacionamiento con el porche",
    "Trace the route you use when carrying groceries. Include any gate, downspout or sharp bend in your photos. Measure the narrowest opening and show where the path meets the porch so we can discuss the walkway width and the space for a landing.",
    "Marca el recorrido que haces al llevar las compras. Incluye en las fotos los portones, las bajantes y las curvas cerradas. Mide el paso más angosto y muestra la llegada al porche para definir el ancho del camino y el espacio para un descanso.",
    [
        "concrete-walkways",
        "story-walkway",
        "concrete-steps"
    ]
],
  "cherokee-county-sc": [
    "Concrete Slabs & Site Preparation in Cherokee County, SC",
    "Losas de concreto y preparación del terreno en el condado de Cherokee, SC",
    "Planning a concrete slab for a storage building in Cherokee County, SC? See what to measure for a free site preparation and slab estimate.",
    "Before you order a storage building",
    "Antes de pedir una bodega",
    "Check whether the quoted dimensions describe the roof or the base. Send the floor plan, the door location and a picture of the delivery route. For a slab estimate, we will also need any foundation requirements supplied by the building manufacturer.",
    "Confirma si las medidas cotizadas corresponden al techo o a la base. Envíanos el plano, la ubicación de la puerta y una foto del acceso para la entrega. Para estimar la losa también necesitamos las especificaciones de cimentación que indique el fabricante.",
    [
        "concrete-slabs",
        "story-backyard-slab-20261108",
        "grading-excavation"
    ]
],
  "laurens-county-sc": [
    "Concrete Driveway Extensions in Laurens County, SC",
    "Ampliaciones de entradas de concreto en el condado de Laurens, SC",
    "Make room for parking beside your gate in Laurens County, SC. See an EBC driveway extension and request a free concrete estimate.",
    "Keep a clear path to the side gate",
    "Deja libre el paso al portón lateral",
    "Mark the proposed parking space and swing the gate all the way open. Photograph the space from both sides of the gate. Include the distance from the driveway to the fence and tell us whether a trailer also needs to pass through.",
    "Marca el nuevo estacionamiento y abre el portón por completo. Toma fotos desde ambos lados del portón. Incluye la distancia de la entrada a la cerca y dinos si también debe pasar un remolque.",
    [
        "driveway-extensions",
        "story-extension",
        "concrete-walkways"
    ]
],
  "union-county-sc": [
    "Concrete Slabs & Parking Pads in Union County, SC",
    "Losas y estacionamientos de concreto en el condado de Union, SC",
    "Plan a concrete parking pad for a trailer or RV in Union County, SC. Learn which dimensions to send EBC for a free estimate.",
    "Separate the parking pad from the approach",
    "Distingue el estacionamiento del acceso",
    "For an RV or trailer pad, give us the parked length including the hitch and tell us what will use the slab. Measure the approach separately. A photo of the turn from the driveway helps us identify where extra maneuvering space may be needed.",
    "Para una casa rodante o un remolque, indica el largo total con el enganche y qué vehículos usarán la losa. Mide el acceso por separado. Una foto del giro desde la entrada ayuda a identificar dónde podría faltar espacio para maniobrar.",
    [
        "concrete-slabs",
        "story-driveway",
        "driveway-extensions"
    ]
],
  "abbeville-county-sc": [
    "Concrete Driveways & Grading in Abbeville County, SC",
    "Entradas de concreto y nivelación en el condado de Abbeville, SC",
    "Paving a long gravel driveway in Abbeville County, SC? Divide the work into phases and request a concrete and grading estimate from EBC.",
    "Price a long driveway in sections",
    "Cotiza una entrada larga por tramos",
    "Split a gravel drive into the entrance, straight runs, bends and parking area. Note each length and width separately. Mark which sections you want paved first and share a photo of any rut that returns after rain so we can discuss preparation for each phase.",
    "Divide la entrada de grava en acceso, rectas, curvas y estacionamiento. Anota el largo y ancho de cada tramo. Marca qué partes quieres pavimentar primero y envía fotos de los surcos que reaparecen con la lluvia para revisar la preparación de cada etapa.",
    [
        "concrete-driveways",
        "story-driveway",
        "grading-excavation"
    ]
],
  "greenwood-county-sc": [
    "Concrete & Paver Patios in Greenwood County, SC",
    "Patios de concreto y adoquines en el condado de Greenwood, SC",
    "Compare concrete and pavers for a patio extension in Greenwood County, SC. See EBC patio work and request a free estimate.",
    "Extend a patio without losing the garden path",
    "Amplía el patio sin perder el paso al jardín",
    "Set out your table and pull the chairs back. Mark a walking route around them to the garden. Send the dimensions of the old patio and the added space separately, plus a close photo of the edge where the two surfaces will meet.",
    "Coloca la mesa y retira las sillas como si fueras a sentarte. Marca un paso alrededor hacia el jardín. Envía por separado las medidas del patio actual y de la ampliación, junto con una foto del borde donde se unirán las dos superficies.",
    [
        "concrete-patios",
        "story-patio",
        "pavers"
    ]
],
  'simpsonville-sc': [
    'Concrete Walkways in Simpsonville, SC','Banquetas de concreto en Simpsonville, SC',
    'Plan a front walk or side path in Simpsonville, SC. View an EBC walkway and request a free estimate for a straight or curved concrete route.',
    'A front walk that follows the way you arrive','Un camino que siga tu recorrido diario',
    'Where do passengers step out of the car? Start the walkway there and follow the route to the porch. Mark the outside edge of each turn and where the gate swings. A photo from the driveway helps us compare a direct path with a curve around the planting bed.',
    '¿Dónde bajan los pasajeros del auto? Marca desde ahí el camino hasta el porche, el exterior de cada curva y el espacio que ocupa el portón al abrirse. Una foto desde la entrada nos ayuda a comparar un trazo recto con una curva alrededor de la jardinera.',
    ['concrete-walkways','story-walkway','concrete-steps']
  ],
  'mauldin-sc': [
    'Concrete Patio Extensions in Mauldin, SC','Ampliación de patios en Mauldin, SC',
    'Expand an existing concrete patio in Mauldin, SC. Compare a dining area with a wider exit to the yard and send EBC your dimensions for a free estimate.',
    'Make room around the table','Deja espacio alrededor de la mesa',
    'Set the table where you want it and pull the chairs out. Mark the path from the kitchen door to the yard while the chairs are in use. If that path runs off the slab, measure the extra strip separately from the existing patio so we can price the addition.',
    'Coloca la mesa donde la quieres y separa las sillas como si estuvieran ocupadas. Marca el paso de la cocina al jardín. Si el paso queda fuera de la losa, mide esa franja aparte del patio existente para que podamos cotizar la ampliación.',
    ['concrete-patios','story-patio','california-style-patios']
  ],
  'lyman-sc': [
    'Concrete Parking Pads in Lyman, SC','Estacionamientos de concreto en Lyman, SC',
    'Plan a concrete parking pad or wider driveway in Lyman, SC. EBC reviews vehicle access, the existing driveway edge and the space alongside your home.',
    'Side parking or a wider driveway?','¿Estacionamiento lateral o entrada más ancha?',
    'If a second car blocks the garage, mark a side space with the first car still parked. Check the turn into that space and the narrowest point beside the house. Share both widths and tell us what you plan to park there, especially if it is a truck or trailer.',
    'Si el segundo auto bloquea el garaje, marca un espacio lateral con el primero todavía estacionado. Revisa el giro y el punto más angosto junto a la casa. Comparte ambos anchos e indica si ahí estacionarás un auto, una camioneta o un remolque.',
    ['driveway-extensions','story-extension','concrete-slabs']
  ],
  'woodruff-sc': [
    'Concrete Driveways in Woodruff, SC','Entradas de concreto en Woodruff, SC',
    'Considering a gravel-to-concrete driveway in Woodruff, SC? EBC reviews the base, entrance width and drainage before estimating the work.',
    'Measuring a driveway that changes width','Cómo medir una entrada de ancho variable',
    'For a long gravel drive, separate the straight run, the flare at the road and the parking area at the house. Give us the length and end widths of each section. Photos of ruts or washouts help us choose where to inspect the existing gravel before we estimate base preparation.',
    'Divide la entrada de grava en el tramo recto, la parte que se abre hacia la calle y el estacionamiento junto a la casa. Anota el largo y el ancho de ambos extremos de cada sección. Las fotos de surcos o deslaves nos ayudan a decidir dónde revisar la base antes de cotizar.',
    ['concrete-driveways','grading-excavation','story-driveway']
  ],
  'gaffney-sc': [
    'Concrete Slabs in Gaffney, SC','Losas de concreto en Gaffney, SC',
    'Request an EBC estimate for a shed or equipment slab in Gaffney, SC. Share the footprint, intended use and delivery access for a site review.',
    'Match the slab to the equipment','Una losa adecuada para tu equipo',
    'For a prefabricated shed, send the base drawing from the supplier. Roof dimensions can include overhangs, so they may differ from the footprint. For equipment storage, include the equipment weight, the door location and whether you want a separate concrete apron outside.',
    'Si la bodega es prefabricada, envía el plano de la base del proveedor. Las medidas del techo pueden incluir aleros y diferir de las de la base. Para guardar equipo, incluye su peso, la posición de la puerta y si deseas una plataforma exterior de concreto.',
    ['concrete-slabs','story-backyard-slab-20261108','grading-excavation']
  ],
  'pickens-sc': [
    'Concrete Patios & Grading in Pickens, SC','Patios y nivelación en Pickens, SC',
    'Plan a concrete patio on a sloping lot in Pickens, SC. EBC reviews elevation changes, drainage and equipment access before quoting the work.',
    'Show both sides of a sloped patio site','Muestra ambos lados del terreno inclinado',
    'Mark the four corners of the proposed patio. Take one photo looking uphill toward the house and another from the door looking out. Include downspouts and the lowest corner. These views help us plan what to measure on site and discuss grading or a retaining wall if needed.',
    'Marca las cuatro esquinas del patio. Toma una foto cuesta arriba hacia la casa y otra desde la puerta hacia afuera. Incluye las bajantes y la esquina más baja. Así podemos planear las mediciones y evaluar si hace falta nivelar o construir un muro de contención.',
    ['concrete-patios','grading-excavation','retaining-walls','story-walls']
  ],
  'seneca-sc': [
    'Concrete Steps & Walkways in Seneca, SC','Escalones y banquetas en Seneca, SC',
    'Connect a porch, driveway and side yard in Seneca, SC. View EBC concrete walkway work and ask for an estimate for steps, landings or a new path.',
    'Where should the landing end?','¿Hasta dónde debe llegar el descanso?',
    'Open the exterior door and photograph the space it sweeps across. Show the top and bottom of the existing steps in a side view. If the walkway turns immediately after the last step, include the corner so we can review the landing and the path together.',
    'Abre la puerta exterior y fotografía el espacio que ocupa al girar. Desde un costado, muestra el primer y el último escalón. Si el camino cambia de dirección al bajar, incluye la esquina para que podamos revisar el descanso y la banqueta juntos.',
    ['concrete-steps','concrete-walkways','story-walkway']
  ],
  'clemson-sc': [
    'Concrete & Paver Patios in Clemson, SC','Patios de concreto y adoquines en Clemson, SC',
    'Compare poured concrete and paver patios in Clemson, SC. Review surface options, transitions to existing paths and access with EBC Construction.',
    'Compare two finishes on the same layout','Compara dos acabados con el mismo diseño',
    'Outline one patio footprint and mark the edge that meets the existing walk. For a poured surface, consider how the joint pattern will meet that edge. For pavers, choose a border and a laying pattern. Send the same measurements for both options so the estimates cover the same area.',
    'Traza un solo patio y marca la unión con la banqueta. Para concreto, piensa cómo llegarán las juntas a ese borde. Para adoquines, elige el remate y el patrón de colocación. Envíanos las mismas medidas para comparar los dos presupuestos sobre la misma superficie.',
    ['concrete-patios','pavers','story-patio']
  ],
  'duncan-sc': [
    'Concrete Driveway Extensions in Duncan, SC','Ampliaciones de entradas en Duncan, SC',
    'Need parking beside an existing driveway in Duncan, SC? See how EBC plans a concrete extension around gates, garage access and drainage.',
    'Where will the car doors open?', '¿Dónde se abrirán las puertas del auto?',
    'Park in your usual spot and open the doors. Note where they reach relative to the edge of the concrete. A photo showing that edge, the garage corner and any nearby fence helps us compare a wider entrance with a separate parking pad.',
    'Estaciona el auto donde acostumbras y abre las puertas. Observa hasta dónde llegan respecto al borde del concreto. Una foto del borde, la esquina del garaje y la cerca nos ayuda a comparar una ampliación con una plataforma lateral.',
    ['driveway-extensions','concrete-slabs','story-driveway']
  ],
  'easley-sc': [
    'Concrete Patios & Walkways in Easley, SC','Patios y banquetas de concreto en Easley, SC',
    'Plan a backyard concrete patio or walkway in Easley, SC. Compare layout options and show EBC the grade between your back door and yard.',
    'Plan the route from the door to the yard','Planea el paso de la puerta al jardín',
    'Use a garden hose to outline a curved walkway or the edge of your patio. Walk the route with a chair or a wheelbarrow to check the turns. A side photo showing the door sill and the lawn helps us see where to check the elevation on site.',
    'Usa una manguera para marcar la curva de una banqueta o el borde del patio. Recorre el paso con una silla o una carretilla para comprobar los giros. Una foto lateral del umbral y el césped nos ayuda a identificar dónde medir los niveles en la visita.',
    ['concrete-patios','concrete-walkways','story-patio']
  ],
  'fountain-inn-sc': [
    'Concrete Slabs & Patios in Fountain Inn, SC','Losas y patios en Fountain Inn, SC',
    'Request an estimate for a concrete slab or patio in Fountain Inn, SC. Share your project address, planned use and layout with EBC.',
    'Patio today or a building pad?', '¿Patio o base para una construcción?',
    'For outdoor seating, mark the table and chairs with room to walk around them. For a shed or workshop, send the building plans and base requirements before we quote the slab. Include the street address so we can identify the site in Greenville or Laurens County.',
    'Para un patio, marca la mesa y las sillas con espacio para circular. Si planeas una bodega o taller, comparte los planos y requisitos de la base antes de cotizar la losa. Incluye la dirección para ubicar el terreno en el condado de Greenville o Laurens.',
    ['concrete-slabs','concrete-patios','story-patio']
  ],
  'inman-sc': [
    'Concrete Driveway Replacement in Inman, SC','Reemplazo de entradas de concreto en Inman, SC',
    'Discuss concrete driveway removal, replacement and access in Inman, SC. EBC reviews the existing surface and the work needed before a new pour.',
    'What needs to come out?', '¿Qué hay que retirar?',
    'Photograph the whole driveway first, then show any sunken sections, broken edges and spots where water stands. Mark the sections you hope to keep. During the visit we can compare the removal area, equipment access and tie-ins to the garage and walkway.',
    'Fotografía la entrada completa y luego las zonas hundidas, los bordes rotos y los charcos. Marca qué partes quieres conservar. En la visita revisamos el área de demolición, el acceso de maquinaria y las uniones con el garaje y la banqueta.',
    ['concrete-driveways','grading-excavation','concrete-walkways']
  ],
  'travelers-rest-sc': [
    'Concrete Walkways & Steps in Travelers Rest, SC','Banquetas y escalones en Travelers Rest, SC',
    'Connect a driveway, porch and yard with a concrete walkway in Travelers Rest, SC. Explore EBC projects and request a free site estimate.',
    'Connect the driveway to the porch','Conecta la entrada con el porche',
    'Show both ends of the path in one photo if possible. A second view from the side helps us see changes in height. Tell us whether the route needs to accommodate a stroller, garden cart or other equipment so we can discuss width, turns and steps.',
    'Procura mostrar ambos extremos del camino en una foto. Una vista lateral ayuda a apreciar los desniveles. Indica si necesitas pasar con carriola, carrito de jardín u otro equipo para revisar el ancho, los giros y los escalones.',
    ['concrete-walkways','concrete-steps','story-walkway']
  ],


  'anderson-sc': [
    "Concrete Contractor in Anderson, SC",
    "Contratista de concreto en Anderson, SC",
    "See EBC place concrete on a California Style driveway in Anderson, SC. Plan your driveway, patio or walkway and request a free estimate.",
    "How would a diamond pattern fit your driveway?",
    "¿Cómo quedaría el diseño en diamante en tu entrada?",
    "On our Anderson project, you can see the crew placing and leveling the concrete. To plan the pattern for your driveway, send a photo from the street and the widths at the curb and garage. Mark any section you want to keep.",
    "En la obra de Anderson puedes ver cómo colocamos y nivelamos el concreto. Para planear el diseño de tu entrada, envía una foto desde la calle y el ancho en la banqueta y en el garaje. Marca la parte que quieres conservar.",
    ["story-anderson-cali","california-style","driveway-extensions","concrete-patios"]
  ],
  'concrete-patios': [
    "Concrete Patios in Upstate SC",
    "Patios de concreto en el Upstate de SC",
    "Plan a new concrete patio or extend an existing one in Upstate South Carolina. See EBC patio projects, compare finishes and request a free estimate.",
    "How much room do you need for a table?",
    "¿Cuánto espacio necesitas para la mesa?",
    "Set out your table and pull the chairs back as if someone were getting up. Mark the outer edges and leave a path from the door to the yard. Send those measurements along with a photo of the steps or existing slab.",
    "Coloca la mesa y recorre las sillas hacia atrás como si alguien se levantara. Marca el contorno y deja paso de la puerta al jardín. Envíanos esas medidas y una foto de los escalones o del patio actual.",
    ["story-patio","california-style-patios","pavers"]
  ],
  'concrete-slabs': [
    "Concrete Slabs in Upstate SC",
    "Losas de concreto en el Upstate de SC",
    "Request an estimate for a concrete slab in Upstate SC. Share the intended use, site access and dimensions, and see a backyard slab project by EBC.",
    "What will sit on the slab?",
    "¿Qué vas a colocar sobre la losa?",
    "For a shed or garage, include the building supplier’s foundation drawing if you have it. For an outdoor pad, send the footprint of the equipment and a photo showing how we can reach the site.",
    "Para un cobertizo o garaje, incluye el plano de cimentación del proveedor si lo tienes. Para una base exterior, envía las medidas del equipo y una foto del acceso al terreno.",
    ["story-backyard-slab-20261108","grading-excavation"]
  ],
  'concrete-walkways': [
    "Concrete Walkways & Sidewalks in Upstate SC",
    "Banquetas y caminos de concreto en el Upstate de SC",
    "Connect your driveway, porch or backyard with a concrete walkway. Explore EBC projects in Upstate SC and request an estimate for your route.",
    "Where should the walkway start and end?",
    "¿Dónde debe empezar y terminar el camino?",
    "Photograph the route from both ends. Include any gate, downspout or step along the way. For a curved path, lay a garden hose along the edge to show the shape you have in mind.",
    "Toma una foto desde cada extremo. Incluye los portones, bajantes y escalones que haya en el recorrido. Si buscas una curva, usa una manguera para marcar el borde y mostrarnos la forma que imaginas.",
    ["story-walkway","concrete-steps","concrete-patios"]
  ],
  'concrete-steps': [
    "Concrete Steps & Landings in Upstate SC",
    "Escalones y descansos de concreto en el Upstate de SC",
    "Explore concrete steps and landings for porches and walkways in Upstate SC. Show EBC the approach and doorway to request a free estimate.",
    "Show the doorway and approach together",
    "Muéstranos la puerta y el acceso",
    "A side view helps us see the change in height from the walkway to the door. Add a front view with the full opening and any railings, plus the width you want for the landing.",
    "Una foto lateral permite ver el desnivel entre el camino y la puerta. Agrega una foto de frente donde se vean la entrada completa y los barandales, junto con el ancho que deseas para el descanso.",
    ["concrete-walkways","story-walkway"]
  ],
  'driveway-extensions': [
    "Driveway Extensions in Upstate SC",
    "Ampliaciones de entradas en el Upstate de SC",
    "Widen a concrete driveway or add parking in Upstate South Carolina. See an EBC driveway extension and get a free estimate for your property.",
    "How much wider should the driveway be?",
    "¿Cuánto necesitas ampliar la entrada?",
    "Park the vehicles the way you normally use them and check the space needed to open the doors. Measure the extra width separately from the length of the existing edge. Tell us if you need more turning room as well.",
    "Estaciona los vehículos como los usas a diario y revisa el espacio para abrir las puertas. Mide por separado el ancho adicional y el largo del borde actual. Dinos si también necesitas espacio para dar la vuelta.",
    ["story-extension","concrete-driveways","grading-excavation"]
  ],
  'grading-excavation': [
    "Grading & Excavation in Upstate SC",
    "Nivelación y excavación en el Upstate de SC",
    "Plan grading, excavation and site preparation for a driveway, patio or slab in Upstate SC. Show EBC the site access and drainage to request a quote.",
    "Where does water collect after rain?",
    "¿Dónde se acumula el agua cuando llueve?",
    "A wide photo of the yard after a normal rain can show low spots that are hard to see when the soil is dry. Include the planned work area, the nearest downspouts and the narrowest access point.",
    "Una foto amplia del patio después de una lluvia normal ayuda a identificar zonas bajas que se pierden de vista cuando el suelo está seco. Incluye el área de trabajo, las bajantes cercanas y el paso más angosto.",
    ["concrete-driveways","concrete-slabs","retaining-walls"]
  ],
  'california-style': [
    "California Style Diamond Concrete in Upstate SC",
    "Concreto en diamante estilo California en el Upstate de SC",
    "See California Style diamond joints on EBC driveways and patios in Upstate SC. Compare finished projects and request an estimate for your layout.",
    "Where do you want the pattern centered?",
    "¿Dónde quieres centrar el diseño?",
    "For a driveway, look at the pattern from the street and the garage. For a patio, start with the view from the back door. Let us know which view matters most so we can discuss where the diagonal lines meet the edges.",
    "En una entrada, imagina el diseño desde la calle y desde el garaje. Para un patio, empieza por la vista desde la puerta trasera. Dinos qué vista prefieres para revisar cómo se encuentran las líneas diagonales con los bordes.",
    ["story-diamond","anderson-cali","california-style-patios"]
  ],
  'california-style-patios': [
    "Diamond Joint Concrete Patios in Upstate SC",
    "Patios de concreto con juntas en diamante en el Upstate de SC",
    "See a California Style concrete patio with hand-tooled diamond joints in Upstate SC. Explore EBC photos and request a free patio estimate.",
    "Planning a patio between two sets of steps",
    "Un patio entre dos escaleras",
    "On the patio shown here, the steps frame the diamond pattern. If your patio has more than one entrance, include both in a single photo and mark the edge where you want the concrete to end.",
    "En este patio, las escaleras enmarcan los diamantes. Si el tuyo tiene dos accesos, incluye ambos en una sola foto y marca dónde quieres que termine el concreto.",
    ["story-patio","california-style","concrete-steps"]
  ],
  'pavers': [
    "Paver Patios & Walkways in Upstate SC",
    "Patios y caminos de adoquines en el Upstate de SC",
    "Compare paver patios and walkways for your Upstate SC home. Tell EBC about the pattern, borders and existing surfaces for a free estimate.",
    "Matching existing pavers",
    "Cómo combinar los adoquines",
    "If you want to extend a paved area, send a close-up of one paver with a tape measure beside it. A wider photo shows the pattern and border. We can discuss a contrasting edge if a matching piece is hard to find.",
    "Para ampliar un área de adoquines, envía una foto de una pieza junto a una cinta métrica y otra del diseño completo con el borde. Si es difícil encontrar una pieza igual, podemos revisar un borde en otro color.",
    ["concrete-patios","landscaping"]
  ],
  'retaining-walls': [
    "Retaining Walls in Upstate SC",
    "Muros de contención en el Upstate de SC",
    "Explore block retaining walls and landscape borders in Upstate SC. See EBC projects and request a site review for changes in elevation.",
    "What is above the wall?",
    "¿Qué hay arriba del muro?",
    "Include the slope and anything nearby, such as a driveway, fence or pool. A view from each end and the approximate length help us understand the site before we visit.",
    "Incluye la pendiente y lo que haya cerca, como una entrada de autos, una cerca o una alberca. Una foto desde cada extremo y el largo aproximado nos ayudan a entender el terreno antes de la visita.",
    ["story-walls","grading-excavation","landscaping"]
  ],
  'welding': [
    "Welding Services in Greer & Upstate SC",
    "Servicios de soldadura en Greer y el Upstate de SC",
    "Request a welding estimate in Greer or Upstate SC. Send EBC the material, dimensions and site photos, or see an example of our welding work.",
    "Photograph the whole assembly",
    "Fotografía la pieza completa",
    "Include one close-up of the joint and a second photo from farther back. Tell us the material if you know it and whether the piece can be moved or must be worked on in place.",
    "Incluye un acercamiento de la unión y otra foto desde más lejos. Dinos de qué material es la pieza si lo sabes y si se puede trasladar o hay que trabajar en el lugar.",
    ["story-welding","services"]
  ],
  'landscaping': [
    "Landscaping & Sod in Upstate SC",
    "Jardinería e instalación de césped en el Upstate de SC",
    "Plan sod installation and landscaping around your patio or driveway in Upstate SC. View an EBC backyard project and request a free estimate.",
    "Measuring a yard with a patio",
    "Cómo medir un jardín con patio",
    "Sketch the lawn in simple sections and mark areas that will stay, such as a patio, beds or paths. Note where the yard gets shade and where water collects.",
    "Dibuja el césped por secciones y marca lo que vas a conservar, como el patio, las jardineras o los caminos. Indica las zonas con sombra y dónde se acumula el agua.",
    ["story-sod","pavers","grading-excavation"]
  ],
  index: [
    'Concrete Contractor in Greer & Upstate SC', 'Contratista de concreto en Greer y el Upstate de SC',
    'EBC builds concrete driveways, patios and slabs in Greer, Greenville, Spartanburg and Anderson, SC. See our work and request a free estimate.',
    'Concrete work near you','Obras de concreto cerca de ti',
    'Start with your city to plan a driveway, patio or slab. Compare finishes in our project photos and videos.',
    'Elige tu ciudad para planear una entrada, patio o losa. Compara acabados en las fotos y los videos de nuestras obras.',
    ['story-large-diamond-driveway','story-patio','anderson-cali']
  ],
  'greer-sc': [
    'Concrete Driveway Paving in Greer, SC','Entradas de concreto en Greer, SC',
    'Paving a gravel driveway or adding parking in Greer, SC? See a finished concrete driveway with diamond joints and request a free estimate from EBC.',
    'From gravel to a concrete driveway in Greer','De grava a concreto en tu entrada en Greer',
    'Measure the length from the street to the garage and the width at both ends. If you have gravel, show us any ruts or spots where water collects after rain. We can check the base on site and discuss surface texture and diamond joints.',
    'Mide el largo desde la calle hasta la cochera y el ancho en ambos extremos. Si tienes grava, muéstranos los surcos o las zonas donde se acumula agua al llover. Durante la visita podemos revisar la base y hablar del acabado escobillado y los cortes en diamante.',
    ['story-large-diamond-driveway','concrete-driveways','driveway-extensions','concrete-patios']
  ],
  'greenville-sc': [
    'Concrete Driveways & Patios in Greenville, SC','Entradas y patios de concreto en Greenville, SC',
    'Need more parking or a larger patio in Greenville, SC? See concrete driveway and patio projects, compare extension options and get a free estimate from EBC.',
    'How much wider should your Greenville driveway be?','¿Cuánto necesitas ampliar tu entrada en Greenville?',
    'Park where you want the extra space and open the doors. Mark the new edge, then measure from the existing concrete to that line. Send a photo that shows the garage, the street and any downspouts. For a patio extension, include the back door and steps so we can see the change in height.',
    'Estaciona el auto donde quieres ganar espacio y abre las puertas. Marca el nuevo borde y mide desde el concreto actual hasta esa línea. Envía una foto donde se vean la cochera, la calle y las bajantes. Para ampliar un patio, incluye la puerta trasera y los escalones para que podamos ver el desnivel.',
    ['story-extension','concrete-driveways','driveway-extensions','concrete-patios','story-patio','concrete-walkways']
  ],
  'spartanburg-sc': [
    'Concrete Contractor in Spartanburg, SC','Contratista de concreto en Spartanburg, SC',
    'Get a free estimate for concrete driveways, parking extensions and slabs in Spartanburg, SC. Review access, turning room and drainage with EBC.',
    'Making room to park in Spartanburg','Más espacio para estacionar en Spartanburg',
    'For a second parking space, measure the width beside the driveway. For a turnaround, show the path from the garage to the street. Include gates, trees and any places where rainwater collects so we can compare layouts.',
    'Para otro espacio de estacionamiento, mide el ancho libre junto a la entrada. Para un área de giro, muestra el trayecto del garaje a la calle. Incluye portones, árboles y zonas donde se acumula agua para comparar opciones.',
    ['driveway-extensions','concrete-driveways','concrete-slabs','story-driveway']
  ],
  'concrete-driveways': [
    'Concrete Driveways & Extensions in Upstate SC','Entradas de concreto y ampliaciones en el Upstate de SC',
    'Explore driveway replacement and widening in Greer, Greenville, Spartanburg and Anderson, SC. See EBC projects and request a free estimate.',
    'Widen or replace your driveway?','¿Ampliar o reemplazar tu entrada?',
    'If you only need extra parking, show us the edge where the new section would meet the existing drive. If the old surface is settling or breaking apart, include photos of the damage so we can evaluate removal and base preparation during a site visit.',
    'Si necesitas más espacio, muéstranos el borde donde se uniría la ampliación. Si hay hundimientos o partes rotas, incluye fotos del daño para evaluar la demolición y la preparación de la base durante la visita.',
    ['driveway-extensions','story-driveway']
  ],
  concrete: [
    'Residential Concrete Contractor in Upstate SC','Concreto residencial en el Upstate de SC',
    'Explore residential concrete projects by EBC in Upstate South Carolina. Plan a driveway, patio, walkway or slab and request a free estimate.',
    'What will the concrete support?','¿Qué uso tendrá el concreto?',
    'Tell us whether you plan to park vehicles, set up outdoor seating or build a workshop. For a structure, include any available plans with your estimate request.',
    'Cuéntanos si vas a estacionar vehículos, colocar muebles de patio o construir un taller. Para una estructura, adjunta los planos disponibles al solicitar el estimado.',
    ['concrete-driveways','concrete-patios','concrete-slabs','concrete-walkways']
  ],
  'service-areas': [
    'Concrete Service Areas in Upstate South Carolina','Zonas de servicio de concreto en el Upstate de Carolina del Sur',
    'Find EBC concrete services in Greer, Greenville, Spartanburg, Anderson and nearby Upstate SC communities. Check your project location and request an estimate.',
    'Upstate South Carolina','Upstate de Carolina del Sur',
    'Choose a city or county below. For nearby communities such as Taylors, Five Forks or Boiling Springs, include the ZIP code when requesting an estimate so we can confirm coverage.',
    'Elige una ciudad o condado. En comunidades cercanas como Taylors, Five Forks o Boiling Springs, incluye el código postal al solicitar un estimado para confirmar la cobertura.',[]
  ]
};
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const link = (slug,text) => '<a href="./'+slug+'.html">'+escape(text)+'</a>';
const route = place => place.toLowerCase().replaceAll(' ','-')+'-sc';
const pair = (en,es) => '<span lang="en">'+escape(en)+'</span><span lang="es">'+escape(es)+'</span>';
const projectType = {
  concrete:'concrete', 'concrete-driveways':'driveway', 'driveway-extensions':'driveway',
  'concrete-patios':'patio', 'california-style-patios':'patio', 'concrete-slabs':'slab',
  'concrete-walkways':'walkway', 'concrete-steps':'walkway', 'grading-excavation':'grading',
  'california-style':'concrete', pavers:'pavers', 'retaining-walls':'other',
  landscaping:'landscaping', welding:'welding'
};
function estimateLink(slug) {
  if (counties[slug]) return '<a class="ebc-quote" href="./contact.html?location='+encodeURIComponent(counties[slug]+', SC')+'#estimate-form">'+pair('Request a free estimate','Pide un estimado gratis')+'</a>';
  // Keep the general city estimate in the hero. The lower guide is about driveway work.
  if (slug==='greer-sc' || slug==='greenville-sc') {
    return '<a class="ebc-quote" href="./contact.html?area='+slug+'&amp;service=driveway&amp;interest=concrete-driveways#estimate-form">'+pair('Get a free driveway estimate','Pide un estimado gratis para tu entrada')+'</a>';
  }
  if (!cities[slug] && !projectType[slug]) return '';
  const query=cities[slug] ? 'area='+slug : 'service='+projectType[slug]+'&amp;interest='+slug;
  return '<a class="ebc-quote" href="./contact.html?'+query+'#estimate-form">'+pair('Request a free estimate','Pide un estimado gratis')+'</a>';
}
function localData(slug, html, en, description) {
  const origin='https://ebcconstructionllc.com/';
  const business=origin+'#business';
  if (slug==='index') {
    return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,(_,start,raw,end)=>{
      const org=JSON.parse(raw);
      if (org['@id']!==business) return _;
      org.areaServed=[...new Set([...org.areaServed,'Anderson, SC'])];
      org.sameAs=[...new Set([...org.sameAs,'https://maps.google.com/maps?cid=7795189015929654933'])];
      for (const point of org.contactPoint||[]) point.availableLanguage=['English','Spanish'];
      return start+'\n'+JSON.stringify(org,null,2)+'\n'+end;
    });
  }
  if (!counties[slug] && !cities[slug] && !projectType[slug]) return html;
  const url=origin+slug+'.html';
  const data={
    '@context':'https://schema.org','@type':'Service','@id':url+'#service',url,
    name:en, description,provider:{'@type':'HomeAndConstructionBusiness','@id':business,name:'EBC Construction LLC',url:origin},
    areaServed:counties[slug]?{'@type':'AdministrativeArea',name:counties[slug]+', SC'}:cities[slug]?{'@type':'City',name:cities[slug]+', SC'}:Object.values(featuredCities).map(city=>({'@type':'City',name:city+', SC'}))
  };
  return html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script></head>');
}
const style = `<style>
.ebc-local{background:#181818;color:#faf8f1;padding:clamp(32px,5vw,74px) 6vw;font:400 1rem/1.65 system-ui,sans-serif}
.ebc-local>div{max-width:1120px;margin:auto}.ebc-local h2{color:inherit;font:600 clamp(1.5rem,3vw,2.4rem)/1.18 system-ui,sans-serif;margin:0 0 1rem}
.ebc-local p{max-width:44rem;margin:0 0 1rem;color:inherit}.ebc-local nav,.ebc-local li{display:flex;flex-wrap:wrap;gap:4px 22px}
.ebc-local a{color:#f0ce85;display:inline-flex;align-items:center;min-height:44px;text-decoration:underline;text-underline-offset:4px}
.ebc-local .ebc-quote{font-weight:700}.ebc-local a:hover,.ebc-local a:focus-visible{color:white}.ebc-local ul{padding:0;margin:1rem 0 0}
.ebc-local li{border-top:1px solid #ffffff30;padding:.4rem 0}.ebc-local li a:first-child{font-weight:700}
html[lang=en] .ebc-local [lang=es],html[lang=es] .ebc-local [lang=en]{display:none}
</style>`;
// The existing navigation rebuilds main and resets document.title on language changes.
// Keep the guide outside main and restore the localized title after deferred scripts.
export function enhanceLocalPage(slug, html) {
  if (!Object.hasOwn(config,slug)) return html;
  const [en,es,description,h,hs,copy,copyEs,links]=config[slug];
  const title=escape(en)+' | EBC Construction LLC';
  const nearby=counties[slug] ? [...(extraTowns[slug]||[]),...areas[counties[slug]]].map(name=>link(route(name),name+', SC')).join('') : cities[slug] ? '' : Object.entries(featuredCities).map(([key,name])=>link(key,name+', SC')).join('');
  const directory=slug==='service-areas' ? '<ul>'+Object.entries(areas).map(([county,towns])=>
    '<li>'+[county,...towns].map(place=>link(route(place),place)).join('')+'</li>').join('')+'</ul>' : '';
  const guide='<section class="ebc-local" aria-labelledby="local-heading"><div><h2 id="local-heading">'+pair(h,hs)+'</h2><p>'+pair(copy,copyEs)+'</p><nav aria-labelledby="local-heading">'+(counties[slug]?'':nearby)+
    estimateLink(slug)+(counties[slug]?nearby:'')+links.map(key=>'<a href="./'+key+'.html">'+pair(...services[key])+'</a>').join('')+
    (slug==='service-areas'?'':'<a href="./service-areas.html">'+pair('All service areas','Todas las zonas')+'</a>')+'</nav>'+directory+'</div></section>';
  const script=`<script type="module">
const root=document.documentElement;
const setLocalTitle=()=>{document.title=root.lang==='es'?${JSON.stringify(es+' | EBC Construction LLC')}:document.querySelector('meta[property="og:title"]').content};
new MutationObserver(setLocalTitle).observe(root,{attributes:true,attributeFilter:['lang']});
setLocalTitle();
</script>`;
  return localData(slug,html,en,description).replace(/<title>[^<]*<\/title>/,'<title>'+title+'</title>')
    .replace(/(<meta property="og:title" content=")[^"]*"/,'$1'+title+'"')
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g,'$1'+escape(description)+'"')
    .replace('</head>',style+script+'</head>').replace('<div class="footer-host">',guide+'<div class="footer-host">');
}
