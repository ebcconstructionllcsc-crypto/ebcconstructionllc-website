// Used in both publishing paths. Only enhance existing routes with real portfolio links.
const cities = {
  'greer-sc':'Greer', 'greenville-sc':'Greenville', 'spartanburg-sc':'Spartanburg'
};
const services = {
  'story-anderson-cali':['Watch the Anderson pour','Ver el colado en Anderson'],
  'story-walkway':['See a walkway project','Ver una banqueta'],
  'concrete-steps':['Concrete steps','Escalones de concreto'],
  'grading-excavation':['Grading and excavation','Nivelación y excavación'],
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
const config = {
  'anderson-sc': [
    'Concrete Driveways in Anderson, SC', 'Entradas de concreto en Anderson, SC',
    'See EBC placing concrete on a project in Anderson, SC. Explore diamond joints and request a free estimate for a new driveway or extension.',
    'From the pour to the pattern in Anderson', 'Del colado al diseño en Anderson',
    'The Anderson Cali video shows our crew placing and leveling wet concrete. To see how a diamond pattern looks on a finished surface, open the separate driveway gallery. For an estimate, send a photo from the street and one looking back from the garage.',
    'El video Anderson Cali muestra a la cuadrilla colocando y nivelando el concreto. La galería de otra entrada muestra las juntas en diamante sobre la superficie terminada. Para el estimado, envía una foto desde la calle y otra desde el garaje.',
    ['story-anderson-cali','story-large-diamond-driveway','concrete-driveways']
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

  index: [
    'Concrete Contractor in Greer & Upstate SC', 'Contratista de concreto en Greer y el Upstate de SC',
    'EBC builds concrete driveways, patios, slabs and walkways in Greer, Greenville and Spartanburg, SC. See California Style finishes and request a free estimate.',
    'Concrete work near you','Obras de concreto cerca de ti',
    'Start with your city to plan a driveway, patio or slab. For a closer look at our finishes, explore the project photos below.',
    'Elige tu ciudad para planear una entrada, patio o losa. Explora las fotos de obra para comparar acabados.',
    ['story-large-diamond-driveway','story-patio']
  ],
  'greer-sc': [
    'Concrete Contractor in Greer, SC | Driveways & Patios','Contratista de concreto en Greer, SC',
    'Based in Greer, SC, EBC builds and extends concrete driveways and patios. Compare broom finishes and diamond joints and request a free estimate.',
    'Choosing a finish in Greer','Acabados para tu entrada en Greer',
    'A broom finish describes the texture of the surface. California Style refers to the diamond joint pattern. If you are widening a driveway, a photo of the existing joints helps us plan how the new section will line up.',
    'El escobillado define la textura de la superficie. El estilo California se distingue por sus juntas en diamante. Para ampliar una entrada, una foto de las juntas actuales nos ayuda a planear cómo alinear la sección nueva.',
    ['concrete-driveways','driveway-extensions','concrete-patios','story-large-diamond-driveway']
  ],
  'greenville-sc': [
    'Concrete Contractor in Greenville, SC | Patios & Driveways','Contratista de concreto en Greenville, SC',
    'Plan a concrete patio, walkway or driveway extension in Greenville, SC. See EBC project photos and get a free estimate for your property.',
    'Planning a Greenville patio extension','Cómo ampliar un patio en Greenville',
    'Measure the existing patio and the extra space separately. A photo from the yard toward the back door shows the threshold, steps and downspouts. A second view of the side gate helps us estimate how to get materials into the yard.',
    'Mide por separado el patio actual y la ampliación. Una foto desde el jardín hacia la puerta muestra el umbral, los escalones y las bajantes. Una imagen del portón lateral nos ayuda a estimar cómo introducir los materiales.',
    ['concrete-patios','concrete-walkways','concrete-driveways','story-patio']
  ],
  'spartanburg-sc': [
    'Concrete Contractor in Spartanburg, SC | Driveways & Slabs','Contratista de concreto en Spartanburg, SC',
    'Get a free estimate for concrete driveways, parking extensions and slabs in Spartanburg, SC. Review access, turning room and drainage with EBC.',
    'Making room to park in Spartanburg','Más espacio para estacionar en Spartanburg',
    'For a second parking space, measure the width beside the driveway. For a turnaround, show the path from the garage to the street. Include gates, trees and any places where rainwater collects so we can compare layouts.',
    'Para otro espacio de estacionamiento, mide el ancho libre junto a la entrada. Para un área de giro, muestra el trayecto del garaje a la calle. Incluye portones, árboles y zonas donde se acumula agua para comparar opciones.',
    ['driveway-extensions','concrete-driveways','concrete-slabs','story-driveway']
  ],
  'concrete-driveways': [
    'Concrete Driveways & Extensions in Upstate SC','Entradas de concreto y ampliaciones en el Upstate de SC',
    'Compare concrete driveway replacement, widening and extra parking in Greer, Greenville and Spartanburg, SC. View completed EBC work and request a free estimate.',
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
    'Find EBC concrete services in Greer, Greenville, Spartanburg and nearby Upstate SC communities. Check your project location and request an estimate.',
    'Upstate South Carolina','Upstate de Carolina del Sur',
    'Choose a city or county below. For nearby communities such as Taylors, Five Forks or Boiling Springs, include the ZIP code when requesting an estimate so we can confirm coverage.',
    'Elige una ciudad o condado. En comunidades cercanas como Taylors, Five Forks o Boiling Springs, incluye el código postal al solicitar un estimado para confirmar la cobertura.',[]
  ]
};
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const link = (slug,text) => '<a href="./'+slug+'.html">'+escape(text)+'</a>';
const route = place => place.toLowerCase().replaceAll(' ','-')+'-sc';
const pair = (en,es) => '<span lang="en">'+escape(en)+'</span><span lang="es">'+escape(es)+'</span>';
const style = `<style>
.ebc-local{background:#181818;color:#faf8f1;padding:clamp(32px,5vw,74px) 6vw;font:400 1rem/1.65 system-ui,sans-serif}
.ebc-local>div{max-width:1120px;margin:auto}.ebc-local h2{color:inherit;font:600 clamp(1.5rem,3vw,2.4rem)/1.18 system-ui,sans-serif;margin:0 0 1rem}
.ebc-local p{max-width:44rem;margin:0 0 1rem;color:inherit}.ebc-local nav,.ebc-local li{display:flex;flex-wrap:wrap;gap:4px 22px}
.ebc-local a{color:#f0ce85;display:inline-flex;align-items:center;min-height:44px;text-decoration:underline;text-underline-offset:4px}
.ebc-local a:hover,.ebc-local a:focus-visible{color:white}.ebc-local ul{padding:0;margin:1rem 0 0}
.ebc-local li{border-top:1px solid #ffffff30;padding:.4rem 0}.ebc-local li a:first-child{font-weight:700}
html[lang=en] .ebc-local [lang=es],html[lang=es] .ebc-local [lang=en]{display:none}
</style>`;
// The existing navigation rebuilds main and resets document.title on language changes.
// Keep the guide outside main and restore the localized title after deferred scripts.
export function enhanceLocalPage(slug, html) {
  if (!Object.hasOwn(config,slug)) return html;
  const [en,es,description,h,hs,copy,copyEs,links]=config[slug];
  const title=escape(en)+' | EBC Construction LLC';
  const nearby=slug.endsWith('-sc') ? '' : Object.entries(cities).map(([key,name])=>link(key,name+', SC')).join('');
  const directory=slug==='service-areas' ? '<ul>'+Object.entries(areas).map(([county,towns])=>
    '<li>'+[county,...towns].map(place=>link(route(place),place)).join('')+'</li>').join('')+'</ul>' : '';
  const guide='<section class="ebc-local" aria-labelledby="local-heading"><div><h2 id="local-heading">'+pair(h,hs)+'</h2><p>'+pair(copy,copyEs)+'</p><nav aria-labelledby="local-heading">'+nearby+
    links.map(key=>'<a href="./'+key+'.html">'+pair(...services[key])+'</a>').join('')+
    (slug==='service-areas'?'':'<a href="./service-areas.html">'+pair('All service areas','Todas las zonas')+'</a>')+'</nav>'+directory+'</div></section>';
  const script=`<script type="module">
const root=document.documentElement;
const setLocalTitle=()=>{document.title=root.lang==='es'?${JSON.stringify(es+' | EBC Construction LLC')}:document.querySelector('meta[property="og:title"]').content};
new MutationObserver(setLocalTitle).observe(root,{attributes:true,attributeFilter:['lang']});
setLocalTitle();
</script>`;
  return html.replace(/<title>[^<]*<\/title>/,'<title>'+title+'</title>')
    .replace(/(<meta property="og:title" content=")[^"]*"/,'$1'+title+'"')
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g,'$1'+escape(description)+'"')
    .replace('</head>',style+script+'</head>').replace('<div class="footer-host">',guide+'<div class="footer-host">');
}
